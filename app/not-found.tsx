import Link from "next/link";
import { EmblemLines, TextLink } from "@/components/ui/primitives";

export const metadata = { title: "Page not found | Bhuvana Boulevard", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="relative flex min-h-[90svh] items-center overflow-hidden pt-28">
      <EmblemLines className="pointer-events-none absolute -right-16 bottom-0 h-[80%] w-auto text-forest/[0.06]" />
      <div className="shell relative">
        <p className="label mb-6 text-olive">404</p>
        <h1 className="h-section max-w-2xl">
          This path leads <em>elsewhere.</em>
        </h1>
        <p className="lede mt-8 max-w-md">The page you were looking for has moved or no longer exists.</p>
        <div className="mt-10 flex flex-wrap gap-8">
          <TextLink href="/">Return home</TextLink>
          <TextLink href="/residences">Explore the Residences</TextLink>
          <Link href="/contact" className="link">
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}
