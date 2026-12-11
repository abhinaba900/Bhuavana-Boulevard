import Image from "next/image";
import Link from "next/link";
import { contact, legal, nav, pricing, rera, site, social } from "@/content/site";
import { EmblemLines, Logo } from "@/components/ui/primitives";
import { TrackedLink } from "@/components/analytics/TrackedLink";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="on-dark relative overflow-hidden bg-forest-deep text-ivory">
      <EmblemLines className="pointer-events-none absolute -right-24 -bottom-24 h-[38rem] w-auto text-ivory/[0.05]" strokeWidth={1.2} />
      <div className="shell relative pt-24 pb-10 md:pt-32">
        <div className="grid-12 gap-y-16">
          <div className="col-span-4 md:col-span-5">
            <Logo tone="light" className="w-[14rem]" />
            <p className="mt-10 font-serif text-[clamp(2rem,1.4rem+2vw,3rem)] leading-[1.05] italic">{site.tagline}</p>
            <div className="mt-8 flex items-center gap-5">
              <p className="text-sm text-ivory/65">A development by</p>
              {/* Ivory plate: the developer's red/olive logo is unreadable on forest green */}
              <span className="bg-ivory px-4 py-3">
                <Image src="/brand/vspr-developers.webp" alt={site.developer} width={1157} height={455} className="h-11 w-auto md:h-12" />
              </span>
            </div>
          </div>

          <nav aria-label="Footer" className="col-span-2 md:col-span-2 md:col-start-7">
            <p className="label mb-6 text-sand">Explore</p>
            <ul className="space-y-3 text-[0.9375rem]">
              {nav.footer.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-ivory/85 transition-colors hover:text-ivory">
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/contact" className="text-ivory/85 transition-colors hover:text-ivory">
                  Contact
                </Link>
              </li>
            </ul>
          </nav>

          <div className="col-span-4 md:col-span-3 md:col-start-10">
            <p className="label mb-6 text-sand">Contact</p>
            <address className="space-y-1 text-[0.9375rem] text-ivory/85 not-italic">
              <p>{contact.addressLines[0]}</p>
              <p>
                {contact.addressLines[1]}, {contact.addressLines[2]}.
              </p>
            </address>
            <ul className="mt-5 space-y-2 text-[0.9375rem]">
              <li>
                <TrackedLink event="phone_click" params={{ location: "footer" }} href={contact.phoneHref} className="hover:underline">
                  {contact.phoneDisplay}
                </TrackedLink>
              </li>
              <li>
                <a href={`mailto:${contact.email}`} className="break-all hover:underline">
                  {contact.email}
                </a>
              </li>
              <li className="pt-2">
                <TrackedLink event="directions_click" params={{ location: "footer" }} href={contact.directionsUrl} target="_blank" rel="noopener" className="link text-ivory">
                  Get Directions
                </TrackedLink>
              </li>
            </ul>
            {social.filter((s) => s.href).length > 0 && (
              <ul className="mt-6 flex gap-5 text-sm">
                {social
                  .filter((s) => s.href)
                  .map((s) => (
                    <li key={s.href}>
                      <a href={s.href} target="_blank" rel="noopener" className="hover:underline">
                        {s.label}
                      </a>
                    </li>
                  ))}
              </ul>
            )}
          </div>
        </div>

        <div className="rule mt-20 mb-8" />

        <div className="grid gap-8 text-[0.75rem] leading-relaxed text-ivory/60 md:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="label mb-3 text-sand">RERA registration</p>
            <ul className="space-y-1 font-medium tracking-[0.02em] text-ivory/80">
              {rera.numbers.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
            <p className="mt-3">
              Available on the{" "}
              <a href={rera.website} target="_blank" rel="noopener" className="underline underline-offset-4 hover:text-ivory">
                Karnataka RERA website
              </a>
              .
            </p>
          </div>
          <div className="space-y-3">
            {pricing.show && <p>{pricing.disclaimer}</p>}
            <p>{legal.imageDisclaimer}</p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-ivory/10 pt-6 text-[0.75rem] text-ivory/55 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {site.developer}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <Link href="/privacy-policy" className="hover:text-ivory">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/disclaimer" className="hover:text-ivory">
                Disclaimer
              </Link>
            </li>
            <li>Designed &amp; Developed by {site.designCredit.name}</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
