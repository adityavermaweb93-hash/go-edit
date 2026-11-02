import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { VideoSchema } from "@/lib/validation";

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireAuth(req);
  if ("error" in auth) return auth.error;

  const { id } = await params;
  const body = await req.json();

  const parsed = VideoSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message }, { status: 400 });
  }

  const { title, platform, embedUrl, postUrl, thumbnailUrl, description, duration, displayOrder, isPublished } =
    parsed.data;

  const updated = await prisma.video.update({
    where: { id },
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

  return NextResponse.json({ success: true, video: updated });
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireAuth(req);
  if ("error" in auth) return auth.error;

  const { id } = await params;
  await prisma.video.delete({ where: { id } });

  return NextResponse.json({ success: true, message: "Video deleted" });
}
