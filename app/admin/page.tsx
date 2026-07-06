"use client";

import { useEffect, useRef, useState } from "react";
import type { MenuCategory, MenuItem } from "@/lib/menu";
import type { SiteConfig } from "@/lib/siteConfig";

type Tab = "menu" | "seo";

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replaceAll("ë", "e")
    .replaceAll("ç", "c")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function uniqueSlug(base: string, taken: Set<string>): string {
  if (!base) base = "item";
  let slug = base;
  let n = 2;
  while (taken.has(slug)) slug = `${base}-${n++}`;
  return slug;
}

/** Prices are edited as text; numeric-looking values are stored as numbers. */
function parsePrice(raw: string): number | string {
  const trimmed = raw.trim();
  return /^\d+(\.\d+)?$/.test(trimmed) ? Number(trimmed) : trimmed;
}

const inputCls =
  "w-full rounded border border-zinc-700 bg-zinc-900 px-2 py-1.5 text-sm text-zinc-100 " +
  "placeholder-zinc-500 focus:border-emerald-500 focus:outline-none";
const labelCls = "block text-[11px] font-semibold uppercase tracking-wide text-zinc-400 mb-1";
const btnCls =
  "rounded border border-zinc-600 px-2 py-1 text-xs text-zinc-300 hover:bg-zinc-700 " +
  "disabled:opacity-30 disabled:hover:bg-transparent";

export default function AdminPage() {
  const [categories, setCategories] = useState<MenuCategory[] | null>(null);
  const [photos, setPhotos] = useState<Record<string, string>>({});
  const [site, setSite] = useState<SiteConfig | null>(null);
  const [tab, setTab] = useState<Tab>("menu");
  const [expanded, setExpanded] = useState<string | null>(null);
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const [menuRes, siteRes] = await Promise.all([
          fetch("/api/admin/menu"),
          fetch("/api/admin/site"),
        ]);
        if (!menuRes.ok || !siteRes.ok) {
          const body = await (menuRes.ok ? siteRes : menuRes).json().catch(() => null);
          throw new Error(body?.error ?? "Failed to load data");
        }
        const menu = await menuRes.json();
        setCategories(menu.categories);
        setPhotos(menu.photos);
        setSite(await siteRes.json());
      } catch (e) {
        setLoadError(e instanceof Error ? e.message : String(e));
      }
    })();
  }, []);

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  function touch() {
    setDirty(true);
    setStatus(null);
  }

  function updateCategories(next: MenuCategory[]) {
    setCategories(next);
    touch();
  }

  async function save() {
    if (!categories || !site) return;
    setSaving(true);
    setStatus(null);
    try {
      const [menuRes, siteRes] = await Promise.all([
        fetch("/api/admin/menu", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ categories, photos }),
        }),
        fetch("/api/admin/site", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(site),
        }),
      ]);
      for (const res of [menuRes, siteRes]) {
        if (!res.ok) {
          const body = await res.json().catch(() => null);
          throw new Error(body?.error ?? `Save failed (${res.status})`);
        }
      }
      setDirty(false);
      setStatus({ kind: "ok", text: "Saved. Refresh the site to see the changes." });
    } catch (e) {
      setStatus({ kind: "error", text: e instanceof Error ? e.message : String(e) });
    } finally {
      setSaving(false);
    }
  }

  async function uploadPhoto(target: string, file: File): Promise<string | null> {
    const form = new FormData();
    form.append("file", file);
    form.append("target", target);
    const res = await fetch("/api/admin/upload", { method: "POST", body: form });
    const body = await res.json().catch(() => null);
    if (!res.ok) {
      setStatus({ kind: "error", text: body?.error ?? "Upload failed" });
      return null;
    }
    return body.url as string;
  }

  if (loadError) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-8">
        <p className="text-red-400 text-sm max-w-md text-center">
          {loadError} — the admin panel only works locally with{" "}
          <code className="text-zinc-300">npm run dev</code>.
        </p>
      </div>
    );
  }

  if (!categories || !site) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <p className="text-zinc-500 text-sm">Loading…</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Top bar */}
      <header className="sticky top-0 z-20 border-b border-zinc-800 bg-zinc-950/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center gap-4 px-4 py-3">
          <h1 className="font-bold text-sm tracking-wide">
            Tryeza e Shtëpisë <span className="text-emerald-400">· Admin</span>
          </h1>
          <nav className="flex gap-1">
            {(["menu", "seo"] as Tab[]).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`rounded px-3 py-1 text-xs font-semibold ${
                  tab === t ? "bg-zinc-800 text-white" : "text-zinc-400 hover:text-white"
                }`}
              >
                {t === "menu" ? "Products" : "SEO & Site"}
              </button>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-3">
            {status && (
              <span
                className={`text-xs ${status.kind === "ok" ? "text-emerald-400" : "text-red-400"}`}
              >
                {status.text}
              </span>
            )}
            {dirty && !status && (
              <span className="text-xs text-amber-400">Unsaved changes</span>
            )}
            <a
              href="/"
              target="_blank"
              className="text-xs text-zinc-400 underline hover:text-white"
            >
              View site ↗
            </a>
            <button
              onClick={save}
              disabled={saving || !dirty}
              className="rounded bg-emerald-600 px-4 py-1.5 text-xs font-bold text-white hover:bg-emerald-500 disabled:opacity-40"
            >
              {saving ? "Saving…" : "Save"}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-6">
        {tab === "menu" ? (
          <MenuEditor
            categories={categories}
            photos={photos}
            expanded={expanded}
            setExpanded={setExpanded}
            onChange={updateCategories}
            onPhotoUrlChange={(slug, url) => {
              setPhotos((p) => {
                const next = { ...p };
                if (url) next[slug] = url;
                else delete next[slug];
                return next;
              });
              touch();
            }}
            onUpload={async (slug, file) => {
              const url = await uploadPhoto(slug, file);
              if (url) {
                setPhotos((p) => ({ ...p, [slug]: url }));
                touch();
              }
            }}
          />
        ) : (
          <SeoEditor
            site={site}
            onChange={(next) => {
              setSite(next);
              touch();
            }}
            onUploadHero={async (file) => {
              const url = await uploadPhoto("hero", file);
              if (url) {
                setSite((s) => (s ? { ...s, heroPhoto: url } : s));
                touch();
              }
            }}
          />
        )}
      </main>
    </div>
  );
}

/* ────────────────────────── Menu tab ────────────────────────── */

function MenuEditor({
  categories,
  photos,
  expanded,
  setExpanded,
  onChange,
  onPhotoUrlChange,
  onUpload,
}: {
  categories: MenuCategory[];
  photos: Record<string, string>;
  expanded: string | null;
  setExpanded: (slug: string | null) => void;
  onChange: (next: MenuCategory[]) => void;
  onPhotoUrlChange: (slug: string, url: string) => void;
  onUpload: (slug: string, file: File) => void;
}) {
  const allSlugs = new Set(categories.flatMap((c) => c.items.map((i) => i.slug)));

  function updateCategory(index: number, patch: Partial<MenuCategory>) {
    onChange(categories.map((c, i) => (i === index ? { ...c, ...patch } : c)));
  }

  function moveCategory(index: number, delta: number) {
    const next = [...categories];
    const [cat] = next.splice(index, 1);
    next.splice(index + delta, 0, cat);
    onChange(next);
  }

  function deleteCategory(index: number) {
    const cat = categories[index];
    if (!confirm(`Delete category "${cat.name.sq}" and its ${cat.items.length} products?`))
      return;
    onChange(categories.filter((_, i) => i !== index));
  }

  function addCategory() {
    const taken = new Set(categories.map((c) => c.slug));
    const slug = uniqueSlug("kategori-e-re", taken);
    onChange([
      ...categories,
      { slug, name: { sq: "Kategori e re", en: "New category" }, items: [] },
    ]);
  }

  function addItem(catIndex: number) {
    const slug = uniqueSlug("produkt-i-ri", allSlugs);
    const item: MenuItem = {
      slug,
      name: { sq: "Produkt i ri", en: "New product" },
      description: { sq: "", en: "" },
      price: 0,
    };
    updateCategory(catIndex, { items: [...categories[catIndex].items, item] });
    setExpanded(slug);
  }

  function updateItem(catIndex: number, itemIndex: number, patch: Partial<MenuItem>) {
    const items = categories[catIndex].items.map((it, i) =>
      i === itemIndex ? { ...it, ...patch } : it
    );
    updateCategory(catIndex, { items });
  }

  function moveItem(catIndex: number, itemIndex: number, delta: number) {
    const items = [...categories[catIndex].items];
    const [item] = items.splice(itemIndex, 1);
    items.splice(itemIndex + delta, 0, item);
    updateCategory(catIndex, { items });
  }

  function deleteItem(catIndex: number, itemIndex: number) {
    const item = categories[catIndex].items[itemIndex];
    if (!confirm(`Delete "${item.name.sq}"?`)) return;
    updateCategory(catIndex, {
      items: categories[catIndex].items.filter((_, i) => i !== itemIndex),
    });
  }

  return (
    <div className="space-y-8">
      {categories.map((cat, ci) => (
        <section key={cat.slug} className="rounded-lg border border-zinc-800 bg-zinc-900/50">
          <div className="flex flex-wrap items-center gap-2 border-b border-zinc-800 px-4 py-3">
            <input
              className={`${inputCls} max-w-[220px] font-semibold`}
              value={cat.name.sq}
              onChange={(e) =>
                updateCategory(ci, { name: { ...cat.name, sq: e.target.value } })
              }
              placeholder="Emri (shqip)"
            />
            <input
              className={`${inputCls} max-w-[220px]`}
              value={cat.name.en}
              onChange={(e) =>
                updateCategory(ci, { name: { ...cat.name, en: e.target.value } })
              }
              placeholder="Name (English)"
            />
            <span className="text-xs text-zinc-500">{cat.items.length} products</span>
            <div className="ml-auto flex gap-1">
              <button className={btnCls} disabled={ci === 0} onClick={() => moveCategory(ci, -1)}>
                ↑
              </button>
              <button
                className={btnCls}
                disabled={ci === categories.length - 1}
                onClick={() => moveCategory(ci, 1)}
              >
                ↓
              </button>
              <button
                className={`${btnCls} text-red-400 hover:bg-red-950`}
                onClick={() => deleteCategory(ci)}
              >
                Delete
              </button>
            </div>
          </div>

          <ul className="divide-y divide-zinc-800/70">
            {cat.items.map((item, ii) => {
              const isOpen = expanded === item.slug;
              const photo = photos[item.slug];
              return (
                <li key={item.slug} className="px-4 py-2">
                  <div className="flex items-center gap-3">
                    {photo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={photo}
                        alt=""
                        className="h-10 w-10 shrink-0 rounded object-cover"
                      />
                    ) : (
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded bg-zinc-800 text-[9px] text-zinc-500">
                        no photo
                      </div>
                    )}
                    <button
                      className="min-w-0 flex-1 truncate text-left text-sm hover:text-emerald-300"
                      onClick={() => setExpanded(isOpen ? null : item.slug)}
                      title={isOpen ? "Collapse" : "Edit"}
                    >
                      {item.name.sq || <em className="text-zinc-500">unnamed</em>}
                      <span className="ml-2 text-xs text-zinc-500">
                        {item.price} Lek
                      </span>
                    </button>
                    <div className="flex gap-1">
                      <button className={btnCls} disabled={ii === 0} onClick={() => moveItem(ci, ii, -1)}>
                        ↑
                      </button>
                      <button
                        className={btnCls}
                        disabled={ii === cat.items.length - 1}
                        onClick={() => moveItem(ci, ii, 1)}
                      >
                        ↓
                      </button>
                      <button
                        className={btnCls}
                        onClick={() => setExpanded(isOpen ? null : item.slug)}
                      >
                        {isOpen ? "Close" : "Edit"}
                      </button>
                      <button
                        className={`${btnCls} text-red-400 hover:bg-red-950`}
                        onClick={() => deleteItem(ci, ii)}
                      >
                        ✕
                      </button>
                    </div>
                  </div>

                  {isOpen && (
                    <div className="mt-3 grid gap-3 rounded-md border border-zinc-800 bg-zinc-900 p-4 sm:grid-cols-2">
                      <div>
                        <label className={labelCls}>Name (Albanian)</label>
                        <input
                          className={inputCls}
                          value={item.name.sq}
                          onChange={(e) =>
                            updateItem(ci, ii, { name: { ...item.name, sq: e.target.value } })
                          }
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Name (English)</label>
                        <input
                          className={inputCls}
                          value={item.name.en}
                          onChange={(e) =>
                            updateItem(ci, ii, { name: { ...item.name, en: e.target.value } })
                          }
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Description (Albanian)</label>
                        <textarea
                          className={`${inputCls} h-16 resize-none`}
                          value={item.description?.sq ?? ""}
                          onChange={(e) =>
                            updateItem(ci, ii, {
                              description: {
                                sq: e.target.value,
                                en: item.description?.en ?? "",
                              },
                            })
                          }
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Description (English)</label>
                        <textarea
                          className={`${inputCls} h-16 resize-none`}
                          value={item.description?.en ?? ""}
                          onChange={(e) =>
                            updateItem(ci, ii, {
                              description: {
                                sq: item.description?.sq ?? "",
                                en: e.target.value,
                              },
                            })
                          }
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Price (Lek — number, or text like “170–200”)</label>
                        <input
                          className={inputCls}
                          defaultValue={String(item.price)}
                          onBlur={(e) => updateItem(ci, ii, { price: parsePrice(e.target.value) })}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Photo</label>
                        <div className="flex items-center gap-2">
                          <input
                            className={inputCls}
                            value={photo ?? ""}
                            placeholder="/images/dishes/… or https://…"
                            onChange={(e) => onPhotoUrlChange(item.slug, e.target.value)}
                          />
                          <UploadButton onFile={(f) => onUpload(item.slug, f)} />
                        </div>
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="px-4 py-3">
            <button className={btnCls} onClick={() => addItem(ci)}>
              + Add product
            </button>
          </div>
        </section>
      ))}

      <button className={btnCls} onClick={addCategory}>
        + Add category
      </button>
    </div>
  );
}

function UploadButton({ onFile }: { onFile: (file: File) => void }) {
  const inputRef = useRef<HTMLInputElement>(null);
  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) onFile(file);
          e.target.value = "";
        }}
      />
      <button
        className={`${btnCls} whitespace-nowrap`}
        onClick={() => inputRef.current?.click()}
      >
        Upload…
      </button>
    </>
  );
}

/* ────────────────────────── SEO tab ────────────────────────── */

function SeoEditor({
  site,
  onChange,
  onUploadHero,
}: {
  site: SiteConfig;
  onChange: (next: SiteConfig) => void;
  onUploadHero: (file: File) => void;
}) {
  const set = (patch: Partial<SiteConfig>) => onChange({ ...site, ...patch });

  return (
    <div className="max-w-2xl space-y-5">
      <section className="space-y-4 rounded-lg border border-zinc-800 bg-zinc-900/50 p-5">
        <h2 className="text-sm font-bold text-zinc-200">Search engines (SEO)</h2>
        <div>
          <label className={labelCls}>Page title (shows in Google & the browser tab)</label>
          <input className={inputCls} value={site.title} onChange={(e) => set({ title: e.target.value })} />
        </div>
        <div>
          <label className={labelCls}>Description (the snippet under the title in Google)</label>
          <textarea
            className={`${inputCls} h-20 resize-none`}
            value={site.description}
            onChange={(e) => set({ description: e.target.value })}
          />
        </div>
        <div>
          <label className={labelCls}>Keywords (comma-separated)</label>
          <input
            className={inputCls}
            value={site.keywords.join(", ")}
            onChange={(e) =>
              set({
                keywords: e.target.value.split(",").map((k) => k.trim()).filter(Boolean),
              })
            }
          />
        </div>
        <div>
          <label className={labelCls}>
            Site URL (after deploying, e.g. https://tryezaeshtepise.al — enables sitemap)
          </label>
          <input
            className={inputCls}
            value={site.siteUrl}
            placeholder="https://…"
            onChange={(e) => set({ siteUrl: e.target.value })}
          />
        </div>
        <div>
          <label className={labelCls}>Share image (shown when the site is shared on social media)</label>
          <input
            className={inputCls}
            value={site.ogImage}
            placeholder="Empty = use hero photo"
            onChange={(e) => set({ ogImage: e.target.value })}
          />
        </div>
      </section>

      <section className="space-y-4 rounded-lg border border-zinc-800 bg-zinc-900/50 p-5">
        <h2 className="text-sm font-bold text-zinc-200">Business info</h2>
        <div>
          <label className={labelCls}>Business name</label>
          <input
            className={inputCls}
            value={site.businessName}
            onChange={(e) => set({ businessName: e.target.value })}
          />
        </div>
        <div>
          <label className={labelCls}>Address</label>
          <input className={inputCls} value={site.address} onChange={(e) => set({ address: e.target.value })} />
        </div>
        <div>
          <label className={labelCls}>Phone</label>
          <input
            className={inputCls}
            value={site.phone}
            placeholder="+355 …"
            onChange={(e) => set({ phone: e.target.value })}
          />
        </div>
      </section>

      <section className="space-y-4 rounded-lg border border-zinc-800 bg-zinc-900/50 p-5">
        <h2 className="text-sm font-bold text-zinc-200">Hero photo (homepage background)</h2>
        {site.heroPhoto && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={site.heroPhoto} alt="Hero" className="h-32 w-full rounded object-cover" />
        )}
        <div className="flex items-center gap-2">
          <input
            className={inputCls}
            value={site.heroPhoto}
            onChange={(e) => set({ heroPhoto: e.target.value })}
          />
          <UploadButton onFile={onUploadHero} />
        </div>
      </section>
    </div>
  );
}
