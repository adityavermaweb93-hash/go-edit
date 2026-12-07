import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import prisma from "@/lib/prisma";
import { getAdminSessionUser } from "@/lib/goedit/auth";

export async function GET() {
  const admin = await getAdminSessionUser();
  if (!admin) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const media = await prisma.goEditMediaAsset.findMany({
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json({ media });
}

const schema = z.object({
  name: z.string().trim().min(1),
  category: z.string().trim().default("General"),
  mimeType: z.string().trim().default("image/png"),
  dataUrl: z.string().min(10),
});

export async function POST(req: NextRequest) {
  const admin = await getAdminSessionUser();
  if (!admin) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid media payload" }, { status: 400 });
  }

  const asset = await prisma.goEditMediaAsset.create({
    data: parsed.data,
  });
  return NextResponse.json({ asset }, { status: 201 });
}

export async function DELETE(req: NextRequest) {
  const admin = await getAdminSessionUser();
  if (!admin) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const id = new URL(req.url).searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  await prisma.goEditMediaAsset.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
