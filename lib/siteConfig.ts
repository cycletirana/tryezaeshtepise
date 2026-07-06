import site from "@/data/site.json";

export interface SiteConfig {
  businessName: string;
  title: string;
  description: string;
  keywords: string[];
  /** Absolute URL of the deployed site, e.g. "https://tryezaeshtepise.al". Empty until deployed. */
  siteUrl: string;
  /** Social-share image URL. Falls back to heroPhoto when empty. */
  ogImage: string;
  heroPhoto: string;
  address: string;
  phone: string;
}

export const siteConfig: SiteConfig = site;
