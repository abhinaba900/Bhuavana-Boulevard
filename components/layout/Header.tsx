"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { contact, nav } from "@/content/site";
import { Logo } from "@/components/ui/primitives";
import { SiteVisitButton } from "@/components/forms/SiteVisit";
import { useFocusTrap } from "@/components/ui/useFocusTrap";
import { track } from "@/lib/analytics";

/** Pages without a dark full-bleed hero start with the solid header. */
const SOLID = ["/privacy-policy", "/disclaimer"];

type Item = (typeof nav.primary)[number];

export function Header() {
  const pathname = usePathname();
  const knownPage = ["/", "/residences", "/lifestyle", "/master-plan", "/gallery", "/location", "/our-story", "/contact"].includes(pathname);
  const overHero = knownPage && !SOLID.includes(pathname);
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [drop, setDrop] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const burger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    setMenu(false);
    setDrop(false);
  }, [pathname]);

  const closeMenu = useCallback(() => {
    setMenu(false);
    burger.current?.focus();
  }, []);
  useFocusTrap(menuRef, menu, closeMenu);
  useEffect(() => {
    document.documentElement.style.overflow = menu ? "hidden" : "";
  }, [menu]);

  const light = overHero && !scrolled && !menu;
  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-forest focus:px-4 focus:py-3 focus:text-ivory">
        Skip to content
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,height,box-shadow,color] duration-500 ease-[var(--ease-quiet)] ${
          light ? "h-[5.75rem] text-ivory" : "h-[4.5rem] bg-ivory text-ink shadow-[0_1px_0_var(--color-line)]"
        }`}
      >
        {light && <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 h-40 bg-gradient-to-b from-forest-deep/55 to-transparent" />}
        <div className="shell flex h-full items-center justify-between gap-8">
          <Link href="/" aria-label="Bhuvana Boulevard, home" className="relative z-10 block w-[9.5rem] shrink-0 sm:w-[11rem]">
            <span className={`block transition-opacity duration-500 ${light ? "opacity-100" : "opacity-0"}`}>
              <Logo tone="light" priority />
            </span>
            <span className={`absolute inset-0 transition-opacity duration-500 ${light ? "opacity-0" : "opacity-100"}`}>
              <Logo tone="dark" priority />
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-9 text-[0.8125rem] font-medium tracking-[0.04em]">
              {nav.primary.map((item: Item) =>
                "children" in item ? (
                  <li key={item.label} className="relative" onMouseEnter={() => setDrop(true)} onMouseLeave={() => setDrop(false)}>
                    <button
                      type="button"
                      aria-expanded={drop}
                      aria-controls="explore-menu"
                      onClick={() => setDrop((d) => !d)}
                      onKeyDown={(e) => e.key === "Escape" && setDrop(false)}
                      className={`flex items-center gap-2 py-3 ${item.children.some((c) => isActive(c.href)) ? "opacity-100" : "opacity-85 hover:opacity-100"}`}
                    >
                      {item.label}
                      <svg aria-hidden width="9" height="6" viewBox="0 0 9 6" className={`transition-transform duration-300 ${drop ? "rotate-180" : ""}`} fill="none" stroke="currentColor">
                        <path d="M1 1l3.5 3.5L8 1" />
                      </svg>
                    </button>
                    <div
                      id="explore-menu"
                      className={`absolute top-full left-1/2 w-[19rem] -translate-x-1/2 pt-3 transition-[opacity,transform] duration-300 ${drop ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"}`}
                      onKeyDown={(e) => e.key === "Escape" && setDrop(false)}
                    >
                      <ul className="border border-line bg-paper p-2 text-ink shadow-[0_18px_40px_-24px_rgba(28,41,34,.35)]">
                        {item.children.map((c) => (
                          <li key={c.href}>
                            <Link href={c.href} className="block px-4 py-3.5 transition-colors hover:bg-ivory" aria-current={isActive(c.href) ? "page" : undefined}>
                              <span className="block font-serif text-[1.375rem] leading-none tracking-normal">{c.label}</span>
                              <span className="mt-1.5 block text-[0.75rem] font-normal tracking-normal text-ink-soft">{c.description}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                ) : (
                  <li key={item.href}>
                    <Link href={item.href} aria-current={isActive(item.href) ? "page" : undefined} className="group relative py-3 opacity-85 hover:opacity-100 aria-[current=page]:opacity-100">
                      {item.label}
                      <span className="absolute -bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-500 group-hover:scale-x-100 group-aria-[current=page]:scale-x-100" />
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <SiteVisitButton className={`btn hidden !min-h-11 !px-5 sm:inline-flex ${light ? "btn-outline btn-outline-light" : "btn-primary"}`} />
            <button
              ref={burger}
              type="button"
              className="relative z-10 -mr-2 grid size-11 place-items-center lg:hidden"
              aria-label={menu ? "Close menu" : "Open menu"}
              aria-expanded={menu}
              aria-controls="mobile-menu"
              onClick={() => setMenu((m) => !m)}
            >
              <span className="relative block h-3 w-7">
                <span className={`absolute left-0 h-px w-full bg-current transition-transform duration-500 ${menu ? "top-1.5 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 h-px bg-current transition-all duration-500 ${menu ? "top-1.5 w-full -rotate-45" : "top-3 w-5"}`} />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile overlay */}
      <div
        id="mobile-menu"
        ref={menuRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={`fixed inset-0 z-[60] flex flex-col bg-ivory pt-[4.5rem] text-ink transition-[opacity,visibility] duration-500 lg:hidden ${menu ? "visible opacity-100" : "invisible opacity-0"}`}
      >
        <div className="shell absolute inset-x-0 top-0 flex h-[4.5rem] items-center justify-between">
          <Link href="/" aria-label="Bhuvana Boulevard, home" className="block w-[9.5rem] sm:w-[11rem]">
            <Logo tone="dark" />
          </Link>
          <button type="button" onClick={closeMenu} className="-mr-2 grid size-11 place-items-center" aria-label="Close menu">
            <span className="relative block h-3 w-7">
              <span className="absolute top-1.5 left-0 h-px w-full rotate-45 bg-current" />
              <span className="absolute top-1.5 left-0 h-px w-full -rotate-45 bg-current" />
            </span>
          </button>
        </div>
        <nav aria-label="Mobile" className="shell flex flex-1 flex-col overflow-y-auto pt-8 pb-6">
          <ul className="space-y-1">
            {[
              { label: "Home", href: "/" },
              ...nav.footer.map((l) => ({ ...l, label: l.label.replace("The ", "") })),
              { label: "Contact", href: "/contact" },
            ].map((l, i) => (
              <li key={l.href} style={{ transitionDelay: menu ? `${120 + i * 55}ms` : "0ms" }} className={`transition-[opacity,transform] duration-700 ${menu ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}>
                <Link href={l.href} aria-current={pathname === l.href ? "page" : undefined} className="flex items-baseline gap-4 py-1.5 font-serif text-[clamp(2.1rem,9vw,3rem)] leading-tight aria-[current=page]:italic">
                  <span className="w-6 font-sans text-[0.6875rem] tracking-[0.12em] text-olive">{String(i + 1).padStart(2, "0")}</span>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className={`mt-auto pt-10 transition-opacity delay-500 duration-700 ${menu ? "opacity-100" : "opacity-0"}`}>
            <div className="rule mb-6" />
            <a href={contact.phoneHref} className="block text-lg font-medium" onClick={() => track("phone_click", { location: "mobile_menu" })}>
              {contact.phoneDisplay}
            </a>
            <a href={`mailto:${contact.email}`} className="mt-1 block text-ink-soft">
              {contact.email}
            </a>
            <p className="mt-1 text-sm text-ink-soft">{contact.addressInline}</p>
            <SiteVisitButton className="btn btn-primary mt-7 w-full" />
          </div>
        </nav>
      </div>
    </>
  );
}
