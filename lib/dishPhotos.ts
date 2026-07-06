import photos from "@/data/photos.json";
import { siteConfig } from "@/lib/siteConfig";

// Photo mappings live in data/photos.json — edit them via the admin panel
// (/admin), which also handles file uploads into public/images/dishes/.
export const dishPhotos: Record<string, string> = photos;

export const heroPhoto = siteConfig.heroPhoto;
