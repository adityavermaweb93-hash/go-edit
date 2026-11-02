import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { VideoSchema } from "@/lib/validation";

export async function GET() {
  const videos = await prisma.video.findMany({
    orderBy: { displayOrder: "asc" },
  });
  return NextResponse.json({ videos });
}

export async function POST(req: NextRequest) {
  const auth = await requireAuth(req);
  if ("error" in auth) return auth.error;

  const body = await req.json();
  const parsed = VideoSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message }, { status: 400 });
  }

  const { title, platform, embedUrl, postUrl, thumbnailUrl, description, duration, displayOrder, isPublished } =
    parsed.data;

  const video = await prisma.video.create({
    data: {
      title,
      platform,
      embedUrl,
      postUrl,
      thumbnailUrl,
      description,
      duration: duration || null,
      displayOrder,
      isPublished,
    },
  });

  return NextResponse.json({ success: true, video }, { status: 201 });
}
