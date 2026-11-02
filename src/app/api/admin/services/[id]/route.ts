import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { ServiceSchema } from "@/lib/validation";

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireAuth(req);
  if ("error" in auth) return auth.error;

  const { id } = await params;
  const body = await req.json();

  const parsed = ServiceSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message }, { status: 400 });
  }

  const { title, slug, shortDesc, fullDesc, features, imageUrl, displayOrder, isPublished } =
    parsed.data;

  // Check unique slug if changed
  const existing = await prisma.service.findFirst({
    where: { slug, NOT: { id } },
  });
  if (existing) {
    return NextResponse.json({ error: "Another service already uses this slug" }, { status: 400 });
  }

  const updated = await prisma.service.update({
    where: { id },
    data: {
      title,
      slug,
      shortDesc,
      fullDesc,
      features: JSON.stringify(features),
      imageUrl,
      displayOrder,
      isPublished,
    },
  });

  return NextResponse.json({ success: true, service: updated });
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireAuth(req);
  if ("error" in auth) return auth.error;

  const { id } = await params;
  await prisma.service.delete({ where: { id } });

  return NextResponse.json({ success: true, message: "Service deleted successfully" });
}
