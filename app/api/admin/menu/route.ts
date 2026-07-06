import {
  adminEnabled,
  adminDisabledResponse,
  readMenu,
  readPhotos,
  writeMenu,
  writePhotos,
  validateCategories,
  validatePhotos,
} from "@/lib/adminData";

export async function GET() {
  if (!adminEnabled()) return adminDisabledResponse();
  return Response.json({ categories: readMenu().categories, photos: readPhotos() });
}

export async function PUT(request: Request) {
  if (!adminEnabled()) return adminDisabledResponse();

  let body: { categories?: unknown; photos?: unknown };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const categoriesError = validateCategories(body.categories);
  if (categoriesError) return Response.json({ error: categoriesError }, { status: 400 });
  const photosError = validatePhotos(body.photos);
  if (photosError) return Response.json({ error: photosError }, { status: 400 });

  writeMenu(body.categories as Parameters<typeof writeMenu>[0]);
  writePhotos(body.photos as Record<string, string>);
  return Response.json({ ok: true });
}
