import { type Env, json } from "../../_lib";

// GET with header "authorization: Bearer <ADMIN_TOKEN>" -> every visitor row, newest first.
// Used by /admin.html. Without ADMIN_TOKEN set, results stay locked.

export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
  const token = env.ADMIN_TOKEN || "";
  const given = (request.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  if (token.length < 16 || given !== token) return json({ error: "locked" }, 401);
  const { results } = await env.DB.prepare("SELECT data, first_seen, last_seen FROM visitors ORDER BY last_seen DESC LIMIT 5000").all<{
    data: string;
    first_seen: string;
    last_seen: string;
  }>();
  const rows = results.map((r) => ({ ...JSON.parse(r.data), first_seen: r.first_seen, last_seen: r.last_seen }));
  const count = (f: (r: Record<string, unknown>) => boolean) => rows.filter(f).length;
  return json({
    visitors: rows.length,
    ranCheck: count((r) => Number(r.scans) > 0),
    saidYes: count((r) => r.pilot === "yes"),
    saidNo: count((r) => r.pilot === "no"),
    emails: rows.filter((r) => r.email).map((r) => ({ email: r.email, vehicle: r.vehicle ?? "", pilot: r.pilot ?? "", date: String(r.last_seen).slice(0, 10) })),
  });
};
