import type { Metadata } from "next";
import { media, galleryOrder } from "@/content/media";
import { PageHero } from "@/components/ui/PageHero";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";

export const metadata: Metadata = {
  title: "Bhuvana Boulevard Villas – Photos & Gallery",
  description: "Architectural renders of the villas, interiors, terrace gardens and community amenities at Bhuvana Boulevard, off Varthur Road, Bengaluru.",
  alternates: { canonical: "/gallery" },
  openGraph: { url: "/gallery", images: [media.living.src] },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        label="Gallery"
        title={<>See yourself <em>here.</em></>}
        subtitle="A closer look at the spaces, architecture and details that define Bhuvana Boulevard."
        media={media.living}
        position="55% 50%"
        crumb="Gallery"
        path="/gallery"
        short
      />
      <section aria-label="Image gallery" className="py-[clamp(4rem,8vw,7rem)]">
        <div className="shell">
          <GalleryGrid items={galleryOrder} />
          <p className="mt-12 max-w-2xl text-[0.75rem] leading-relaxed text-ink-soft">
            All images shown are architectural renders and artist’s impressions for representation only. Construction progress photographs will be added here as they become available.
          </p>
        </div>
      </section>
    </>
  );
}
