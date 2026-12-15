export interface Env {
  DB: D1Database;
  ANTHROPIC_API_KEY?: string;
  ANTHROPIC_MODEL?: string;
  ANTHROPIC_BASE_URL?: string;
  DAILY_CHAT_LIMIT?: string;
  ADMIN_TOKEN?: string;
  DVLA_API_KEY?: string;
  DAILY_LOOKUP_LIMIT?: string;
  SCAN_MODEL?: string;
  DAILY_SCAN_LIMIT?: string;
}

export function json(body: unknown, status = 200, headers: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...headers },
  });
}

export async function readJson(request: Request, maxBytes = 64_000): Promise<Record<string, unknown> | null> {
  const text = await request.text();
  if (text.length > maxBytes) return null;
  try {
    const value = JSON.parse(text);
    return value && typeof value === "object" && !Array.isArray(value) ? value : null;
  } catch {
    return null;
  }
}

export const today = () => new Date().toISOString().slice(0, 10);

/**
 * The same listing-link rules as the website's importCandidate(): only https links to a
 * car ad on leboncoin.fr, lacentrale.fr or mobile.de, with tracking parameters removed.
 * Anything else is refused, so the server never fetches an arbitrary address.
 */
export function importCandidate(raw: string): { url: string; country: string; currency: string } | null {
  const t = raw.trim();
  if (!t || t.length > 1200 || /\s/.test(t)) return null;
  let u: URL;
  try {
    u = new URL(t.includes("://") ? t : "https://" + t);
  } catch {
    return null;
  }
  if (u.protocol !== "https:" || u.username || u.password || u.port) return null;
  const h = u.hostname.replace(/^www\./, "");
  let country = "";
  if (h === "leboncoin.fr" && /^\/ad\/voitures\/\d{5,20}\/?$/.test(u.pathname)) {
    u.search = "";
    country = "France";
  } else if (h === "lacentrale.fr" && /^\/auto-occasion-annonce-\d{5,20}\.html$/.test(u.pathname)) {
    u.search = "";
    country = "France";
  } else if (h === "suchen.mobile.de" || h === "mobile.de") {
    const ids = u.searchParams.getAll("id");
    if (u.pathname === "/fahrzeuge/details.html" && ids.length === 1 && /^\d{3,20}$/.test(ids[0])) u.search = "?id=" + ids[0];
    else if (/^\/auto-inserat\/[^/]+\/\d{3,20}\.html$/.test(u.pathname)) u.search = "";
    else return null;
    country = "Germany";
  } else return null;
  u.hash = "";
  return { url: u.href, country, currency: "EUR" };
}
