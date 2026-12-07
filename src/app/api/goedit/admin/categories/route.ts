import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import prisma from "@/lib/prisma";
import { getAdminSessionUser } from "@/lib/goedit/auth";

export async function GET() {
  const admin = await getAdminSessionUser();
  if (!admin) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const categories = await prisma.goEditCategory.findMany({
    orderBy: [{ group: "asc" }, { sortOrder: "asc" }],
  });
  return NextResponse.json({ categories });
}

const schema = z.object({
  name: z.string().trim().min(2),
  group: z.string().trim().min(2),
  sortOrder: z.number().int().optional(),
});

export async function POST(req: NextRequest) {
  const admin = await getAdminSessionUser();
  if (!admin) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid category" }, { status: 400 });
  }

  const category = await prisma.goEditCategory.create({
    data: {
      name: parsed.data.name,
      group: parsed.data.group,
      sortOrder: parsed.data.sortOrder ?? 99,
    },
  });
  return NextResponse.json({ category }, { status: 201 });
}

export async function DELETE(req: NextRequest) {
  const admin = await getAdminSessionUser();
  if (!admin) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const id = new URL(req.url).searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  await prisma.goEditCategory.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
