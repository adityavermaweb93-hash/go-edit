import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { getPageContent, updatePageContent, logActivity } from "@/lib/contentStore";

export const revalidate = 0;

export async function GET(req: NextRequest) {
  const auth = await requireAuth(req);
  if ("error" in auth) return auth.error;

  const url = new URL(req.url);
  const pageKey = url.searchParams.get("pageKey") || "home_hero";

  const content = await getPageContent(pageKey);
  return NextResponse.json({ success: true, pageKey, content });
}

export async function PUT(req: NextRequest) {
  const auth = await requireAuth(req);
  if ("error" in auth) return auth.error;

  try {
    const body = await req.json();
    const pageKey = body.pageKey || "home_hero";

    const updated = await updatePageContent(pageKey, {
      headline: body.headline,
      subheadline: body.subheadline,
      bodyText: body.bodyText,
      ctaText: body.ctaText,
      ctaLink: body.ctaLink,
      mediaUrl: body.mediaUrl,
    });

    await logActivity({
      adminId: auth.user.userId,
      action: "UPDATE_CMS_CONTENT",
      entity: "PageContent",
      entityId: pageKey,
      description: `Updated website content for section ${pageKey}`,
    });

    return NextResponse.json({ success: true, content: updated });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Failed to update page content" }, { status: 500 });
  }
}