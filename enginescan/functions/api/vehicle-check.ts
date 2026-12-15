import { type Env, json, readJson, today } from "../_lib";

// POST { plate?, country?: "UK" | "FR" | "MA", vin? } -> what official, free sources say about the vehicle.
// - UK plates: DVLA Vehicle Enquiry Service (free API key from DVLA). Make, year, colour, fuel, MOT and tax status.
// - Any 17-character VIN: NHTSA vPIC decoder (free, no key) for make, model and year, plus US recall count.
// - France and Morocco: no public plate API. The website shows the official steps and links instead.
// No paid lookups. A daily cap protects the free quotas.

const UK = /^[A-Z]{2}[0-9]{2}[A-Z]{3}$/;
const VIN = /^[A-HJ-NPR-Z0-9]{17}$/;

async function underCap(env: Env): Promise<boolean> {
  const key = "lookup-" + today();
  const limit = Number(env.DAILY_LOOKUP_LIMIT || "500");
  const row = await env.DB.prepare("SELECT turns FROM chat_usage WHERE day = ?").bind(key).first<{ turns: number }>();
  if ((row?.turns ?? 0) >= limit) return false;
  await env.DB.prepare("INSERT INTO chat_usage (day, turns) VALUES (?, 1) ON CONFLICT(day) DO UPDATE SET turns = turns + 1").bind(key).run();
  return true;
}

async function dvla(env: Env, plate: string) {
  if (!env.DVLA_API_KEY) return { source: "dvla", status: "not_configured" };
  try {
    const res = await fetch("https://driver-vehicle-licensing.api.gov.uk/vehicle-enquiry/v1/vehicles", {
      method: "POST",
      headers: { "x-api-key": env.DVLA_API_KEY, "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify({ registrationNumber: plate }),
      signal: AbortSignal.timeout(6000),
    });
    if (res.status === 404) return { source: "dvla", status: "not_found" };
    if (!res.ok) return { source: "dvla", status: "unavailable" };
    const d = (await res.json()) as Record<string, unknown>;
    const pick = (k: string) => (typeof d[k] === "string" || typeof d[k] === "number" || typeof d[k] === "boolean" ? d[k] : null);
    return {
      source: "dvla",
      status: "ok",
      make: pick("make"),
      year: pick("yearOfManufacture"),
      colour: pick("colour"),
      fuel: pick("fuelType"),
      motStatus: pick("motStatus"),
      motExpiry: pick("motExpiryDate"),
      taxStatus: pick("taxStatus"),
      markedForExport: pick("markedForExport"),
      lastV5C: pick("dateOfLastV5CIssued"),
    };
  } catch {
    return { source: "dvla", status: "unavailable" };
  }
}

async function vpic(vin: string) {
  try {
    const res = await fetch(`https://vpic.nhtsa.dot.gov/api/vehicles/DecodeVinValues/${vin}?format=json`, {
      cf: { cacheTtl: 86400, cacheEverything: true },
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) return { source: "vpic", status: "unavailable" };
    const r = ((await res.json()) as { Results?: Record<string, string>[] }).Results?.[0] ?? {};
    const make = (r.Make || "").trim(), model = (r.Model || "").trim(), year = (r.ModelYear || "").trim();
    if (!make) return { source: "vpic", status: "not_found" };
    let recalls: number | null = null;
    if (model && year) {
      try {
        const q = new URLSearchParams({ make, model, modelYear: year });
        const rr = await fetch(`https://api.nhtsa.gov/recalls/recallsByVehicle?${q}`, { cf: { cacheTtl: 86400, cacheEverything: true }, signal: AbortSignal.timeout(5000) });
        if (rr.ok) recalls = (((await rr.json()) as { results?: unknown[] }).results ?? []).length;
      } catch {}
    }
    return { source: "vpic", status: "ok", make, model, year, recalls };
  } catch {
    return { source: "vpic", status: "unavailable" };
  }
}

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const body = await readJson(request, 2000);
  if (!body) return json({ error: "bad_request" }, 400);
  const plate = typeof body.plate === "string" ? body.plate.toUpperCase().replace(/[\s-]/g, "") : "";
  const country = body.country === "UK" ? "UK" : "";
  const vin = typeof body.vin === "string" ? body.vin.toUpperCase().trim() : "";
  const doPlate = country === "UK" && UK.test(plate);
  const doVin = VIN.test(vin);
  if (!doPlate && !doVin) return json({ error: "nothing_to_check" }, 400);
  try {
    if (!(await underCap(env))) return json({ error: "daily_limit" }, 429);
  } catch {
    return json({ error: "unavailable" }, 503);
  }
  const [plateResult, vinResult] = await Promise.all([doPlate ? dvla(env, plate) : null, doVin ? vpic(vin) : null]);
  return json({ plate: plateResult, vin: vinResult });
};
