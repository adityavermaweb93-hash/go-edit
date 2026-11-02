import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { ServiceSchema } from "@/lib/validation";

export async function GET() {
  const services = await prisma.service.findMany({
    orderBy: { displayOrder: "asc" },
  });
  return NextResponse.json({ services });
}

export async function POST(req: NextRequest) {
  const auth = await requireAuth(req);
  if ("error" in auth) return auth.error;

  const body = await req.json();
  const parsed = ServiceSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message }, { status: 400 });
  }

  const { title, slug, shortDesc, fullDesc, features, imageUrl, displayOrder, isPublished } =
    parsed.data;

  // Check unique slug
  const existing = await prisma.service.findUnique({ where: { slug } });
  if (existing) {
    return NextResponse.json({ error: "A service with this slug already exists" }, { status: 400 });
  }

  const service = await prisma.service.create({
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

  return NextResponse.json({ success: true, service }, { status: 201 });
}
