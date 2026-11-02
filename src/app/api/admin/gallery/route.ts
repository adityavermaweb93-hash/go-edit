import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { GalleryItemSchema } from "@/lib/validation";

export async function GET() {
  const items = await prisma.galleryItem.findMany({
    orderBy: { displayOrder: "asc" },
  });
  return NextResponse.json({ items });
}

export async function POST(req: NextRequest) {
  const auth = await requireAuth(req);
  if ("error" in auth) return auth.error;

  const body = await req.json();
  const parsed = GalleryItemSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message }, { status: 400 });
  }

  const { title, category, caption, imageUrl, thumbUrl, sourcePostUrl, displayOrder, isFeatured, isPublished } =
    parsed.data;

  const item = await prisma.galleryItem.create({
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

  return NextResponse.json({ success: true, item }, { status: 201 });
}
