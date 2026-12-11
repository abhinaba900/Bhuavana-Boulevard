import type { MetadataRoute } from "next";
import { site } from "@/content/site";

const routes = ["", "/residences", "/lifestyle", "/master-plan", "/gallery", "/location", "/our-story", "/contact", "/privacy-policy", "/disclaimer"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({
    url: `${site.url}${r}`,
    changeFrequency: "monthly",
    priority: r === "" ? 1 : r.includes("policy") || r.includes("disclaimer") ? 0.2 : 0.8,
  }));
}
