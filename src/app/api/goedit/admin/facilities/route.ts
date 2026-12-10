import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSessionUser } from "@/lib/goedit/auth";
import { readFacilitiesData, writeFacilitiesData } from "@/lib/facilities";

export const dynamic = "force-dynamic";

const highlightSchema = z.object({
  id: z.string().min(1),
  title: z.string().trim().min(1, "Highlight title is required"),
  description: z.string().trim().default(""),
  imageUrl: z.string().trim().min(1, "Highlight image URL is required"),
  sortOrder: z.number().int().min(0),
});

const itemSchema = z.object({
  id: z.string().min(1),
  title: z.string().trim().min(1, "Facility title is required"),
  description: z.string().trim().default(""),
  imageUrl: z.string().trim().min(1, "Facility image URL is required"),
  fullImageUrl: z.string().trim().optional(),
  sortOrder: z.number().int().min(0),
});

const putSchema = z.object({
  heroTitle: z.string().trim().min(1, "Hero title is required"),
  introHeading: z.string().trim().min(1, "Intro heading is required"),
  introDescription: z.string().trim().min(1, "Intro description is required"),
  highlights: z.array(highlightSchema),
  items: z.array(itemSchema),
});

export async function GET() {
  const admin = await getAdminSessionUser();
  if (!admin) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const data = await readFacilitiesData();
  return NextResponse.json({ data });
}

export async function PUT(req: NextRequest) {
  const admin = await getAdminSessionUser();
  if (!admin || admin.role !== "ADMIN") {
    return NextResponse.json({ error: "Admin role required" }, { status: 403 });
  }

  try {
    const body = await req.json();
    const parsed = putSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid facilities data" },
        { status: 400 }
      );
    }

    const saved = await writeFacilitiesData({
      ...parsed.data,
      updatedAt: new Date().toISOString(),
    });
    return NextResponse.json({ data: saved });
  } catch (err) {
    console.error("[goedit/admin/facilities PUT]", err);
    return NextResponse.json(
      { error: "Failed to save facilities data" },
      { status: 500 }
    );
  }
}
