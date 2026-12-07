import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import prisma from "@/lib/prisma";
import { getAdminSessionUser } from "@/lib/goedit/auth";
import { ensureCmsSeeded } from "@/lib/goedit/cmsSeed";

export async function GET() {
  const admin = await getAdminSessionUser();
  if (!admin) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  await ensureCmsSeeded();

  const templates = await prisma.goEditTemplateRecord.findMany({
    orderBy: [{ updatedAt: "desc" }],
  });

  return NextResponse.json({ templates });
}

const createTemplateSchema = z.object({
  name: z.string().trim().min(1),
  slug: z.string().trim().optional(),
  group: z.string().trim().default("Church Programmes"),
  category: z.string().trim().default("Sunday Worship Service"),
  width: z.number().int().min(100).max(6000).default(794),
  height: z.number().int().min(100).max(6000).default(1123),
  orientation: z.string().trim().default("Portrait"),
  dimensionLabel: z.string().trim().optional(),
  accentColor: z.string().trim().default("#D4A843"),
  bgColor: z.string().trim().default("#FFFFFF"),
  tags: z.string().optional(),
  canvasJson: z.string().optional(),
  popular: z.boolean().optional(),
  featured: z.boolean().optional(),
  status: z.enum(["PUBLISHED", "DRAFT"]).default("PUBLISHED"),
});

export async function POST(req: NextRequest) {
  const admin = await getAdminSessionUser();
  if (!admin) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    const body = await req.json();
    const parsed = createTemplateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid template data" },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const baseSlug =
      d.slug ||
      `tpl-${d.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "")}-${Date.now().toString(36)}`;

    const defaultJson = JSON.stringify({
      version: "7.0.0",
      background: d.bgColor,
      objects: [
        {
          type: "Textbox",
          text: d.name.toUpperCase(),
          left: Math.round(d.width * 0.1),
          top: Math.round(d.height * 0.25),
          width: Math.round(d.width * 0.8),
          fontSize: 48,
          fontFamily: "Playfair Display, Georgia, serif",
          fontWeight: "700",
          fill: d.bgColor === "#0B0E11" || d.bgColor === "#14181F" ? "#FFFFFF" : "#14181F",
          textAlign: "center",
          originX: "left",
          originY: "top",
        },
      ],
    });

    const template = await prisma.goEditTemplateRecord.create({
      data: {
        slug: baseSlug,
        name: d.name,
        group: d.group,
        category: d.category,
        width: d.width,
        height: d.height,
        orientation: d.orientation,
        dimensionLabel: d.dimensionLabel || `${d.width} × ${d.height}`,
        accentColor: d.accentColor,
        bgColor: d.bgColor,
        tags: d.tags || "",
        canvasJson: d.canvasJson || defaultJson,
        popular: Boolean(d.popular),
        featured: Boolean(d.featured),
        status: d.status,
      },
    });

    return NextResponse.json({ template }, { status: 201 });
  } catch (err) {
    console.error("[goedit/admin/templates POST]", err);
    return NextResponse.json(
      { error: "Failed to create template" },
      { status: 500 }
    );
  }
}
