import { z } from "zod";

export const enquiryTypes = ["general", "site_visit", "pricing", "availability", "brochure"] as const;
export type EnquiryType = (typeof enquiryTypes)[number];

export const visitTimes = ["Morning", "Afternoon", "Evening", "Flexible"] as const;
export const villaOptions = ["North Villa", "East Villa", "West Villa", "East Villa (L)", "West Villa (L)", "Not sure yet"] as const;

/** Strip control characters and angle brackets, collapse whitespace. */
export const clean = (s: string) =>
  s
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F<>]/g, "")
    .replace(/[ \t]+/g, " ")
    .trim();

const text = (max: number) => z.string().max(max).transform(clean);
const optionalText = (max: number) =>
  z
    .string()
    .max(max)
    .optional()
    .transform((v) => (v ? clean(v) : undefined) || undefined);

/** Fields the visitor fills in. Shared by the client form and the API. */
export const leadFormSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name").max(80, "Please shorten your name"),
  countryCode: z.string().trim().regex(/^\+\d{1,4}$/, "Select a country code"),
  mobile: z
    .string()
    .trim()
    .transform((v) => v.replace(/[\s()-]/g, ""))
    .pipe(z.string().regex(/^\d{6,14}$/, "Enter a valid mobile number")),
  email: z.union([z.literal(""), z.string().trim().max(120).email("Enter a valid email address")]).optional(),
  villa: z.union([z.literal(""), z.enum(villaOptions)]).optional(),
  visitDate: z
    .union([z.literal(""), z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a valid date")])
    .optional(),
  visitTime: z.union([z.literal(""), z.enum(visitTimes)]).optional(),
  message: z.string().max(1000, "Please keep your message under 1,000 characters").optional(),
  consent: z.literal(true, { error: "Please confirm so our team can contact you" }),
});
export type LeadFormValues = z.input<typeof leadFormSchema>;

const attributionSchema = z
  .object({
    utm_source: optionalText(200),
    utm_medium: optionalText(200),
    utm_campaign: optionalText(200),
    utm_content: optionalText(200),
    utm_term: optionalText(200),
    referrer: optionalText(500),
    landingPage: optionalText(500),
  })
  .partial();

/** Full request body accepted by POST /api/leads. */
export const leadRequestSchema = leadFormSchema.extend({
  fullName: text(80).pipe(z.string().min(2)),
  message: optionalText(1000),
  submissionId: z.string().uuid(),
  enquiryType: z.enum(enquiryTypes),
  submissionPage: optionalText(500),
  attribution: attributionSchema.optional(),
  consentTimestamp: z.string().datetime(),
  turnstileToken: z.string().max(4096).optional(),
  website: z.string().max(200).optional(), // honeypot, must stay empty
});
export type LeadRequest = z.output<typeof leadRequestSchema>;

/** Normalised payload handed to CRM adapters. */
export type Lead = {
  submissionId: string;
  fullName: string;
  countryCode: string;
  mobile: string;
  email?: string;
  enquiryType: EnquiryType;
  villa?: string;
  visitDate?: string;
  visitTime?: string;
  message?: string;
  leadSource: string;
  utm: { source?: string; medium?: string; campaign?: string; content?: string; term?: string };
  referrer?: string;
  landingPage?: string;
  submissionPage?: string;
  timestamp: string;
  consent: { given: true; timestamp: string; privacyPolicyVersion: string };
};

export function normaliseLead(req: LeadRequest, privacyPolicyVersion: string, now = new Date()): Lead {
  const a = req.attribution ?? {};
  return {
    submissionId: req.submissionId,
    fullName: req.fullName,
    countryCode: req.countryCode,
    mobile: req.mobile,
    email: req.email || undefined,
    enquiryType: req.enquiryType,
    villa: req.villa || undefined,
    visitDate: req.visitDate || undefined,
    visitTime: req.visitTime || undefined,
    message: req.message,
    leadSource: "Website",
    utm: { source: a.utm_source, medium: a.utm_medium, campaign: a.utm_campaign, content: a.utm_content, term: a.utm_term },
    referrer: a.referrer,
    landingPage: a.landingPage,
    submissionPage: req.submissionPage,
    timestamp: now.toISOString(),
    consent: { given: true, timestamp: req.consentTimestamp, privacyPolicyVersion },
  };
}
