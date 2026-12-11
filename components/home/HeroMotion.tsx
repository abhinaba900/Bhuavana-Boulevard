"use client";

import { useEffect } from "react";

/**
 * Hero entrance + gentle parallax, scoped to the element with data-hero.
 * GSAP is imported dynamically so it never blocks first paint. Content is visible without it.
 */
export function HeroMotion() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>("[data-hero]");
    if (!root) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lines = root.querySelectorAll<HTMLElement>(".hero-line > span");
    const fades = root.querySelectorAll<HTMLElement>(".hero-fade");
    const img = root.querySelector<HTMLElement>("[data-hero-img]");
    const show = () => {
      lines.forEach((l) => (l.style.transform = "none"));
      fades.forEach((f) => (f.style.opacity = "1"));
    };
    if (reduce) return show();

    let cleanup = () => {};
    let cancelled = false;
    const fallback = setTimeout(show, 2500); // if GSAP fails to load, never leave text hidden
    Promise.all([import("gsap"), import("gsap/ScrollTrigger")])
      .then(([{ gsap }, { ScrollTrigger }]) => {
        if (cancelled) return;
        clearTimeout(fallback);
        gsap.registerPlugin(ScrollTrigger);
        const delay = document.documentElement.dataset.intro === "1" ? 0.8 : 0.1;
        const tl = gsap.timeline({ delay, defaults: { ease: "power3.out" } });
        if (img) tl.fromTo(img, { scale: 1.1 }, { scale: 1, duration: 2.4, ease: "power2.out" }, 0);
        tl.fromTo(lines, { y: 0, yPercent: 110 }, { yPercent: 0, duration: 1.3, stagger: 0.12 }, 0.25);
        tl.to(fades, { opacity: 1, duration: 1.2, stagger: 0.12 }, 0.75);

        const mm = gsap.matchMedia();
        mm.add("(min-width: 768px) and (pointer: fine)", () => {
          if (img)
            gsap.to(img.parentElement, {
              yPercent: 12,
              ease: "none",
              scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true },
            });
          gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
            gsap.fromTo(el, { yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
          });
        });
        cleanup = () => {
          tl.kill();
          mm.revert();
        };
      })
      .catch(show);
    return () => {
      cancelled = true;
      clearTimeout(fallback);
      cleanup();
    };
  }, []);
  return null;
}
