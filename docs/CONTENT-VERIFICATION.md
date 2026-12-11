# Content verification checklist — before launch

Every item below is currently live on the site either as written from the brochure / old site, or as a placeholder. Nothing here was invented, but each one needs **written client confirmation** before the domain goes live. Where to change it is in brackets.

## Project facts
- [ ] **Villa count (55) and phase split (2 phases).** [`content/site.ts` → `project`]
- [ ] **Starting price "₹2.89 Cr\*"** and what it includes (GST, registration, car park, clubhouse, etc.). Set `pricing.show = false` to hide it everywhere. [`content/site.ts` → `pricing`]
- [ ] **RERA numbers** PRM/KA/RERA/1250/304/PR/170425/007677 and /007676: confirm which phase each one covers and that both are still valid. [`content/site.ts` → `rera`]
- [ ] **Inventory.** The site shows no availability, and by design no "sold out" or "few left" indicators.
- [ ] **Possession / construction progress.** Neither is shown. Add only once there are dated, approved statements.

## Residences and plans
- [ ] **Floor plans** were cut from the brochure sheets, not redrawn. Confirm they are the current approved plans. Source: `_source-assets`; rebuild with `npm run images`.
- [ ] **Area definitions.** SBA and carpet areas come from the brochure. Confirm they match the RERA-registered carpet areas and the wording in `areaNote`. [`content/residences.ts`]
- [ ] **Plot dimensions.** Only the North villa's (25'6" × 43'7") is shown. The master-plan legend lists 25'6"×43'7" and 30'0"×42'0" plots, but which villa type sits on which plot is not stated, so the others are left blank. [`content/residences.ts`]
- [ ] **Lift.** The brochure specification says "provision for a personal elevator", and the site uses that wording. Confirm whether a lift is installed or is only a provision, because marketing copy elsewhere may say "private lift".
- [ ] **Specification typos fixed:** "Kohalr" → Kohler, "Burger" → Berger. Confirm these brands.
- [ ] **Security claims** (manned security, access control) appeared on the old site. Confirm before reusing them.

## Developer
- [ ] **"Over two decades" claim.** The brief says to include it only after client confirmation. The Our Story page currently avoids any years, founders, project counts or awards.
- [ ] Any founder or leadership names, completed projects or testimonials the client wants added, with evidence.

## Location
- [ ] **Map location.** The embed searches "Bhuvana Boulevard, Varthur Road, Bengaluru 560087". Google currently resolves this to a listing called *"Bhuvana Boulevard Villa Houses, Madhuvana Main Rd…"*, whose address may not match. Supply the exact site coordinates and update `contact.coordinates`. [`content/site.ts`]
- [ ] **Directions link** https://maps.app.goo.gl/fW63UrCdbQeWeGkr5 could not be resolved during the build. Confirm it points to the site.
- [ ] **Landmarks** are listed by name only. Travel times are deliberately not published: the old site had conflicting minute counts, and the map shows live routes instead. Confirm the landmark list. [`content/places.ts`]

## Contact
- [ ] **Phone.** The site uses +91 63648 57534. The old site also showed 7411003311 and 7411003322. Confirm the single sales number.
- [ ] **Email.** The site uses sales@bhuvanaboulevard.com. The old site used contact@. Confirm.
- [ ] **WhatsApp.** Disabled (`contact.whatsapp.enabled = false`). The number is prefilled with the sales line. Confirm it is the official WhatsApp number, then enable it. [`content/site.ts`]
- [ ] **Office hours:** not shown (null).
- [ ] **Social profiles:** none shown. Add official URLs to `social`.

## Assets
- [ ] **Image rights.** All project images are renders labelled "Artist's impression". Some have that watermark baked in. Confirm usage rights, and supply un-watermarked masters if preferred.
- [ ] **High-resolution masters.** The hero renders are 1280px wide and slightly soft on large screens. Supply 2560px+ originals.
- [ ] **Vector logo.** The logo is an upscaled raster of the supplied PNG. Supply an SVG or AI master.
- [ ] **Brochure.** The available PDF (2024 V5) carries the old branding, so it is not offered for download. Supply the approved current brochure if one should be linked.

## Legal and compliance
- [ ] **Privacy policy** is a draft with placeholders for the CRM provider, retention period and grievance officer. It needs legal review (DPDP Act 2023). [`app/privacy-policy/page.tsx`]
- [ ] **Disclaimer** is a draft and needs legal review. [`app/disclaimer/page.tsx`]
- [ ] Both pages show a "draft for review" notice. Remove it in `components/ui/LegalPage.tsx` once approved.

## Before go-live (technical)
- [ ] Choose a **CRM** and set `CRM_PROVIDER=webhook`, `CRM_WEBHOOK_URL` and `CRM_WEBHOOK_TOKEN`. Without them, production forms show an honest "unavailable" message plus phone and email.
- [ ] Set the **Turnstile** keys. Production refuses submissions without them.
- [ ] Rate limiting and duplicate protection are **in memory, per server instance**. That is fine for a single instance. If you run several instances or need guaranteed retries, put them in a shared store (e.g. Upstash Redis) or rely on the CRM's own idempotency.
- [ ] Set the analytics IDs. They load only after cookie consent.
- [ ] Set `NEXT_PUBLIC_SITE_ENV=production` on the live domain **only**. Every other value means the site is noindexed.
