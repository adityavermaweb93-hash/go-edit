import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { getGalleryItems, saveGalleryItem } from "@/lib/contentStore";

export const revalidate = 0;

export async function GET() {
  const items = await getGalleryItems();
  return NextResponse.json({ items });
}

export async function POST(req: NextRequest) {
  const auth = await requireAuth(req);
  if ("error" in auth) return auth.error;

  const body = await req.json();
  const item = await saveGalleryItem(body);

  return NextResponse.json({ success: true, item }, { status: 201 });
}
