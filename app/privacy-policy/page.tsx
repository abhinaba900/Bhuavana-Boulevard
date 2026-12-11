import type { Metadata } from "next";
import { contact, legal, site } from "@/content/site";
import { LegalPage } from "@/components/ui/LegalPage";
import { pageMeta } from "@/lib/og";
import { media } from "@/content/media";

export const metadata: Metadata = {
  title: "Privacy Policy | Bhuvana Boulevard",
  description: "How Bhuvana Boulevard and VSPR Developers collect, use and protect personal information submitted through this website.",
  ...pageMeta("/privacy-policy", media.exteriorNight),
};

export default function PrivacyPage() {
  return (
    <LegalPage label="Legal" title="Privacy Policy" updated={`Version ${legal.privacyPolicyVersion} · Effective date to be confirmed on approval`}>
      <p>
        This policy explains how {site.developer} (“we”, “us”), the developer of {site.name}, collects, uses and protects personal information when you use this website or contact us about
        the project. It updates the policy published on the previous website to reflect our enquiry forms, customer relationship management (CRM) system, analytics and advertising tools.
      </p>

      <h2>Information we collect</h2>
      <ul>
        <li>Details you submit through our forms: your name, mobile number with country code, and optionally your email address, villa preference, preferred visit date and time, and message.</li>
        <li>A record of your consent to be contacted, the time it was given and the version of this policy you acknowledged.</li>
        <li>
          Marketing attribution: the campaign parameters (UTM tags), referring website, landing page and the page from which you submitted an enquiry. These help us understand which channels
          bring visitors to the site.
        </li>
        <li>Technical information such as IP address and browser type, used to protect the forms from spam and abuse.</li>
        <li>If you accept analytics cookies: usage information such as pages viewed and interactions, collected by the tools described below.</li>
      </ul>

      <h2>How we use it</h2>
      <ul>
        <li>To respond to your enquiry, arrange and confirm site visits, and share information you request about the project.</li>
        <li>To send you project updates where you have agreed to receive them. You can ask us to stop at any time.</li>
        <li>To measure and improve the website and our advertising.</li>
        <li>To prevent spam, fraud and misuse, and to meet our legal obligations.</li>
      </ul>

      <h2>Where your enquiry goes</h2>
      <p>
        Enquiries are sent securely from our server to our CRM provider, a service provider that stores and manages enquiries on our behalf. [CRM provider name and data location to be inserted
        once confirmed.] We do not keep a separate database of enquiries on this website.
      </p>

      <h2>Cookies, analytics and advertising</h2>
      <p>
        Optional analytics and advertising tools — Google Analytics 4, Google Ads conversion tracking and the Meta Pixel — are loaded only if you choose “Accept” on our cookie notice. We do
        not send your name, phone number or email address to these tools. Embedded Google Maps and Cloudflare Turnstile (used to protect our forms from automated spam) may set their own cookies
        when they load. You can clear your choice by deleting this site’s data in your browser.
      </p>

      <h2>Sharing</h2>
      <p>
        We do not sell or rent your personal information. We share it only with our internal sales team, service providers acting on our behalf (such as our CRM, hosting, analytics and
        spam-protection providers), and authorities where required by law.
      </p>

      <h2>Retention and security</h2>
      <p>
        We keep enquiry information for as long as needed to respond to you and for our legitimate business and legal purposes, and apply reasonable technical and organisational measures to
        protect it. [Retention period to be confirmed.]
      </p>

      <h2>Your choices and rights</h2>
      <p>
        Subject to applicable law, including the Digital Personal Data Protection Act, 2023, you may ask to access, correct or erase your personal information, withdraw consent, or nominate
        another person to exercise these rights. To do so, contact us using the details below. [Grievance officer details to be inserted if required.]
      </p>

      <h2>Contact</h2>
      <p>
        {site.name}, {contact.addressInline}
        <br />
        Email: <a href={`mailto:${contact.email}`}>{contact.email}</a> · Phone: <a href={contact.phoneHref}>{contact.phoneDisplay}</a>
      </p>

      <h2>Changes to this policy</h2>
      <p>We may update this policy from time to time. The version and effective date at the top of this page will change when we do.</p>
    </LegalPage>
  );
}
