# Bhuvana Boulevard — website

Next.js 16 (App Router) · React 19 · Tailwind CSS v4 · TypeScript.

## Run it

```bash
npm install
cp .env.example .env.local   # fill in what you have; everything is optional in development
npm run dev                  # http://localhost:3000
```

In development, forms post to a **mock CRM** that logs only a truncated submission ID. Set `CRM_MOCK_FAIL=true` to test the error state. Never enter real customer details while the mock is active.

| Script | What it does |
|---|---|
| `npm run build` / `npm start` | Production build and server |
| `npm run typecheck` | `tsc --noEmit` |
| `npm test` | Lead validation, sanitising and rate-limit tests (Node test runner) |
| `npm run images` | Rebuilds `public/images`, `public/plans` and `public/brand` from `_source-assets/` (Python with Pillow + PyMuPDF) |

## Where content lives

All copy and facts are in `content/`: `site.ts` (contact, RERA, price, nav), `residences.ts` (villas, floors, specs), `places.ts` (amenities, master-plan legend, landmarks, FAQs) and `media.ts` (image registry, alt text, captions). Change them there, not in components.

**Before launch, work through [`docs/CONTENT-VERIFICATION.md`](docs/CONTENT-VERIFICATION.md).**

## Leads and CRM

`POST /api/leads` validates input (Zod), sanitises it, checks the honeypot, de-duplicates by submission ID, rate-limits (5 per 10 minutes per IP), verifies Turnstile and forwards to the configured adapter with a timeout. It never reports success unless the CRM accepted the lead, and never logs personal data.

- `CRM_PROVIDER=webhook` POSTs JSON to `CRM_WEBHOOK_URL` with `Authorization: Bearer $CRM_WEBHOOK_TOKEN` and an `Idempotency-Key` header. That covers Zapier, Make, n8n, or most CRMs' inbound webhooks.
- To add a native provider, implement `CrmAdapter` in `lib/crm/index.ts` and add a `case` to `getCrmAdapter()`.
- In production with no provider, or no Turnstile secret, the API returns 503 and the form shows phone and email instead.
- shortcut: rate limits and duplicate protection are in-memory per instance. Move them to a shared store if you run several instances.

## Analytics

GA4, Google Ads and Meta Pixel load only after the visitor accepts cookies, and only if their IDs are set. Lead conversions fire only after the API confirms success. No names, phone numbers or emails are sent.

## Deploy (Vercel)

1. Import the repo. The defaults work.
2. Set the env vars from `.env.example` for **Production**. Set `NEXT_PUBLIC_SITE_ENV=production` **only** on the live domain. Previews and staging stay noindexed (robots, meta tag and `X-Robots-Tag`).
3. Old-site URLs (`/about-us`, `/floor-plans`, `/contact-us`, …) redirect in `next.config.ts`.
