import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/siteConfig";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/api/"],
    },
    ...(siteConfig.siteUrl && {
      sitemap: `${siteConfig.siteUrl.replace(/\/$/, "")}/sitemap.xml`,
    }),
  };
}
