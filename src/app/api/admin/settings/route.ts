import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { SiteSettingsSchema } from "@/lib/validation";

export async function GET() {
  const settings = await prisma.siteSetting.findUnique({
    where: { id: "default" },
  });
  const seo = await prisma.seoMetadata.findMany();
  return NextResponse.json({ settings, seo });
}

export async function PUT(req: NextRequest) {
  const auth = await requireAuth(req);
  if ("error" in auth) return auth.error;

  const body = await req.json();
  const { settings, seo } = body;

  let updatedSettings = null;
  if (settings) {
    const parsed = SiteSettingsSchema.safeParse(settings);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message }, { status: 400 });
    }
    updatedSettings = await prisma.siteSetting.upsert({
      where: { id: "default" },
      update: parsed.data,
      create: { id: "default", ...parsed.data },
    });
  }

  // Update SEO items if provided
  if (seo && Array.isArray(seo)) {
    for (const item of seo) {
      if (item.pageKey) {
        await prisma.seoMetadata.upsert({
          where: { pageKey: item.pageKey },
          update: {
            metaTitle: item.metaTitle,
            metaDescription: item.metaDescription,
            canonicalUrl: item.canonicalUrl || null,
            keywords: item.keywords || null,
            ogImage: item.ogImage || null,
          },
          create: {
            pageKey: item.pageKey,
            metaTitle: item.metaTitle,
            metaDescription: item.metaDescription,
            canonicalUrl: item.canonicalUrl || null,
            keywords: item.keywords || null,
            ogImage: item.ogImage || null,
          },
        });
      }
    }
  }

  return NextResponse.json({ success: true, settings: updatedSettings });
}
