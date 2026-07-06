# Tryeza e Shtëpisë — Restaurant Website

A bilingual (Albanian / English) restaurant website for **Tryeza e Shtëpisë**, a traditional Albanian restaurant in Tirana.

Built with **Next.js 16 (App Router) + TypeScript + Tailwind CSS**.

---

## Running the site

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm start       # serve the production build
```

---

## Admin panel

Run the site locally and open [http://localhost:3000/admin](http://localhost:3000/admin):

```bash
npm run dev
```

The panel has two tabs:

- **Products** — add, edit, delete and reorder menu items and categories,
  change prices and descriptions (Albanian + English), and upload dish photos
  (saved into `public/images/dishes/`).
- **SEO & Site** — page title, Google description, keywords, site URL,
  social-share image, business info (used for the Restaurant structured data),
  and the hero photo.

Press **Save** to write the changes. All content lives in plain JSON files
under `data/` (`menu.json`, `photos.json`, `site.json`), so every edit is
visible in git. The admin panel and its API only work locally in `npm run dev`
— in a production build `/admin` returns 404, so it never ships to visitors.

**Workflow:** edit in the panel → Save → check the site at `localhost:3000` →
commit and redeploy.

---

## Project structure

```
app/
  data/
    menu.json         # All menu content (edited by the admin panel)
    photos.json       # Dish slug → photo URL mapping
    site.json         # SEO + business settings
  app/
    admin/            # Local admin panel (dev only)
    api/admin/        # Admin API routes (dev only)
    robots.ts         # robots.txt (blocks /admin, /api)
    sitemap.ts        # sitemap.xml (needs siteUrl in site.json)
    layout.tsx        # Root layout — fonts, LanguageProvider
    page.tsx          # Single page — assembles all sections
    globals.css       # Tailwind base styles + font variables
  components/
    Header.tsx        # Sticky nav with language toggle (SQ | EN)
    Hero.tsx          # Full-height hero with fallback gradient
    About.tsx         # About paragraph + stats
    MenuSection.tsx   # All menu categories
    MenuItemCard.tsx  # Individual dish card
    DishImage.tsx     # Image with warm gradient fallback
    LocationHours.tsx # Map, address, hours table, open/closed badge
    Reviews.tsx       # Customer testimonials
    Footer.tsx        # Footer with address & hours summary
  lib/
    menu.ts           # All menu data (typed)
    i18n.ts           # All UI strings in SQ and EN
    LanguageContext.tsx  # React context — lang state + localStorage
    hours.ts          # Opening hours + isOpenNow() helper
  public/
    images/
      hero.jpg        # Place your hero photo here
      dishes/
        README.md     # AI prompts for every dish photo
        *.jpg         # Drop dish photos here (see README)
```

---

## Adding real dish photos

1. Open `public/images/dishes/README.md` — it lists every dish with a ready-to-use AI image generation prompt and the exact target filename.
2. Generate the image (Midjourney, DALL·E 3, Stable Diffusion, etc.) using the provided prompt.
3. Save it as a `.jpg` with the exact filename listed (e.g. `tasqebap-vici.jpg`).
4. Drop it into `public/images/dishes/`.

No code changes needed. The site picks up the photo automatically.

For the hero image: save as `public/images/hero.jpg` (1920×1080 px recommended).

Until a photo exists, the site shows a warm amber gradient placeholder with the dish name — no broken images.

---

## Changing menu items or prices

Edit `lib/menu.ts`. Each item has:

```ts
{
  slug: "tasqebap-vici",           // used as image filename
  name: { sq: "Tasqebap viçi", en: "Beef tas kebab (stew)" },
  price: 300,                       // number, or "170–200" for a range
}
```

---

## Adding or editing translations

Edit `lib/i18n.ts`. Add the key to both the `sq` and `en` objects, then use `t("your_key")` in any component wrapped in `LanguageProvider`.

---

## Deployment

The site is fully static (`next build` outputs static HTML). Deploy to:

- **Vercel** — push to GitHub and connect the repo (zero config)
- **Netlify** — build command `npm run build`, publish directory `.next`
- Any static host that supports Next.js

---

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router)
- [TypeScript](https://typescriptlang.org)
- [Tailwind CSS v4](https://tailwindcss.com)
- [Google Fonts](https://fonts.google.com) — Playfair Display (serif) + Inter (sans)
