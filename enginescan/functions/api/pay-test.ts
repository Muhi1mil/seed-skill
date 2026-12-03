import { type Env, json, readJson } from "../_lib";

// POST { id, visits?, scans?, vehicle?, pilot?, price?, email? }
// One row per visitor (a random id the browser keeps). No names, no listing text.

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const body = await readJson(request, 4000);
  const id = body && typeof body.id === "string" ? body.id : "";
  if (!/^[a-z0-9-]{8,64}$/.test(id)) return json({ error: "bad_request" }, 400);

  const row: Record<string, string | number> = {};
  for (const k of ["visits", "scans"] as const) {
    const n = Number(body![k]);
    if (Number.isInteger(n) && n >= 0 && n < 10_000) row[k] = n;
  }
  for (const k of ["vehicle", "price"] as const) {
    if (typeof body![k] === "string") row[k] = (body![k] as string).slice(0, 60);
  }
  if (body!.pilot === "yes" || body!.pilot === "no") row.pilot = body!.pilot;
  if (typeof body!.email === "string") {
    const e = body!.email.trim().slice(0, 200);
    if (!EMAIL.test(e)) return json({ error: "bad_email" }, 400);
    row.email = e;
  }

  const now = new Date().toISOString();
  const old = await env.DB.prepare("SELECT data FROM visitors WHERE id = ?").bind(id).first<{ data: string }>();
  const merged = { ...(old ? JSON.parse(old.data) : {}), ...row };
  await env.DB.prepare(
    "INSERT INTO visitors (id, data, first_seen, last_seen) VALUES (?1, ?2, ?3, ?3) ON CONFLICT(id) DO UPDATE SET data = ?2, last_seen = ?3",
  ).bind(id, JSON.stringify(merged), now).run();
  return json({ ok: true });
};
