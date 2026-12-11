import type { NextConfig } from "next";

const isProductionSite = process.env.NEXT_PUBLIC_SITE_ENV === "production";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    // Client wants full quality; the default 75 visibly softens these renders. Costs larger files.
    qualities: [100],
    deviceSizes: [390, 640, 828, 1080, 1280, 1600, 1920, 2400, 3840],
  },
  async redirects() {
    // Legacy WordPress URLs from the previous site.
    return [
      { source: "/home", destination: "/", permanent: true },
      { source: "/index.php", destination: "/", permanent: true },
      { source: "/privacy-policy/", destination: "/privacy-policy", permanent: true },
      { source: "/floor-plans", destination: "/residences#floor-plans", permanent: true },
      { source: "/floor-plan", destination: "/residences#floor-plans", permanent: true },
      { source: "/amenities", destination: "/lifestyle", permanent: true },
      { source: "/about", destination: "/our-story", permanent: true },
      { source: "/about-us", destination: "/our-story", permanent: true },
      { source: "/contact-us", destination: "/contact", permanent: true },
      { source: "/masterplan", destination: "/master-plan", permanent: true },
    ];
  },
  async headers() {
    const security = [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
    ];
    if (!isProductionSite) security.push({ key: "X-Robots-Tag", value: "noindex, nofollow" });
    return [{ source: "/:path*", headers: security }];
  },
};

export default nextConfig;
