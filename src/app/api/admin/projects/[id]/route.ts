import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { ProjectSchema } from "@/lib/validation";

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireAuth(req);
  if ("error" in auth) return auth.error;

  const { id } = await params;
  const body = await req.json();

  const parsed = ProjectSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message }, { status: 400 });
  }

  const {
    title,
    slug,
    category,
    clientOrChurch,
    location,
    eventDate,
    description,
    highlights,
    coverImage,
    galleryImages,
    displayOrder,
    isPublished,
  } = parsed.data;

  const existing = await prisma.project.findFirst({
    where: { slug, NOT: { id } },
  });
  if (existing) {
    return NextResponse.json({ error: "Another project already uses this slug" }, { status: 400 });
  }

  const updated = await prisma.project.update({
    where: { id },
    data: {
      title,
      slug,
      category,
      clientOrChurch: clientOrChurch || null,
      location,
      eventDate: eventDate || null,
      description,
      highlights: JSON.stringify(highlights),
      coverImage,
      galleryImages: JSON.stringify(galleryImages),
      displayOrder,
      isPublished,
    },
  });

  return NextResponse.json({ success: true, project: updated });
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireAuth(req);
  if ("error" in auth) return auth.error;

  const { id } = await params;
  await prisma.project.delete({ where: { id } });

  return NextResponse.json({ success: true, message: "Project deleted" });
}
