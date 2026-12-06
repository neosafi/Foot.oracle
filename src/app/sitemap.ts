import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/predictions", "/statistics", "/history", "/about", "/privacy", "/terms"].map(
    (path) => ({
      url: `${siteConfig.url}${path}`,
      changeFrequency: path === "" ? "weekly" : "monthly",
      priority: path === "" ? 1 : 0.7,
      lastModified: new Date(),
    }),
  );
}
