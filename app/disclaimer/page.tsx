import type { Metadata } from "next";
import { legal, pricing, rera, site } from "@/content/site";
import { areaNote } from "@/content/residences";
import { LegalPage } from "@/components/ui/LegalPage";
import { pageMeta } from "@/lib/og";
import { media } from "@/content/media";

export const metadata: Metadata = {
  title: "Disclaimer | Bhuvana Boulevard",
  description: "Important information about images, plans, specifications, pricing and availability shown on the Bhuvana Boulevard website.",
  ...pageMeta("/disclaimer", media.exteriorNight),
};

export default function DisclaimerPage() {
  return (
    <LegalPage label="Legal" title="Disclaimer" updated="Draft · To be approved before publication">
      <p>
        The content of this website is for general information about {site.name}, a development by {site.developer}. It does not constitute an offer, an invitation to offer, or a contract of
        any kind. Visitors are requested to verify all details — including designs, plans, specifications, facilities, prices, payment schedules and terms — with our sales team and the
        relevant approved documents before making any decision to purchase.
      </p>

      <h2>Images and artist’s impressions</h2>
      <p>{legal.imageDisclaimer} Furniture, fittings, accessories and landscaping shown are for illustration only and do not form part of the offering unless stated in the agreement for sale.</p>

      <h2>Plans and areas</h2>
      <p>{areaNote}</p>

      <h2>Specifications</h2>
      <p>Specifications are indicative and as listed in the project brochure. Brands and materials may be substituted with equivalents. The specifications in the agreement for sale will prevail.</p>

      <h2>Pricing and inclusions</h2>
      <p>{pricing.disclaimer}</p>

      <h2>Availability</h2>
      <p>Availability of specific villas and configurations changes over time and is confirmed only by our sales team. Nothing on this website indicates current inventory.</p>

      <h2>Construction status and possession</h2>
      <p>Construction progress and possession timelines are communicated by our sales team and the RERA project records, and are not represented on this website.</p>

      <h2>Location information</h2>
      <p>
        Landmarks are named for general orientation. Travel times and distances depend on route and traffic and are not guaranteed. We make no representation about future infrastructure,
        development or property values.
      </p>

      <h2>RERA</h2>
      <p>
        Karnataka RERA registration numbers: {rera.numbers.join(" and ")}. Details are available on the{" "}
        <a href={rera.website} target="_blank" rel="noopener">
          Karnataka RERA website
        </a>
        .
      </p>

      <h2>Limitation of liability</h2>
      <p>
        Information is provided on an “as is” and “as available” basis. {site.developer} shall not be liable for any loss or damage arising from reliance on the information on this website.
      </p>
    </LegalPage>
  );
}
