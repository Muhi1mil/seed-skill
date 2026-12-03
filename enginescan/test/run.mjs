// Local end-to-end test: a fake Claude API, a local D1 database and `wrangler pages dev`.
// Needs no account and no key. Run with: npm test
import { spawn, execFileSync } from "node:child_process";
import { createServer } from "node:http";
import assert from "node:assert/strict";

const PORT = 8799, MOCK = 8798, ADMIN = "test-admin-token-1234567890";
const base = `http://127.0.0.1:${PORT}`;
let calls = 0;

// Fake Claude API: asks one question, then returns the summary when told to stop.
const mock = createServer((req, res) => {
  let body = "";
  req.on("data", (c) => (body += c));
  req.on("end", () => {
    calls++;
    const sent = JSON.parse(body);
    if (JSON.stringify(sent.system).includes("You read one used-vehicle ad")) {
      res.writeHead(200, { "content-type": "application/json" });
      return res.end(JSON.stringify({ id: "msg_scan", type: "message", role: "assistant", model: sent.model, stop_reason: "end_turn", stop_sequence: null,
        content: [{ type: "text", text: JSON.stringify({ vehicleType: "Car", signals: [{ key: "pending", quote: "lwra9 mazal" }, { key: "nope", quote: "x" }, { key: "pending", quote: "dup" }] }) }],
        usage: { input_tokens: 10, output_tokens: 10 } }));
    }
    const lastText = JSON.stringify(sent.messages.at(-1));
    const done = lastText.includes("Stop asking now");
    const out = done
      ? { question: "", summary: "Test summary.", unknowns: ["Papers"], sellerQuestions: ["Is the registration in your name?"] }
      : { question: "What will you use it for?", summary: "", unknowns: [], sellerQuestions: [] };
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify({
      id: "msg_test", type: "message", role: "assistant", model: sent.model, stop_reason: "end_turn", stop_sequence: null,
      content: [{ type: "text", text: JSON.stringify(out) }], usage: { input_tokens: 10, output_tokens: 10 },
    }));
  });
});
await new Promise((r) => mock.listen(MOCK, "127.0.0.1", r));

execFileSync("npx", ["wrangler", "d1", "execute", "enginescan", "--local", "--file=schema.sql"], { stdio: "ignore" });
const dev = spawn("npx", ["wrangler", "pages", "dev", "public", "--port", String(PORT),
  "--binding", "ANTHROPIC_API_KEY=test-key", "--binding", `ANTHROPIC_BASE_URL=http://127.0.0.1:${MOCK}`,
  "--binding", `ADMIN_TOKEN=${ADMIN}`, "--binding", "DAILY_CHAT_LIMIT=3"], { stdio: ["ignore", "pipe", "pipe"], detached: true });
let log = "";
dev.stdout.on("data", (d) => (log += d));
dev.stderr.on("data", (d) => (log += d));
const stop = () => { try { process.kill(-dev.pid); } catch {} mock.close(); };

const post = (path, data, headers = {}) => fetch(base + path, { method: "POST", headers: { "content-type": "application/json", ...headers }, body: JSON.stringify(data) });
let passed = 0;
async function check(name, fn) { await fn(); passed++; console.log("ok -", name); }

try {
  for (let i = 0; ; i++) {
    try { if ((await fetch(base + "/")).ok) break; } catch {}
    if (i > 120) throw new Error("wrangler did not start:\n" + log);
    await new Promise((r) => setTimeout(r, 500));
  }
  await check("home page is served as a full HTML page", async () => {
    const html = await (await fetch(base + "/")).text();
    assert.match(html, /^<!doctype html>/i);
    assert.match(html, /EngineScan/);
  });
  await check("admin page is served", async () => assert.equal((await fetch(base + "/admin.html")).status, 200));
  await check("chat reports active", async () => assert.deepEqual(await (await fetch(base + "/api/assistant")).json(), { active: true }));
  const listing = "Audi RS3 2025, 6 500 km, 690 000 DH, papiers en cours, Casablanca.";
  await check("chat asks a question", async () => {
    const r = await post("/api/assistant", { listing, category: "Car", language: "en", messages: [] });
    assert.deepEqual(await r.json(), { question: "What will you use it for?" });
  });
  await check("chat finishes with a summary", async () => {
    const r = await post("/api/assistant", { listing, category: "Car", language: "en", messages: [{ text: "What will you use it for?" }, { text: "Daily driving" }], finish: true });
    const d = await r.json();
    assert.equal(d.summary, "Test summary.");
    assert.deepEqual(d.sellerQuestions, ["Is the registration in your name?"]);
  });
  await check("chat refuses bad input", async () => assert.equal((await post("/api/assistant", { listing: "short" })).status, 400));
  await check("daily limit stops the chat", async () => {
    await post("/api/assistant", { listing, category: "Car", language: "en", messages: [] });
    assert.equal((await post("/api/assistant", { listing, category: "Car", language: "en", messages: [] })).status, 429);
    assert.deepEqual(await (await fetch(base + "/api/assistant")).json(), { active: false });
  });
  await check("listing import refuses sites it does not support", async () => {
    assert.equal((await post("/api/listing-import", { url: "https://example.com/ad/1" })).status, 400);
    assert.equal((await post("/api/listing-import", { url: "http://127.0.0.1:8798/" })).status, 400);
  });
  await check("pay test saves and merges a visitor", async () => {
    assert.equal((await post("/api/pay-test", { id: "visitor-0001", visits: 1 })).status, 200);
    assert.equal((await post("/api/pay-test", { id: "visitor-0001", scans: 2, vehicle: "Car", pilot: "yes", price: "49 DH" })).status, 200);
    assert.equal((await post("/api/pay-test", { id: "visitor-0001", email: "buyer@example.com" })).status, 200);
    assert.equal((await post("/api/pay-test", { id: "visitor-0001", email: "not-an-email" })).status, 400);
    assert.equal((await post("/api/pay-test", { id: "BAD ID" })).status, 400);
  });
  await check("results need the admin token", async () => {
    assert.equal((await fetch(base + "/api/pay-test/results")).status, 401);
    const d = await (await fetch(base + "/api/pay-test/results", { headers: { authorization: "Bearer " + ADMIN } })).json();
    assert.equal(d.visitors, 1); assert.equal(d.ranCheck, 1); assert.equal(d.saidYes, 1);
    assert.deepEqual(d.emails.map((e) => e.email), ["buyer@example.com"]);
  });
  await check("vehicle check validates input and never needs a paid service", async () => {
    assert.equal((await post("/api/vehicle-check", { plate: "12345-B-6", country: "MA" })).status, 400);
    const r = await post("/api/vehicle-check", { plate: "AB17 CDE", country: "UK" });
    assert.equal(r.status, 200);
    assert.equal((await r.json()).plate.status, "not_configured");
    const v = await (await post("/api/vehicle-check", { vin: "WUAZZZGY5SA900123" })).json();
    assert.ok(["ok", "not_found", "unavailable"].includes(v.vin.status));
  });
  await check("AI scan returns clean signals with quotes", async () => {
    const d = await (await post("/api/scan", { listing: "Tomobil Hyundai 2018, lwra9 mazal, 3arbon 5000 dh." })).json();
    assert.deepEqual(d, { vehicleType: "Car", signals: [{ key: "pending", quote: "lwra9 mazal" }] });
    assert.equal((await post("/api/scan", { listing: "short" })).status, 400);
  });
  await check("price data endpoints answer with CSV or a clean 502", async () => {
    for (const p of ["/api/market-data", "/api/us-market-data"]) {
      const r = await fetch(base + p);
      assert.ok(r.status === 200 || r.status === 502, p + " gave " + r.status);
      if (r.status === 200) assert.match(r.headers.get("content-type"), /text\/csv/);
    }
  });
  console.log(`\n${passed} checks passed. Fake Claude API calls: ${calls}.`);
} catch (e) {
  console.error("FAILED:", e.message);
  process.exitCode = 1;
} finally {
  stop();
}
