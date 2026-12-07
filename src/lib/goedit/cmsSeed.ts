import prisma from "@/lib/prisma";
import {
  GOEDIT_TEMPLATES,
  TEMPLATE_CATEGORY_GROUPS,
} from "./templates";
import {
  BACKGROUND_PRESETS,
  BIBLE_VERSE_PRESETS,
  BUILTIN_PHOTOS,
  VECTOR_ELEMENTS,
} from "./elements";

let seededPromise: Promise<void> | null = null;

/**
 * Ensures the Go-edit CMS tables have initial starter data on first run.
 * Idempotent and safe to call from any CMS/Admin route.
 */
export async function ensureCmsSeeded() {
  if (!seededPromise) {
    seededPromise = runSeed().catch((err) => {
      seededPromise = null;
      console.error("[goedit/cmsSeed]", err);
    });
  }
  return seededPromise;
}

async function runSeed() {
  // 1. Settings
  await prisma.goEditSiteSettings.upsert({
    where: { id: "default" },
    update: {},
    create: {
      id: "default",
      appName: "Go-edit",
      tagline: "Create. Customize. Share.",
      heroBadge: "Church Graphic Design Studio",
      heroTitle:
        "Design inspiring church programmes, posters & flyers in minutes.",
      heroSubtitle:
        "Start with a curated template or a blank canvas. Customize typography, scripture, colours, and church photos—then export print-ready PDFs or high-res images.",
      accentColor: "#84CC16",
      accentBright: "#A3E635",
      allowGuestMode: true,
      allowSignup: true,
    },
  });

  // 2. Categories
  const catCount = await prisma.goEditCategory.count();
  if (catCount === 0) {
    let order = 0;
    const rows: { name: string; group: string; sortOrder: number }[] = [];
    for (const grp of TEMPLATE_CATEGORY_GROUPS) {
      for (const cat of grp.categories) {
        rows.push({ name: cat, group: grp.group, sortOrder: order++ });
      }
    }
    await prisma.goEditCategory.createMany({
      data: rows,
      skipDuplicates: true,
    });
  }

  // 3. Templates (upsert missing starter templates by slug)
  const existingTemplates = await prisma.goEditTemplateRecord.findMany({
    select: { slug: true },
  });
  const existingSlugs = new Set(existingTemplates.map((t) => t.slug));
  const missingTemplates = GOEDIT_TEMPLATES.filter(
    (t) => !existingSlugs.has(t.id)
  );
  if (missingTemplates.length > 0) {
    await prisma.goEditTemplateRecord.createMany({
      data: missingTemplates.map((t) => ({
        slug: t.id,
        name: t.name,
        group: t.group,
        category: t.category,
        width: t.width,
        height: t.height,
        orientation: t.orientation,
        dimensionLabel: t.dimensionLabel,
        accentColor: t.accentColor,
        bgColor: t.bgColor,
        tags: t.tags.join(", "),
        canvasJson: JSON.stringify(t.canvasJson),
        popular: Boolean(t.popular),
        featured: Boolean(t.featured),
        status: "PUBLISHED",
      })),
      skipDuplicates: true,
    });
  }

  // 4. Elements (Vectors, Verses, Backgrounds)
  const existingVectors = await prisma.goEditElementItem.findMany({
    where: { itemType: "VECTOR" },
    select: { name: true },
  });
  const existingVectorNames = new Set(existingVectors.map((v) => v.name));
  const missingVectors = VECTOR_ELEMENTS.filter(
    (el) => !existingVectorNames.has(el.name)
  ).map((el) => ({
    name: el.name,
    itemType: "VECTOR",
    group: el.group,
    payloadJson: JSON.stringify(el),
    isActive: true,
  }));
  if (missingVectors.length > 0) {
    await prisma.goEditElementItem.createMany({ data: missingVectors });
  }

  const elemCount = await prisma.goEditElementItem.count({
    where: { itemType: { in: ["VERSE", "BACKGROUND"] } },
  });
  if (elemCount === 0) {
    const verseRows = BIBLE_VERSE_PRESETS.map((v) => ({
      name: v.reference,
      itemType: "VERSE",
      group: "Scripture",
      payloadJson: JSON.stringify(v),
      isActive: true,
    }));
    const bgRows = BACKGROUND_PRESETS.map((b) => ({
      name: b.name,
      itemType: "BACKGROUND",
      group: b.group,
      payloadJson: JSON.stringify(b),
      isActive: true,
    }));
    await prisma.goEditElementItem.createMany({
      data: [...verseRows, ...bgRows],
    });
  }

  // 5. Media Library
  const mediaCount = await prisma.goEditMediaAsset.count();
  if (mediaCount === 0) {
    await prisma.goEditMediaAsset.createMany({
      data: BUILTIN_PHOTOS.map((p) => ({
        name: p.name,
        category: "Sanctuary & Backgrounds",
        mimeType: "image/svg+xml",
        dataUrl: p.url,
      })),
    });
  }
}
