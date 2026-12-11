import type { Metadata } from "next";
import type { Media } from "@/content/media";
import { site } from "@/content/site";

/**
 * Canonical + share-preview tags for one page. Next merges `openGraph` shallowly, so each page
 * must repeat siteName/type/locale or it loses them. The image is the 1200x630 crop that
 * scripts/prepare-images.py writes to public/og/ (add the render to its OG list first).
 */
export function pageMeta(path: string, m: Media): Metadata {
  const images = [{ url: m.src.replace("/images/", "/og/"), width: 1200, height: 630, alt: m.alt }];
  return {
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: site.name, locale: "en_IN", url: path, images },
    twitter: { card: "summary_large_image", images },
  };
}
