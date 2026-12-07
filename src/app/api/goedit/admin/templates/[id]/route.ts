import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import prisma from "@/lib/prisma";
import { getAdminSessionUser } from "@/lib/goedit/auth";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const admin = await getAdminSessionUser();
  if (!admin) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const { id } = await context.params;
  const template = await prisma.goEditTemplateRecord.findFirst({
    where: { OR: [{ id }, { slug: id }] },
  });
  if (!template) {
    return NextResponse.json({ error: "Template not found" }, { status: 404 });
  }
  return NextResponse.json({ template });
}

const patchSchema = z.object({
  name: z.string().trim().min(1).optional(),
  group: z.string().trim().optional(),
  category: z.string().trim().optional(),
  width: z.number().int().min(100).max(6000).optional(),
  height: z.number().int().min(100).max(6000).optional(),
  orientation: z.string().trim().optional(),
  dimensionLabel: z.string().trim().optional(),
  accentColor: z.string().trim().optional(),
  bgColor: z.string().trim().optional(),
  tags: z.string().optional(),
  canvasJson: z.string().optional(),
  popular: z.boolean().optional(),
  featured: z.boolean().optional(),
  status: z.enum(["PUBLISHED", "DRAFT"]).optional(),
});

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const admin = await getAdminSessionUser();
  if (!admin) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const { id } = await context.params;
  const existing = await prisma.goEditTemplateRecord.findFirst({
    where: { OR: [{ id }, { slug: id }] },
  });
  if (!existing) {
    return NextResponse.json({ error: "Template not found" }, { status: 404 });
  }

  const body = await req.json();
  const parsed = patchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid update" },
      { status: 400 }
    );
  }

  const template = await prisma.goEditTemplateRecord.update({
    where: { id: existing.id },
    data: parsed.data,
  });

  return NextResponse.json({ template });
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const admin = await getAdminSessionUser();
  if (!admin) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const { id } = await context.params;
  await prisma.goEditTemplateRecord.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
