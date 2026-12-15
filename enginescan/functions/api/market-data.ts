import type { Env } from "../_lib";

// Open data, refreshed daily upstream and cached here for 6 hours.
// Karoto (Licence Ouverte 2.0): median asking prices by model and year, France and Germany.
const SOURCE = "https://karoto.fr/donnees/prix-modeles-annees.csv";

export async function proxyCsv(source: string, dateFromRows: boolean): Promise<Response> {
  try {
    const res = await fetch(source, { cf: { cacheTtl: 21600, cacheEverything: true }, signal: AbortSignal.timeout(8000) });
    if (!res.ok) return new Response("unavailable", { status: 502 });
    const text = await res.text();
    let date = "";
    if (dateFromRows) {
      const m = text.match(/\d{4}-\d{2}-\d{2}/g);
      date = m ? m.sort().at(-1) ?? "" : "";
    } else {
      const lm = res.headers.get("last-modified");
      date = (lm ? new Date(lm) : new Date()).toISOString().slice(0, 10);
    }
    return new Response(text, {
      headers: { "content-type": "text/csv; charset=utf-8", "cache-control": "public, max-age=3600", "X-EngineScan-Data-Date": date },
    });
  } catch {
    return new Response("unavailable", { status: 502 });
  }
}

export const onRequestGet: PagesFunction<Env> = () => proxyCsv(SOURCE, true);
