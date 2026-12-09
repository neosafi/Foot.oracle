import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/results", "/predictions", "/statistics", "/history", "/about", "/methodology", "/privacy", "/terms", "/contact"].map(
    (path) => ({
      url: `${siteConfig.url}${path}`,
      changeFrequency: path === "" ? "weekly" : "monthly",
      priority: path === "" ? 1 : 0.7,
      lastModified: "2026-12-07",
    }),
  );
}
