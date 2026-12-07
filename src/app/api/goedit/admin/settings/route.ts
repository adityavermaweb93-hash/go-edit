import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import prisma from "@/lib/prisma";
import { getAdminSessionUser } from "@/lib/goedit/auth";
import { ensureCmsSeeded } from "@/lib/goedit/cmsSeed";

export async function GET() {
  const admin = await getAdminSessionUser();
  if (!admin) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  await ensureCmsSeeded();
  const settings = await prisma.goEditSiteSettings.findUnique({
    where: { id: "default" },
  });
  return NextResponse.json({ settings });
}

const patchSchema = z.object({
  appName: z.string().trim().min(1).optional(),
  tagline: z.string().trim().min(1).optional(),
  heroBadge: z.string().trim().optional(),
  heroTitle: z.string().trim().min(1).optional(),
  heroSubtitle: z.string().trim().optional(),
  accentColor: z.string().trim().optional(),
  accentBright: z.string().trim().optional(),
  announcementBar: z.string().nullable().optional(),
  allowGuestMode: z.boolean().optional(),
  allowSignup: z.boolean().optional(),
});

export async function PATCH(req: NextRequest) {
  const admin = await getAdminSessionUser();
  if (!admin || admin.role !== "ADMIN") {
    return NextResponse.json({ error: "Admin role required" }, { status: 403 });
  }

  const body = await req.json();
  const parsed = patchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid settings" },
      { status: 400 }
    );
  }

  const settings = await prisma.goEditSiteSettings.upsert({
    where: { id: "default" },
    update: parsed.data,
    create: {
      id: "default",
      ...parsed.data,
    },
  });

  return NextResponse.json({ settings });
}
