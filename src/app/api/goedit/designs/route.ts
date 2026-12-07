import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import prisma from "@/lib/prisma";
import { getSessionUser } from "@/lib/goedit/auth";

export async function GET(req: NextRequest) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const status = searchParams.get("status");
  const folderId = searchParams.get("folderId");
  const favourite = searchParams.get("favourite");
  const recent = searchParams.get("recent");
  const q = searchParams.get("q")?.trim();

  const where: Record<string, unknown> = {
    userId: user.id,
  };

  if (status && ["DRAFT", "SAVED", "TRASH"].includes(status)) {
    where.status = status;
  } else if (!favourite && !recent) {
    where.status = { not: "TRASH" };
  }

  if (folderId) {
    where.folderId = folderId;
  }
  if (favourite === "true") {
    where.isFavourite = true;
    where.status = { not: "TRASH" };
  }
  if (recent === "true") {
    where.status = { not: "TRASH" };
  }
  if (q) {
    where.OR = [
      { title: { contains: q, mode: "insensitive" } },
      { category: { contains: q, mode: "insensitive" } },
    ];
  }

  const designs = await prisma.goEditDesign.findMany({
    where,
    orderBy: { lastEditedAt: "desc" },
    take: recent === "true" ? 20 : 100,
  });

  return NextResponse.json({ designs });
}

const createSchema = z.object({
  title: z.string().trim().min(1).max(160),
  category: z.string().trim().optional(),
  templateId: z.string().nullable().optional(),
  width: z.number().int().min(100).max(6000),
  height: z.number().int().min(100).max(6000),
  dimensionLabel: z.string().trim().optional(),
  canvasJson: z.string().min(2),
  thumbnail: z.string().nullable().optional(),
  status: z.enum(["DRAFT", "SAVED", "TRASH"]).optional(),
  folderId: z.string().nullable().optional(),
});

export async function POST(req: NextRequest) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const parsed = createSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid design data" },
        { status: 400 }
      );
    }

    if (parsed.data.folderId) {
      const folder = await prisma.goEditFolder.findFirst({
        where: { id: parsed.data.folderId, userId: user.id },
      });
      if (!folder) {
        return NextResponse.json({ error: "Folder not found" }, { status: 404 });
      }
    }

    const design = await prisma.goEditDesign.create({
      data: {
        title: parsed.data.title,
        category: parsed.data.category || "Custom",
        templateId: parsed.data.templateId || null,
        width: parsed.data.width,
        height: parsed.data.height,
        dimensionLabel:
          parsed.data.dimensionLabel ||
          `${parsed.data.width} × ${parsed.data.height}`,
        canvasJson: parsed.data.canvasJson,
        thumbnail: parsed.data.thumbnail || null,
        status: parsed.data.status || "DRAFT",
        folderId: parsed.data.folderId || null,
        userId: user.id,
        lastEditedAt: new Date(),
      },
    });

    return NextResponse.json({ design }, { status: 201 });
  } catch (err) {
    console.error("[goedit/designs POST]", err);
    return NextResponse.json(
      { error: "Failed to save design" },
      { status: 500 }
    );
  }
}
