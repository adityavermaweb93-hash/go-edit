import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import prisma from "@/lib/prisma";
import { getAdminSessionUser } from "@/lib/goedit/auth";

export async function GET() {
  const admin = await getAdminSessionUser();
  if (!admin) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const elements = await prisma.goEditElementItem.findMany({
    orderBy: [{ itemType: "asc" }, { createdAt: "desc" }],
  });
  return NextResponse.json({ elements });
}

const createSchema = z.object({
  name: z.string().trim().min(1),
  itemType: z.enum(["VECTOR", "VERSE", "BACKGROUND"]),
  group: z.string().trim().min(1),
  payloadJson: z.string().min(2),
});

export async function POST(req: NextRequest) {
  const admin = await getAdminSessionUser();
  if (!admin) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const body = await req.json();
  const parsed = createSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid element" }, { status: 400 });
  }

  const element = await prisma.goEditElementItem.create({
    data: {
      name: parsed.data.name,
      itemType: parsed.data.itemType,
      group: parsed.data.group,
      payloadJson: parsed.data.payloadJson,
      isActive: true,
    },
  });
  return NextResponse.json({ element }, { status: 201 });
}

export async function PATCH(req: NextRequest) {
  const admin = await getAdminSessionUser();
  if (!admin) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const { id, isActive, name } = await req.json();
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  const element = await prisma.goEditElementItem.update({
    where: { id },
    data: {
      ...(typeof isActive === "boolean" ? { isActive } : {}),
      ...(typeof name === "string" ? { name } : {}),
    },
  });
  return NextResponse.json({ element });
}

export async function DELETE(req: NextRequest) {
  const admin = await getAdminSessionUser();
  if (!admin) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const id = new URL(req.url).searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  await prisma.goEditElementItem.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
