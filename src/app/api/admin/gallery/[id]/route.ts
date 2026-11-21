import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { saveGalleryItem, deleteGalleryItem } from "@/lib/contentStore";

export const revalidate = 0;

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireAuth(req);
  if ("error" in auth) return auth.error;

  const { id } = await params;
  const body = await req.json();

  const updated = await saveGalleryItem({ ...body, id });

  return NextResponse.json({ success: true, item: updated });
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireAuth(req);
  if ("error" in auth) return auth.error;

  const { id } = await params;
  await deleteGalleryItem(id);

  return NextResponse.json({ success: true, message: "Gallery item deleted successfully" });
}
