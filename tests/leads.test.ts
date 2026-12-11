import { test } from "node:test";
import assert from "node:assert/strict";
import { leadRequestSchema, normaliseLead, clean } from "../lib/leads/schema.ts";
import { rateLimited } from "../lib/leads/guards.ts";

const base = {
  fullName: "  Asha <b>Rao</b> ",
  countryCode: "+91",
  mobile: "98450 12345",
  email: "",
  consent: true,
  submissionId: "6f1c2a1e-6f0b-4b8f-9d33-2c4b1f0a9e10",
  enquiryType: "site_visit",
  consentTimestamp: new Date().toISOString(),
  attribution: { utm_source: "google", landingPage: "/?utm_source=google" },
};

test("valid lead is sanitised and normalised", () => {
  const r = leadRequestSchema.safeParse(base);
  assert.ok(r.success, JSON.stringify(!r.success && r.error.issues));
  const lead = normaliseLead(r.data, "v1", new Date("2026-01-01T00:00:00Z"));
  assert.equal(lead.fullName, "Asha bRao/b");
  assert.equal(lead.mobile, "9845012345");
  assert.equal(lead.email, undefined);
  assert.equal(lead.utm.source, "google");
  assert.equal(lead.consent.privacyPolicyVersion, "v1");
});

test("rejects missing consent, bad phone, bad enquiry type", () => {
  assert.equal(leadRequestSchema.safeParse({ ...base, consent: false }).success, false);
  assert.equal(leadRequestSchema.safeParse({ ...base, mobile: "12ab" }).success, false);
  assert.equal(leadRequestSchema.safeParse({ ...base, enquiryType: "buy_now" }).success, false);
  assert.equal(leadRequestSchema.safeParse({ ...base, message: "x".repeat(1001) }).success, false);
});

test("clean strips control chars and angle brackets", () => {
  assert.equal(clean("a\u0000b<script>"), "abscript");
});

test("rate limit allows 5 per window then blocks", () => {
  const ip = "test-" + Math.random();
  for (let i = 0; i < 5; i++) assert.equal(rateLimited(ip, 1000 + i), false);
  assert.equal(rateLimited(ip, 1010), true);
  assert.equal(rateLimited(ip, 1000 + 11 * 60 * 1000), false);
});

test("Leadrat mapping keeps every detail and tags the project", async () => {
  const { toLeadratLead } = await import("../lib/crm/leadrat.ts");
  const r = leadRequestSchema.parse({ ...base, villa: "East Villa", visitDate: "2027-01-10", visitTime: "Morning", message: "Corner unit?" });
  const body = toLeadratLead(normaliseLead(r, "1.0"), "Bhuvana Boulevard");
  assert.equal(body.contactNo, "+919845012345");
  assert.equal(body.enquiry.leadSource, "website");
  assert.deepEqual(body.projectsList, ["Bhuvana Boulevard"]);
  assert.equal("email" in body, false);
  for (const s of ["Site visit request", "Villa: East Villa", "Preferred visit: 2027-01-10 Morning", "Message: Corner unit?", "source=google"]) assert.match(body.notes, new RegExp(s));
  assert.equal("projectsList" in toLeadratLead(normaliseLead(r, "1.0"), undefined), false);
  assert.equal(toLeadratLead(normaliseLead(r, "1.0"), undefined, "u-1").assignTo, "u-1");
  assert.equal("assignTo" in toLeadratLead(normaliseLead(r, "1.0"), undefined, undefined), false);
});
