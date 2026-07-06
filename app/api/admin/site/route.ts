import {
  adminEnabled,
  adminDisabledResponse,
  readSite,
  writeSite,
  validateSite,
} from "@/lib/adminData";
import type { SiteConfig } from "@/lib/siteConfig";

export async function GET() {
  if (!adminEnabled()) return adminDisabledResponse();
  return Response.json(readSite());
}

export async function PUT(request: Request) {
  if (!adminEnabled()) return adminDisabledResponse();

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const error = validateSite(body);
  if (error) return Response.json({ error }, { status: 400 });

  writeSite(body as SiteConfig);
  return Response.json({ ok: true });
}
