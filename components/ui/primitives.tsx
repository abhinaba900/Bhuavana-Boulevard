import Image from "next/image";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { kindLabel, type Media } from "@/content/media";
import { coverSizes } from "@/lib/image-sizes";

export function SectionLabel({ children, className = "", index }: { children: ReactNode; className?: string; index?: string }) {
  return (
    <p className={`label flex items-center gap-4 ${className}`}>
      {index && <span className="font-serif text-[0.95rem] tracking-normal normal-case italic opacity-70">{index}</span>}
      <span aria-hidden className="h-px w-8 bg-brass" />
      <span>{children}</span>
    </p>
  );
}

export function Reveal({
  as: Tag = "div",
  delay = 0,
  mask = false,
  className = "",
  children,
  ...rest
}: { as?: "div" | "section" | "li" | "figure" | "p" | "h2" | "h3" | "span" | "address" | "ol"; delay?: number; mask?: boolean; className?: string; children: ReactNode } & Record<string, unknown>) {
  const Comp = Tag as "div";
  return (
    <Comp data-reveal={mask ? "mask" : ""} style={{ ["--d" as string]: `${delay}ms` }} className={className} {...rest}>
      {children}
    </Comp>
  );
}

type ImgProps = {
  media: Media;
  className?: string;
  sizes: string;
  priority?: boolean;
  /** Tailwind aspect class, e.g. "aspect-[4/5]". Omit to fill parent. */
  aspect?: string;
  position?: string;
  tag?: boolean;
  reveal?: boolean;
  hover?: boolean;
  rounded?: string;
};

/** ArchitecturalImage: crops via object-fit, always labels renders. */
export function ArchImage({ media, className = "", sizes, priority, aspect, position = "50% 50%", tag = true, reveal = true, hover = false, rounded = "" }: ImgProps) {
  sizes = coverSizes(sizes, media, aspect);
  return (
    <div
      data-reveal={reveal ? "mask" : undefined}
      className={`relative overflow-hidden bg-sand/30 ${aspect ? `w-full ${aspect} lg:max-h-[calc(100svh-10rem)]` : "h-full w-full"} ${hover ? "img-hover" : ""} ${rounded} ${className}`}
    >
      <Image src={media.src} alt={media.alt} fill sizes={sizes} priority={priority} className="object-cover" style={{ objectPosition: position }} />
      {tag && (
        <span className="pointer-events-none absolute right-3 bottom-3 bg-forest-deep/55 px-2 py-1 text-[0.625rem] font-medium tracking-[0.08em] text-ivory backdrop-blur-[2px]">
          {kindLabel[media.kind]}
        </span>
      )}
    </div>
  );
}

export function ButtonLink({ variant = "primary", className = "", children, ...rest }: ComponentProps<typeof Link> & { variant?: "primary" | "light" | "outline" | "outline-light" }) {
  return (
    <Link className={`btn btn-${variant === "outline-light" ? "outline btn-outline-light" : variant} ${className}`} {...rest}>
      {children}
    </Link>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 22 10" width="22" height="10" className={`arrow ${className}`} fill="none" stroke="currentColor" strokeWidth="1.1">
      <path d="M0 5h20M16 1l4 4-4 4" />
    </svg>
  );
}

export function TextLink({ children, className = "", ...rest }: ComponentProps<typeof Link>) {
  return (
    <Link className={`link ${className}`} {...rest}>
      {children}
      <Arrow />
    </Link>
  );
}

/** Supporting line emblem: an arch gateway with a sprig, derived from the logo's curves (not the logo itself). */
export function EmblemLines({ className = "", strokeWidth = 1 }: { className?: string; strokeWidth?: number }) {
  return (
    <svg aria-hidden viewBox="0 0 120 150" className={className} fill="none" stroke="currentColor" strokeWidth={strokeWidth} vectorEffect="non-scaling-stroke">
      <path d="M8 148V60C8 29 31 6 60 6s52 23 52 54v88" />
      <path d="M20 148V78c0-14 6-24 18-27" />
      <path d="M100 148V78c0-14-6-24-18-27" />
      <path d="M30 148V84c0-10 4-17 12-20" />
      <path d="M90 148V84c0-10-4-17-12-20" />
      <path d="M60 148V100" />
      <path d="M60 128c-6-2-10-6-11-12M60 128c6-2 10-6 11-12M60 116c-5-2-8-5-9-10M60 116c5-2 8-5 9-10M60 106c-3-1-5-4-5-7M60 106c3-1 5-4 5-7" />
      <path d="M0 148h120" />
    </svg>
  );
}

export function Logo({ tone = "dark", className = "", priority = false }: { tone?: "dark" | "light"; className?: string; priority?: boolean }) {
  return (
    <Image
      src={`/brand/logo-${tone}.png`}
      alt="Bhuvana Boulevard"
      width={1224}
      height={212}
      priority={priority}
      className={`h-auto ${className}`}
      sizes="240px"
    />
  );
}

/** Sets the final word of a headline in italic serif, e.g. "Take a moment for *yourself.*" */
export function italicLast(text: string) {
  const i = text.trimEnd().lastIndexOf(" ");
  if (i < 0) return <em>{text}</em>;
  return (
    <>
      {text.slice(0, i + 1)}
      <em>{text.slice(i + 1)}</em>
    </>
  );
}
