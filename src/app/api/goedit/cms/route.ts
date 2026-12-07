import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { ensureCmsSeeded } from "@/lib/goedit/cmsSeed";

export async function GET() {
  try {
    await ensureCmsSeeded();

    const [settings, categories, templateRecords, elementItems, mediaAssets] =
      await Promise.all([
        prisma.goEditSiteSettings.findUnique({ where: { id: "default" } }),
        prisma.goEditCategory.findMany({ orderBy: { sortOrder: "asc" } }),
        prisma.goEditTemplateRecord.findMany({
          where: { status: "PUBLISHED" },
          orderBy: [{ featured: "desc" }, { popular: "desc" }, { createdAt: "asc" }],
        }),
        prisma.goEditElementItem.findMany({
          where: { isActive: true },
          orderBy: { createdAt: "asc" },
        }),
        prisma.goEditMediaAsset.findMany({
          orderBy: { createdAt: "desc" },
        }),
      ]);

    const templates = templateRecords.map((t) => {
      let canvasJson: Record<string, unknown> = {};
      try {
        canvasJson = JSON.parse(t.canvasJson);
      } catch {
        canvasJson = {};
      }
      return {
        id: t.slug,
        dbId: t.id,
        name: t.name,
        group: t.group,
        category: t.category,
        width: t.width,
        height: t.height,
        orientation: t.orientation,
        dimensionLabel: t.dimensionLabel,
        popular: t.popular,
        featured: t.featured,
        accentColor: t.accentColor,
        bgColor: t.bgColor,
        tags: t.tags
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        canvasJson,
      };
    });

    const vectors = elementItems
      .filter((e) => e.itemType === "VECTOR")
      .map((e) => JSON.parse(e.payloadJson));
    const verses = elementItems
      .filter((e) => e.itemType === "VERSE")
      .map((e) => JSON.parse(e.payloadJson));
    const backgrounds = elementItems
      .filter((e) => e.itemType === "BACKGROUND")
      .map((e) => JSON.parse(e.payloadJson));

    return NextResponse.json({
      settings,
      categories,
      templates,
      vectors,
      verses,
      backgrounds,
      media: mediaAssets,
    });
  } catch (err) {
    console.error("[goedit/cms GET]", err);
    return NextResponse.json(
      { error: "Failed to load CMS data" },
      { status: 500 }
    );
  }
}
