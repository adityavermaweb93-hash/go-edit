import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { getEquipmentList, createEquipment, logActivity } from "@/lib/contentStore";

export const revalidate = 0;

export async function GET(req: NextRequest) {
  const auth = await requireAuth(req);
  if ("error" in auth) return auth.error;

  const url = new URL(req.url);
  const categoryId = url.searchParams.get("categoryId") || undefined;
  const status = url.searchParams.get("status") || undefined;

  const equipment = await getEquipmentList({ categoryId, status });
  return NextResponse.json({ equipment });
}

export async function POST(req: NextRequest) {
  const auth = await requireAuth(req);
  if ("error" in auth) return auth.error;

  try {
    const body = await req.json();
    if (!body.name || !body.brand || !body.categoryId) {
      return NextResponse.json({ error: "Name, brand, and category are required" }, { status: 400 });
    }

    const slug =
      body.slug ||
      body.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");

    const created = await createEquipment({
      name: body.name,
      slug,
      brand: body.brand,
      model: body.model || null,
      categoryId: body.categoryId,
      description: body.description || "",
      specifications: body.specifications ? JSON.stringify(body.specifications) : "[]",
      mainImage: body.mainImage || "/media/gallery/yamaha-tf3-live-mixing.jpg",
      totalQuantity: Number(body.totalQuantity) || 1,
      availableQuantity: Number(body.availableQuantity ?? body.totalQuantity) || 1,
      rentalPrice: body.rentalPrice ? Number(body.rentalPrice) : undefined,
      showPrice: Boolean(body.showPrice),
      status: body.status || "AVAILABLE",
      isFeatured: Boolean(body.isFeatured),
      displayOrder: Number(body.displayOrder) || 0,
    });

    await logActivity({
      adminId: auth.user.userId,
      action: "CREATE_EQUIPMENT",
      entity: "Equipment",
      entityId: created.id,
      description: `Added equipment ${created.name} (${created.brand})`,
    });

    return NextResponse.json({ success: true, equipment: created }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Failed to create equipment" }, { status: 500 });
  }
}
