import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getSessionUser } from "@/lib/goedit/auth";

export async function GET() {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ templateIds: [] });
  }

  const favs = await prisma.goEditFavourite.findMany({
    where: { userId: user.id },
    select: { templateId: true },
  });

  return NextResponse.json({
    templateIds: favs.map((f) => f.templateId),
  });
}

export async function POST(req: NextRequest) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { templateId } = await req.json();
  if (!templateId || typeof templateId !== "string") {
    return NextResponse.json({ error: "Missing templateId" }, { status: 400 });
  }

  const existing = await prisma.goEditFavourite.findUnique({
    where: {
      userId_templateId: { userId: user.id, templateId },
    },
  });

  if (existing) {
    await prisma.goEditFavourite.delete({ where: { id: existing.id } });
    return NextResponse.json({ favourited: false });
  }

  await prisma.goEditFavourite.create({
    data: { userId: user.id, templateId },
  });
  return NextResponse.json({ favourited: true });
}
