import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import prisma from "@/lib/prisma";
import { getSessionUser } from "@/lib/goedit/auth";

export async function GET(req: NextRequest) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const assetType = searchParams.get("type");

  const where: Record<string, unknown> = { userId: user.id };
  if (
    assetType &&
    ["PHOTO", "LOGO", "BACKGROUND", "ELEMENT"].includes(assetType)
  ) {
    where.assetType = assetType;
  }

  const assets = await prisma.goEditAsset.findMany({
    where,
    orderBy: { createdAt: "desc" },
    take: 100,
  });

  return NextResponse.json({ assets });
}

const createAssetSchema = z.object({
  name: z.string().trim().min(1).max(160),
  assetType: z.enum(["PHOTO", "LOGO", "BACKGROUND", "ELEMENT"]),
  mimeType: z.string().trim().default("image/png"),
  dataUrl: z.string().min(10),
  width: z.number().int().optional(),
  height: z.number().int().optional(),
});

export async function POST(req: NextRequest) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const parsed = createAssetSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid asset" },
        { status: 400 }
      );
    }

    const asset = await prisma.goEditAsset.create({
      data: {
        name: parsed.data.name,
        assetType: parsed.data.assetType,
        mimeType: parsed.data.mimeType,
        dataUrl: parsed.data.dataUrl,
        width: parsed.data.width ?? null,
        height: parsed.data.height ?? null,
        userId: user.id,
      },
    });

    return NextResponse.json({ asset }, { status: 201 });
  } catch (err) {
    console.error("[goedit/assets POST]", err);
    return NextResponse.json(
      { error: "Failed to upload asset" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Missing asset id" }, { status: 400 });
  }

  const existing = await prisma.goEditAsset.findFirst({
    where: { id, userId: user.id },
  });
  if (!existing) {
    return NextResponse.json({ error: "Asset not found" }, { status: 404 });
  }

  await prisma.goEditAsset.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
