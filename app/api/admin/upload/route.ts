import fs from "fs";
import path from "path";
import {
  adminEnabled,
  adminDisabledResponse,
  dishesDir,
  readPhotos,
  writePhotos,
  readSite,
  writeSite,
} from "@/lib/adminData";

const EXT_BY_TYPE: Record<string, string> = {
  "image/jpeg": "jpeg",
  "image/png": "png",
  "image/webp": "webp",
};

// POST multipart/form-data: `file` (image) + `target` (dish slug, or "hero"
// for the hero/background photo). Saves the file under public/images/ and
// points the photo mapping at it.
export async function POST(request: Request) {
  if (!adminEnabled()) return adminDisabledResponse();

  const form = await request.formData();
  const file = form.get("file");
  const target = form.get("target");

  if (!(file instanceof File))
    return Response.json({ error: "Missing image file" }, { status: 400 });
  if (typeof target !== "string" || !/^[a-z0-9-]+$/.test(target))
    return Response.json(
      { error: "target must be a dish slug or \"hero\"" },
      { status: 400 }
    );

  const ext = EXT_BY_TYPE[file.type];
  if (!ext)
    return Response.json(
      { error: "Only JPEG, PNG or WebP images are supported" },
      { status: 400 }
    );

  const bytes = Buffer.from(await file.arrayBuffer());

  if (target === "hero") {
    const filePath = path.join(process.cwd(), "public", "images", `hero.${ext}`);
    fs.writeFileSync(filePath, bytes);
    const url = `/images/hero.${ext}?v=${Date.now()}`;
    const site = readSite();
    site.heroPhoto = url;
    writeSite(site);
    return Response.json({ url });
  }

  fs.mkdirSync(dishesDir, { recursive: true });
  const filePath = path.join(dishesDir, `${target}.${ext}`);
  fs.writeFileSync(filePath, bytes);
  // Cache-buster so a replaced photo shows up without a hard refresh.
  const url = `/images/dishes/${target}.${ext}?v=${Date.now()}`;
  const photos = readPhotos();
  photos[target] = url;
  writePhotos(photos);
  return Response.json({ url });
}
