import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getAdminSessionUser } from "@/lib/goedit/auth";
import { ensureCmsSeeded } from "@/lib/goedit/cmsSeed";

export async function GET() {
  const admin = await getAdminSessionUser();
  if (!admin) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  await ensureCmsSeeded();

  const [
    totalTemplates,
    publishedTemplates,
    draftTemplates,
    totalDesigns,
    totalUsers,
    totalCategories,
    totalElements,
    totalMedia,
    recentDesigns,
    recentUsers,
  ] = await Promise.all([
    prisma.goEditTemplateRecord.count(),
    prisma.goEditTemplateRecord.count({ where: { status: "PUBLISHED" } }),
    prisma.goEditTemplateRecord.count({ where: { status: "DRAFT" } }),
    prisma.goEditDesign.count({ where: { status: { not: "TRASH" } } }),
    prisma.goEditUser.count(),
    prisma.goEditCategory.count(),
    prisma.goEditElementItem.count(),
    prisma.goEditMediaAsset.count(),
    prisma.goEditDesign.findMany({
      where: { status: { not: "TRASH" } },
      orderBy: { lastEditedAt: "desc" },
      take: 6,
      include: { user: { select: { name: true, email: true } } },
    }),
    prisma.goEditUser.findMany({
      orderBy: { createdAt: "desc" },
      take: 5,
      select: { id: true, name: true, email: true, role: true, createdAt: true },
    }),
  ]);

  return NextResponse.json({
    stats: {
      totalTemplates,
      publishedTemplates,
      draftTemplates,
      totalDesigns,
      totalUsers,
      totalCategories,
      totalElements,
      totalMedia,
    },
    recentDesigns,
    recentUsers,
  });
}
