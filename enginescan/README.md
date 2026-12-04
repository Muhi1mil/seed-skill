# EngineScan server

This folder runs EngineScan as a normal public website on Cloudflare Pages, using the free plan. Everything works from one address:

- **The checker page** (`public/index.html`). It is built from the page published as a claude.ai Artifact, kept in `site-source/page-fragment.html`.
- **AI chat** (`/api/assistant`). Claude interviews the buyer and writes the questions to send the seller. A daily cap keeps the cost down.
- **Read an ad from its link** (`/api/listing-import`). Works for leboncoin, La Centrale and mobile.de.
- **Automatic prices** (`/api/market-data` for France and Germany, `/api/us-market-data` for the US). These are open data, cached for 6 hours.
- **AI reading of each ad** (`/api/scan`). Claude (`claude-haiku-5-5` by default) catches what the keyword rules miss: Darija, typos, negations and indirect scams. The page adds what it finds, quoting the ad's own words.
- **Plate and chassis-number check** (`/api/vehicle-check`). It uses free official sources only (see below).
- **Pay test** (`/api/pay-test`). It records visits, scans, the "would you pay" answer and optional emails. The results are on `/admin.html`, which is protected by a token.

## Setup (about 15 minutes, once)

You need a computer with Node.js 20 or newer.

1. Create a free Cloudflare account at https://dash.cloudflare.com/sign-up.
2. Create a Claude API key at https://console.anthropic.com:
   - Go to Settings → Limits and set a **monthly spend limit**, for example $100.
   - Then go to API keys → Create key and copy the key.
3. In this folder, run these commands:

   ```sh
   npm install
   npx wrangler login                       # opens the browser, sign in to Cloudflare
   npx wrangler d1 create enginescan        # prints a database_id
   ```

4. Paste the `database_id` into `wrangler.toml`, in place of `REPLACE_WITH_YOUR_D1_DATABASE_ID`.
5. Create the tables, the project and the secrets, then publish:

   ```sh
   npm run db:init
   npx wrangler pages project create enginescan --production-branch main
   npx wrangler pages secret put ANTHROPIC_API_KEY --project-name enginescan   # paste the Claude key
   npx wrangler pages secret put ADMIN_TOKEN --project-name enginescan         # any long password, 16+ characters
   npm run deploy
   ```

   The site is then live at `https://enginescan.pages.dev`. Open `/admin.html` and enter your ADMIN_TOKEN to see the pay-test results.

Optional: to check UK plates, request a free DVLA Vehicle Enquiry API key at https://register-for-ves.driver-vehicle-licensing.api.gov.uk/. Then run `npx wrangler pages secret put DVLA_API_KEY --project-name enginescan`.

## Before going live

1. Test privately first, without publishing anything. Put the Claude key in a file named `.dev.vars` in this folder (`ANTHROPIC_API_KEY=...` on one line; git ignores this file), then run `npx wrangler d1 execute enginescan --local --file=schema.sql` once, `npm run dev`, and in a second window `node test/ai-eval.mjs http://127.0.0.1:8788`.
2. Results on December 3, 2026, with `claude-haiku-5-5`: vehicle type right on 135 of the 135 original test ads, scam signals caught 165 of 167, and 12 extra warnings. Most of those 12 say "can't see the vehicle" on ads where the seller is abroad and ships after payment. The 15 scam ads in `test/ads/scams.cjs` (jet skis, quads, motocross, buggies), which were never used for tuning: 15/15 types, 24/24 signals, 5 extra warnings. On 58 real ads from Avito, Leboncoin, Marktplaats and Kijiji there were no wrong scam warnings after the fixes, but none of those real ads was a scam.
3. On a small budget, set `ANTHROPIC_MODEL = "claude-haiku-5-5"` in `wrangler.toml` so the AI chat uses the cheaper model too, lower `DAILY_CHAT_LIMIT`, and add a lower `DAILY_SCAN_LIMIT` (default 2000 scans a day).
4. December 4, 2026 prompt update (not measured yet): deposit, no-viewing and money-transfer warnings are now kept apart, so "seller abroad, ships after payment" raises only the transfer warning. Two new check-only sets: `test/ads/fresh2.cjs` (48 harder ads, 8 each for cars, motorbikes, motocross, jet skis, buggies and quads, written before the change) and `test/ads/real.cjs` (7 real scam texts published by Craigslist and Malmstrom AFB). Measure with `node test/ai-eval.mjs http://127.0.0.1:8788` as in step 1.
5. Only then run `npm run deploy`. Until then nothing is public.

## Costs

| Part | Cost |
|---|---|
| Hosting, database, price data | Free (Cloudflare free plan, open data) |
| AI chat | About $0.02 a turn with `claude-opus-5-5`. `DAILY_CHAT_LIMIT=300` caps it at about $6 (60 MAD) a day. Set `ANTHROPIC_MODEL` to `claude-haiku-5-5` to pay much less. |
| AI reading of each ad | Well under 1 US cent a scan with `claude-haiku-5-5`. `DAILY_SCAN_LIMIT=2000` caps it. Set `SCAN_MODEL` to change the model. |
| Plate and VIN check | Free. The DVLA (UK) and NHTSA vPIC (VIN decoding) APIs cost nothing. `DAILY_LOOKUP_LIMIT` protects their free quotas. |

If the chat sometimes can't reach the main model, it falls back to another one on its own (server-side fallbacks are switched on).

## Plate check: what works where

- **United Kingdom:** official DVLA data from the plate: make, year, colour, fuel, MOT and tax status, and whether the vehicle is marked for export. The site also links to the official MOT history. This needs the free DVLA key.
- **Any 17-character VIN:** NHTSA vPIC decodes the make, model and year, and counts US safety recalls for that model. The decoding works best for US-market vehicles. For many European VINs it finds the make but not always the year.
- **France:** there is no public lookup by plate. The site tells the buyer to ask the seller for their free, official **HistoVec** report, and links to it. Paid French plate APIs exist, but they are not switched on.
- **Morocco:** there is no public online check by plate, and no open plate data. The site tells the buyer to:
  - compare the plate and the VIN with the original carte grise;
  - have a NARSA registration centre confirm there is no opposition;
  - make the transfer on mutationvehicule.ma.

In every country, the site compares what the register says with the ad (make and year) and warns when they differ.

## Development

```sh
npm run check   # type-check the functions
npm test        # local end-to-end test with a fake Claude API and a local database, no account needed
node test/ai-eval.mjs https://enginescan.pages.dev   # scores the real AI scan on the 205 test ads in test/ads (about 205 cheap calls); add set names after the address to run only those, e.g. "fresh2,real"
npm run dev     # local server on http://localhost:8788
```

After changing the page fragment, rebuild the page with `node scripts/build-page.mjs site-source/page-fragment.html`.

The listing text and buyer answers sent to Claude are treated as data, never as instructions. The pay test stores a random id per browser, with no names and no listing text.
