import type { Metadata } from "next";
import { media } from "@/content/media";
import { plotCategories } from "@/content/places";
import { project } from "@/content/site";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal, SectionLabel } from "@/components/ui/primitives";
import { MasterPlanExplorer } from "@/components/viewers/MasterPlanExplorer";
import { SiteVisitButton } from "@/components/forms/SiteVisit";

export const metadata: Metadata = {
  title: "Bhuvana Boulevard Master Plan & Villa Layouts",
  description: "Explore the Bhuvana Boulevard master plan: 55 villas across three acres, landscaped avenues, clubhouse, pool, courts and parks, off Varthur Road, Bengaluru.",
  alternates: { canonical: "/master-plan" },
  openGraph: { url: "/master-plan", images: [media.aerial.src] },
};

export default function MasterPlanPage() {
  return (
    <>
      <PageHero
        label="Master Plan"
        title={<>Considered in every <em>detail.</em></>}
        subtitle="Discover how residences, landscaped avenues and community spaces come together at Bhuvana Boulevard."
        media={media.aerial}
        crumb="Master Plan"
        path="/master-plan"
        short
      />

      <section aria-labelledby="mp-title" className="py-[var(--section-y)]">
        <div className="shell">
          <div className="grid-12 mb-14 gap-y-8">
            <div className="col-span-4 md:col-span-6">
              <Reveal>
                <SectionLabel className="mb-7 text-olive">The Site</SectionLabel>
              </Reveal>
              <Reveal as="h2" id="mp-title" className="h-section" delay={80}>
                Three acres, <em>carefully</em> arranged.
              </Reveal>
            </div>
            <Reveal as="p" className="lede col-span-4 md:col-span-5 md:col-start-8 md:self-end" delay={140}>
              Villas are arranged in two blocks along a central tree-lined avenue, with the clubhouse, pool and courts gathered near the main entry.
            </Reveal>
          </div>
          <MasterPlanExplorer />
          <p className="mt-6 text-[0.75rem] text-ink-soft">Master plan as supplied by the developer. Indicative and not to scale; subject to approvals and change.</p>
        </div>
      </section>

      <section aria-labelledby="phase-title" className="border-t border-line bg-paper py-[var(--section-y)]">
        <div className="shell grid-12 gap-y-12">
          <div className="col-span-4 md:col-span-5">
            <SectionLabel className="mb-7 text-olive">Phases &amp; Categories</SectionLabel>
            <h2 id="phase-title" className="h-sub">
              {project.villaCount} villas, in {project.phases === 2 ? "two" : project.phases} phases.
            </h2>
            <p className="lede mt-6">
              The plan shows villas in Block A and Block B, oriented north, east and west. Ask our team which villas are in each phase and which are currently available.
            </p>
            <SiteVisitButton className="btn btn-primary mt-10" enquiryType="availability">
              Enquire About Villa Availability
            </SiteVisitButton>
          </div>
          <div className="col-span-4 md:col-span-6 md:col-start-7">
            <p className="label mb-4 text-olive">Plot categories on the master plan</p>
            <table className="w-full border-t border-line text-left text-[0.9375rem]">
              <caption className="sr-only">Villa plot categories by size and orientation</caption>
              <thead>
                <tr className="border-b border-line text-[0.75rem] text-ink-soft">
                  <th scope="col" className="py-3 font-medium">
                    Plot size
                  </th>
                  <th scope="col" className="py-3 font-medium">
                    Category
                  </th>
                </tr>
              </thead>
              <tbody>
                {plotCategories.map((p, i) => (
                  <tr key={i} className="border-b border-line">
                    <td className="py-4 font-serif text-[1.375rem] tabular-nums">{p.size}</td>
                    <td className="py-4">{p.label}</td>
                  </tr>
                ))}
                <tr className="border-b border-line">
                  <td className="py-4 font-serif text-[1.375rem]">—</td>
                  <td className="py-4">Premium villas</td>
                </tr>
              </tbody>
            </table>
            <p className="mt-4 text-[0.75rem] text-ink-soft">As per the master plan legend. Individual villa allocation and availability are confirmed by our sales team.</p>
          </div>
        </div>
      </section>
    </>
  );
}
