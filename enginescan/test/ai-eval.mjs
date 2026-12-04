// Scores the AI scan (/api/scan) on all 150 test ads: what it catches, what it misses, and false alarms.
// Needs a running server with ANTHROPIC_API_KEY set, for example the live site:
//   node test/ai-eval.mjs https://enginescan.pages.dev
// Each ad is one Claude call (about 150 calls; with claude-haiku-5-5 that is a few US cents in total).
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const base = (process.argv[2] || "http://127.0.0.1:8788").replace(/\/$/, "");
const TYPES = ["Car", "Motorbike", "Motocross", "Jet ski", "Buggy / SxS", "Quad / ATV", "Scooter", "Boat", "Van / truck", "Other", "Bicycle", "E-bike", "Electric kick scooter", "Motorhome / caravan", "Snowmobile"];
const all = { tuning: require("./ads/corpus.cjs"), holdout: require("./ads/holdout.cjs"), fresh: require("./ads/fresh.cjs"), scams: require("./ads/scams.cjs"), fresh2: require("./ads/fresh2.cjs"), real: require("./ads/real.cjs") };
// Optional 3rd argument: set names separated by commas (tuning, holdout, fresh, scams, fresh2, real) to run only those sets.
const sets = process.argv[3] ? Object.fromEntries(process.argv[3].split(",").map((n) => [n, all[n]])) : all;
const per = {};
const problems = [];
for (const [name, ads] of Object.entries(sets)) {
  for (const a of ads) {
    const res = await fetch(base + "/api/scan", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ listing: a.a }) });
    if (!res.ok) { console.error(`${name}: HTTP ${res.status}`); process.exit(1); }
    const d = await res.json();
    const want = new Set(a.x.filter((k) => k !== "low")); // the price check is arithmetic, done by the page
    const got = new Set(d.signals.map((s) => s.key));
    const miss = [...want].filter((k) => !got.has(k)), fa = [...got].filter((k) => !want.has(k));
    const s = (per[a.t] ??= { ads: 0, sig: 0, caught: 0, fa: 0, type: 0 });
    s.ads++; s.sig += want.size; s.caught += want.size - miss.length; s.fa += fa.length; s.type += d.vehicleType === TYPES[a.t] ? 1 : 0;
    if (miss.length || fa.length || d.vehicleType !== TYPES[a.t]) problems.push(`[${name}] ${TYPES[a.t]} | ${a.a.slice(0, 60)}… | AI type ${d.vehicleType} | missed ${miss.join(",") || "-"} | false alarm ${fa.join(",") || "-"}`);
  }
}
console.table(Object.entries(per).map(([t, s]) => ({ type: TYPES[t], ads: s.ads, "type right": `${s.type}/${s.ads}`, "signals caught": `${s.caught}/${s.sig}`, "false alarms": s.fa })));
console.log(problems.join("\n") || "No misses and no false alarms.");
