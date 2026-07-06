import fs from "fs";
import path from "path";
import type { MenuCategory } from "@/lib/menu";
import type { SiteConfig } from "@/lib/siteConfig";

// The admin panel edits local files, so it only works where the filesystem is
// writable: `next dev` on your machine. Production builds serve a 404.
export function adminEnabled(): boolean {
  return process.env.NODE_ENV === "development";
}

export function adminDisabledResponse(): Response {
  return Response.json(
    { error: "Admin API is only available in development (npm run dev)." },
    { status: 404 }
  );
}

const dataDir = path.join(process.cwd(), "data");
export const dishesDir = path.join(process.cwd(), "public", "images", "dishes");

function readJson<T>(file: string): T {
  return JSON.parse(fs.readFileSync(path.join(dataDir, file), "utf8")) as T;
}

function writeJson(file: string, value: unknown): void {
  fs.writeFileSync(
    path.join(dataDir, file),
    JSON.stringify(value, null, 2) + "\n"
  );
}

export function readMenu(): { categories: MenuCategory[] } {
  return readJson("menu.json");
}

export function writeMenu(categories: MenuCategory[]): void {
  writeJson("menu.json", { categories });
}

export function readPhotos(): Record<string, string> {
  return readJson("photos.json");
}

export function writePhotos(photos: Record<string, string>): void {
  writeJson("photos.json", photos);
}

export function readSite(): SiteConfig {
  return readJson("site.json");
}

export function writeSite(site: SiteConfig): void {
  writeJson("site.json", site);
}

function isLocalizedString(v: unknown): v is { sq: string; en: string } {
  const o = v as { sq?: unknown; en?: unknown };
  return !!v && typeof o.sq === "string" && typeof o.en === "string";
}

export function validateCategories(value: unknown): string | null {
  if (!Array.isArray(value)) return "categories must be an array";
  const seen = new Set<string>();
  for (const cat of value as MenuCategory[]) {
    if (!cat || typeof cat.slug !== "string" || !cat.slug.trim())
      return "every category needs a slug";
    if (!isLocalizedString(cat.name))
      return `category "${cat.slug}": name must have sq and en`;
    if (!Array.isArray(cat.items))
      return `category "${cat.slug}": items must be an array`;
    for (const item of cat.items) {
      if (!item || typeof item.slug !== "string" || !item.slug.trim())
        return `category "${cat.slug}": every item needs a slug`;
      if (seen.has(item.slug)) return `duplicate item slug "${item.slug}"`;
      seen.add(item.slug);
      if (!isLocalizedString(item.name))
        return `item "${item.slug}": name must have sq and en`;
      if (item.description !== undefined && !isLocalizedString(item.description))
        return `item "${item.slug}": description must have sq and en`;
      if (typeof item.price !== "number" && typeof item.price !== "string")
        return `item "${item.slug}": price must be a number or text`;
    }
  }
  return null;
}

export function validatePhotos(value: unknown): string | null {
  if (!value || typeof value !== "object" || Array.isArray(value))
    return "photos must be an object of slug → url";
  for (const [slug, url] of Object.entries(value as Record<string, unknown>)) {
    if (typeof url !== "string")
      return `photo for "${slug}" must be a URL string`;
  }
  return null;
}

const SITE_STRING_FIELDS: (keyof SiteConfig)[] = [
  "businessName",
  "title",
  "description",
  "siteUrl",
  "ogImage",
  "heroPhoto",
  "address",
  "phone",
];

export function validateSite(value: unknown): string | null {
  if (!value || typeof value !== "object")
    return "site settings must be an object";
  const site = value as Record<string, unknown>;
  for (const field of SITE_STRING_FIELDS) {
    if (typeof site[field] !== "string") return `${field} must be text`;
  }
  if (
    !Array.isArray(site.keywords) ||
    site.keywords.some((k) => typeof k !== "string")
  )
    return "keywords must be a list of strings";
  if (site.siteUrl) {
    try {
      new URL(site.siteUrl as string);
    } catch {
      return "siteUrl must be a full URL (https://…) or empty";
    }
  }
  return null;
}
