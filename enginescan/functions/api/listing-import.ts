import { type Env, importCandidate, json, readJson } from "../_lib";

// POST { url } -> { code: "ok", listing, price, currency, country, source } or { code: "miss" }.
// Reads the ad's own structured data (JSON-LD) or its page title and description.
// Big ad sites often block automated reads; then the website asks the buyer to paste the text.

const decode = (s: string) =>
  s.replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&");

function meta(html: string, key: string): string {
  const re = new RegExp(`<meta[^>]+(?:property|name)=["']${key}["'][^>]*>`, "i");
  const tag = html.match(re)?.[0];
  return tag ? decode(tag.match(/content=["']([^"']*)["']/i)?.[1] ?? "").trim() : "";
}

function fromJsonLd(html: string): { name: string; description: string; price: number | null; currency: string } | null {
  for (const m of html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    let data: unknown;
    try {
      data = JSON.parse(m[1]);
    } catch {
      continue;
    }
    const items = (Array.isArray(data) ? data : [data]).flatMap((d) => (d && typeof d === "object" && "@graph" in d ? (d as { "@graph": unknown[] })["@graph"] : [d]));
    for (const it of items) {
      if (!it || typeof it !== "object") continue;
      const o = it as Record<string, unknown>;
      const type = String(o["@type"] ?? "");
      if (!/Vehicle|Car|Product|Motorcycle|Offer/i.test(type)) continue;
      const offers = (Array.isArray(o.offers) ? o.offers[0] : o.offers) as Record<string, unknown> | undefined;
      const price = Number(offers?.price ?? o.price);
      return {
        name: String(o.name ?? ""),
        description: String(o.description ?? ""),
        price: Number.isFinite(price) && price > 0 ? price : null,
        currency: String(offers?.priceCurrency ?? "EUR").toUpperCase(),
      };
    }
  }
  return null;
}

export const onRequestPost: PagesFunction<Env> = async ({ request }) => {
  const body = await readJson(request, 4000);
  const candidate = body && typeof body.url === "string" ? importCandidate(body.url) : null;
  if (!candidate) return json({ code: "unsupported" }, 400);

  let html = "";
  try {
    const res = await fetch(candidate.url, {
      headers: { "user-agent": "Mozilla/5.0 (compatible; EngineScan/1.0; listing check requested by a buyer)", accept: "text/html" },
      redirect: "follow",
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return json({ code: "miss" });
    html = (await res.text()).slice(0, 2_000_000);
  } catch {
    return json({ code: "miss" });
  }

  const ld = fromJsonLd(html);
  const name = ld?.name || meta(html, "og:title");
  const description = ld?.description || meta(html, "og:description") || meta(html, "description");
  const listing = decode([name, description].filter(Boolean).join("\n")).replace(/<[^>]+>/g, " ").replace(/[ \t]+/g, " ").trim().slice(0, 8000);
  if (listing.length < 20) return json({ code: "miss" });

  const currency = ld?.currency && /^[A-Z]{3}$/.test(ld.currency) ? ld.currency : candidate.currency;
  return json({ code: "ok", listing, price: ld?.price ?? null, currency, country: candidate.country, source: candidate.url });
};
