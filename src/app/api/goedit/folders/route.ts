import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import prisma from "@/lib/prisma";
import { getSessionUser } from "@/lib/goedit/auth";

export async function GET() {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const folders = await prisma.goEditFolder.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "asc" },
    include: {
      _count: {
        select: { designs: { where: { status: { not: "TRASH" } } } },
      },
    },
  });

  return NextResponse.json({ folders });
}

const createSchema = z.object({
  name: z.string().trim().min(1).max(80),
  color: z.string().trim().optional(),
});

export async function POST(req: NextRequest) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const parsed = createSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Folder name is required" },
      { status: 400 }
    );
  }

  const folder = await prisma.goEditFolder.create({
    data: {
      name: parsed.data.name,
      color: parsed.data.color || "#84CC16",
      userId: user.id,
    },
    include: { _count: { select: { designs: true } } },
  });

  return NextResponse.json({ folder }, { status: 201 });
}

export async function DELETE(req: NextRequest) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Missing folder id" }, { status: 400 });
  }

  const existing = await prisma.goEditFolder.findFirst({
    where: { id, userId: user.id },
  });
  if (!existing) {
    return NextResponse.json({ error: "Folder not found" }, { status: 404 });
  }

  await prisma.goEditFolder.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
