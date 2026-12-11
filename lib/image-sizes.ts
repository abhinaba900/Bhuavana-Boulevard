/**
 * object-cover in a frame taller than the image shows it wider than the frame, so the browser
 * must fetch a wider file than `sizes` (the frame width) says, or a 16:9 render in a square is
 * upscaled 1.78x and looks blurry. Scales each `sizes` width by that zoom.
 * shortcut: uses the tallest aspect in the class list at every breakpoint, so wide breakpoints
 * over-fetch a little; pass per-breakpoint sizes if bandwidth ever matters more than sharpness.
 */
export function coverSizes(sizes: string, media: { width: number; height: number }, aspect?: string) {
  const ratios = [...(aspect ?? "").matchAll(/aspect-(?:square|\[(\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)\])/g)].map((m) => (m[1] ? +m[1] / +m[2] : 1));
  if (!ratios.length) return sizes;
  const zoom = media.width / media.height / Math.min(...ratios);
  if (zoom <= 1) return sizes;
  return sizes.replace(/(\d+(?:\.\d+)?)(vw|vh|px|rem)(?=\s*(,|$))/g, (_, n, u) => `${Math.ceil(n * zoom)}${u}`);
}

/** Full-bleed cover images in screen-height sections: on a portrait phone the image is ~1.78x the screen height wide, not 100vw. */
export const fullBleedSizes = "(max-aspect-ratio: 16/9) 178vh, 100vw";
