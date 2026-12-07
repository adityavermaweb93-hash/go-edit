import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import prisma from "@/lib/prisma";
import { getSessionUser } from "@/lib/goedit/auth";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const design = await prisma.goEditDesign.findFirst({
    where: { id, userId: user.id },
  });

  if (!design) {
    return NextResponse.json({ error: "Design not found" }, { status: 404 });
  }

  return NextResponse.json({ design });
}

const patchSchema = z.object({
  title: z.string().trim().min(1).max(160).optional(),
  category: z.string().trim().optional(),
  width: z.number().int().min(100).max(6000).optional(),
  height: z.number().int().min(100).max(6000).optional(),
  dimensionLabel: z.string().trim().optional(),
  canvasJson: z.string().min(2).optional(),
  thumbnail: z.string().nullable().optional(),
  status: z.enum(["DRAFT", "SAVED", "TRASH"]).optional(),
  isFavourite: z.boolean().optional(),
  folderId: z.string().nullable().optional(),
});

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const existing = await prisma.goEditDesign.findFirst({
    where: { id, userId: user.id },
  });
  if (!existing) {
    return NextResponse.json({ error: "Design not found" }, { status: 404 });
  }

  try {
    const body = await req.json();
    const parsed = patchSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid update payload" },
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

    const updateData: Record<string, unknown> = {
      ...parsed.data,
    };

    if (parsed.data.canvasJson || parsed.data.title || parsed.data.width) {
      updateData.lastEditedAt = new Date();
    }

    if (parsed.data.status === "TRASH") {
      updateData.trashedAt = new Date();
    } else if (parsed.data.status) {
      updateData.trashedAt = null;
    }

    const design = await prisma.goEditDesign.update({
      where: { id: existing.id },
      data: updateData,
    });

    return NextResponse.json({ design });
  } catch (err) {
    console.error("[goedit/designs/[id] PATCH]", err);
    return NextResponse.json(
      { error: "Failed to update design" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const existing = await prisma.goEditDesign.findFirst({
    where: { id, userId: user.id },
  });
  if (!existing) {
    return NextResponse.json({ error: "Design not found" }, { status: 404 });
  }

  const { searchParams } = new URL(req.url);
  const permanent = searchParams.get("permanent") === "true";

  if (permanent || existing.status === "TRASH") {
    await prisma.goEditDesign.delete({ where: { id: existing.id } });
    return NextResponse.json({ deleted: true, permanent: true });
  }

  const trashed = await prisma.goEditDesign.update({
    where: { id: existing.id },
    data: { status: "TRASH", trashedAt: new Date() },
  });
  return NextResponse.json({ deleted: true, permanent: false, design: trashed });
}
