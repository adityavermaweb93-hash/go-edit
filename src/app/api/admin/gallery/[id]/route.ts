import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { GalleryItemSchema } from "@/lib/validation";

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireAuth(req);
  if ("error" in auth) return auth.error;

  const { id } = await params;
  const body = await req.json();

  const parsed = GalleryItemSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message }, { status: 400 });
  }

  const { title, category, caption, imageUrl, thumbUrl, sourcePostUrl, displayOrder, isFeatured, isPublished } =
    parsed.data;

  const updated = await prisma.galleryItem.update({
    where: { id },
    data: {
      title,
      category,
      caption,
      imageUrl,
      thumbUrl: thumbUrl || null,
      sourcePostUrl: sourcePostUrl || null,
      displayOrder,
      isFeatured,
      isPublished,
    },
  });

  return NextResponse.json({ success: true, item: updated });
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireAuth(req);
  if ("error" in auth) return auth.error;

  const { id } = await params;
  await prisma.galleryItem.delete({ where: { id } });

  return NextResponse.json({ success: true, message: "Gallery item deleted" });
}
