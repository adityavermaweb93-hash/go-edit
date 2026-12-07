import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getAdminSessionUser } from "@/lib/goedit/auth";

export async function GET() {
  const admin = await getAdminSessionUser();
  if (!admin) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const designs = await prisma.goEditDesign.findMany({
    orderBy: { lastEditedAt: "desc" },
    take: 100,
    include: {
      user: { select: { id: true, name: true, email: true, churchName: true } },
    },
  });
  return NextResponse.json({ designs });
}

export async function DELETE(req: NextRequest) {
  const admin = await getAdminSessionUser();
  if (!admin) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const id = new URL(req.url).searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  await prisma.goEditDesign.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
