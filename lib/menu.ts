import menuData from "@/data/menu.json";

export type MenuItemPrice = number | string;

export interface MenuItem {
  slug: string;
  name: { sq: string; en: string };
  description?: { sq: string; en: string };
  price: MenuItemPrice;
}

export interface MenuCategory {
  slug: string;
  name: { sq: string; en: string };
  items: MenuItem[];
}

// Menu content lives in data/menu.json — edit it via the admin panel (/admin)
// or directly in the file. This module only provides the types.
export const menuCategories: MenuCategory[] =
  menuData.categories as MenuCategory[];
