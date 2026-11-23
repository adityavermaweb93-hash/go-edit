import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { getSeoMetadataList, updateSeoMetadata, logActivity } from "@/lib/contentStore";

export const revalidate = 0;

export async function GET(req: NextRequest) {
  const auth = await requireAuth(req);
  if ("error" in auth) return auth.error;

  const seoList = await getSeoMetadataList();
  return NextResponse.json({ success: true, seoList });
}

export async function PUT(req: NextRequest) {
  const auth = await requireAuth(req);
  if ("error" in auth) return auth.error;

  try {
    const body = await req.json();

    const key = body.pageKey || body.pagePath;
    if (!key || !body.metaTitle || !body.metaDescription) {
      return NextResponse.json(
        { error: "Page key, meta title, and meta description are required" },
        { status: 400 }
      );
    }

    const updated = await updateSeoMetadata(key, {
      metaTitle: body.metaTitle,
      metaDescription: body.metaDescription,
      ogImage: body.ogImage,
      canonicalUrl: body.canonicalUrl,
      keywords: body.keywords,
    });

    await logActivity({
      adminId: auth.user.userId,
      action: "UPDATE_SEO",
      entity: "SeoMetadata",
      entityId: key,
      description: `Updated SEO metadata for: ${key}`,
    });

    return NextResponse.json({ success: true, seo: updated });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Failed to update SEO" }, { status: 500 });
  }
}