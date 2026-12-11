import type { ReactNode } from "react";
import { PlainHero } from "./PageHero";

/** Long-form legal layout with a review notice until the client's counsel approves the text. */
export function LegalPage({ label, title, updated, children }: { label: string; title: string; updated: string; children: ReactNode }) {
  return (
    <>
      <PlainHero label={label} title={title} updated={updated} />
      <section className="py-20 md:py-28">
        <div className="shell grid-12">
          <div className="col-span-4 md:col-span-8 md:col-start-3 lg:col-span-7 lg:col-start-3">
            <p className="mb-12 border-l-2 border-brass bg-paper px-5 py-4 text-[0.8125rem] text-ink-soft">
              Draft prepared for client and legal review. This text is not yet approved and must be confirmed by Bhuvana Boulevard / VSPR Developers and their legal advisers before publication.
            </p>
            <div className="space-y-6 text-[0.9375rem] leading-[1.8] text-ink-soft [&_h2]:mt-14 [&_h2]:font-serif [&_h2]:text-[1.75rem] [&_h2]:leading-tight [&_h2]:text-ink [&_li]:ml-5 [&_li]:list-disc [&_li]:pl-1 [&_ul]:space-y-2 [&_a]:text-ink [&_a]:underline [&_a]:underline-offset-4">
              {children}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
