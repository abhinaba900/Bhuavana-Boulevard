/**
 * Central project information. Every fact here should match an approved source.
 * Items marked `verify` are carried over from the previous website / brochure and
 * are listed in docs/CONTENT-VERIFICATION.md for client confirmation.
 */

export const site = {
  name: "Bhuvana Boulevard",
  descriptor: "Private Villa Residences",
  tagline: "A world of your own.",
  // Until the custom domain is live, fall back to Vercel's production URL so share previews resolve.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://bhuvanaboulevard.com"),
  developer: "VSPR Developers",
  designCredit: { name: "Third Eye Creative", url: "" },
} as const;

export const project = {
  configuration: "4 BHK",
  landArea: "3 Acres",
  villaCount: 55, // verify: brochure + previous site say 55 villas in two phases
  phases: 2,
  sizeRange: "2,915–3,685 Sq. Ft.",
  sizeRangeShort: "2,915–3,685 sq. ft.",
  locality: "off Varthur Road, East Bengaluru",
} as const;

export const pricing = {
  /** Set `show` to false to hide the price everywhere it appears. */
  show: true,
  startingPrice: "₹2.89 Cr*",
  startingPriceWords: "₹2.89 crore",
  label: "Advertised starting price",
  disclaimer:
    "*Advertised starting price, subject to change without notice. Final price, inclusions, taxes and applicable charges will be confirmed by our sales team at the time of booking.",
} as const;

export const contact = {
  phoneDisplay: "+91 63648 57534",
  phoneHref: "tel:+916364857534",
  email: "sales@bhuvanaboulevard.com",
  /** Enable only once the official WhatsApp Business number is confirmed. */
  whatsapp: { enabled: false, number: "916364857534", message: "Hello, I would like to know more about Bhuvana Boulevard." },
  addressLines: ["Bhuvana Boulevard", "Opp. Campan Valley, off Varthur Road", "Bengaluru – 560087"],
  addressInline: "Opp. Campan Valley, off Varthur Road, Bengaluru – 560087",
  directionsUrl: "https://maps.app.goo.gl/fW63UrCdbQeWeGkr5",
  /** Used for the embedded map. Replace with verified lat,lng once supplied. */
  mapQuery: "Bhuvana Boulevard, Varthur Road, Bengaluru 560087",
  coordinates: null as null | { lat: number; lng: number },
  /** Visiting hours: publish only when verified. */
  hours: null as null | string,
} as const;

export const rera = {
  numbers: ["PRM/KA/RERA/1250/304/PR/170425/007677", "PRM/KA/RERA/1250/304/PR/170425/007676"],
  website: "https://rera.karnataka.gov.in/",
  note: "RERA registration numbers as listed on the previous website, subject to verification.",
} as const;

/** Add official URLs only. Empty entries are not rendered. */
export const social: { label: string; href: string }[] = [];

export const analytics = {
  gaId: process.env.NEXT_PUBLIC_GA_ID ?? "",
  metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "",
  googleAdsId: process.env.NEXT_PUBLIC_GOOGLE_ADS_ID ?? "",
  googleAdsLeadLabel: process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL ?? "",
  searchConsoleVerification: process.env.NEXT_PUBLIC_GSC_VERIFICATION ?? "",
} as const;

export const legal = {
  privacyPolicyVersion: "2026-12-draft",
  imageDisclaimer:
    "All images are architectural renders and artist’s impressions for representation only. Actual design, finishes, landscaping and furniture may differ.",
} as const;

export const nav = {
  primary: [
    { label: "Residences", href: "/residences" },
    { label: "Lifestyle", href: "/lifestyle" },
    {
      label: "Explore",
      children: [
        { label: "Master Plan", href: "/master-plan", description: "The site, its avenues and shared spaces" },
        { label: "Gallery", href: "/gallery", description: "Architecture, interiors and outdoors" },
      ],
    },
    { label: "Location", href: "/location" },
    { label: "Our Story", href: "/our-story" },
  ],
  footer: [
    { label: "The Residences", href: "/residences" },
    { label: "The Lifestyle", href: "/lifestyle" },
    { label: "Master Plan", href: "/master-plan" },
    { label: "Gallery", href: "/gallery" },
    { label: "Location", href: "/location" },
    { label: "Our Story", href: "/our-story" },
  ],
} as const;
