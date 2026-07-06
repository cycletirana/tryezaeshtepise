import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/siteConfig";

export default function sitemap(): MetadataRoute.Sitemap {
  // Until siteUrl is set in data/site.json (via the admin panel), there is no
  // public URL to advertise, so the sitemap stays empty.
  if (!siteConfig.siteUrl) return [];

  return [
    {
      url: siteConfig.siteUrl.replace(/\/$/, ""),
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
