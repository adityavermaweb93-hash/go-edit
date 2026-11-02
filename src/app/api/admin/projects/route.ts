import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { ProjectSchema } from "@/lib/validation";

export async function GET() {
  const projects = await prisma.project.findMany({
    orderBy: { displayOrder: "asc" },
  });
  return NextResponse.json({ projects });
}

export async function POST(req: NextRequest) {
  const auth = await requireAuth(req);
  if ("error" in auth) return auth.error;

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

  const existing = await prisma.project.findUnique({ where: { slug } });
  if (existing) {
    return NextResponse.json({ error: "A project with this slug already exists" }, { status: 400 });
  }

  const project = await prisma.project.create({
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

  return NextResponse.json({ success: true, project }, { status: 201 });
}
