import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { updateEquipment, deleteEquipment, logActivity } from "@/lib/contentStore";

export const revalidate = 0;

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireAuth(req);
  if ("error" in auth) return auth.error;

  const { id } = await params;
  try {
    const body = await req.json();

    const updated = await updateEquipment(id, {
      ...(body.name && { name: body.name }),
      ...(body.brand && { brand: body.brand }),
      ...(body.model !== undefined && { model: body.model }),
      ...(body.categoryId && { categoryId: body.categoryId }),
      ...(body.description !== undefined && { description: body.description }),
      ...(body.specifications !== undefined && {
        specifications: typeof body.specifications === "string" ? body.specifications : JSON.stringify(body.specifications),
      }),
      ...(body.mainImage && { mainImage: body.mainImage }),
      ...(body.totalQuantity !== undefined && { totalQuantity: Number(body.totalQuantity) }),
      ...(body.availableQuantity !== undefined && { availableQuantity: Number(body.availableQuantity) }),
      ...(body.rentalPrice !== undefined && { rentalPrice: body.rentalPrice ? Number(body.rentalPrice) : null }),
      ...(body.showPrice !== undefined && { showPrice: Boolean(body.showPrice) }),
      ...(body.status && { status: body.status }),
      ...(body.isFeatured !== undefined && { isFeatured: Boolean(body.isFeatured) }),
      ...(body.displayOrder !== undefined && { displayOrder: Number(body.displayOrder) }),
    });

    await logActivity({
      adminId: auth.user.userId,
      action: "UPDATE_EQUIPMENT",
      entity: "Equipment",
      entityId: id,
      description: `Updated equipment ${updated?.name || id}`,
    });

    return NextResponse.json({ success: true, equipment: updated });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Failed to update equipment" }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireAuth(req);
  if ("error" in auth) return auth.error;

  const { id } = await params;
  try {
    await deleteEquipment(id);
    await logActivity({
      adminId: auth.user.userId,
      action: "DELETE_EQUIPMENT",
      entity: "Equipment",
      entityId: id,
      description: `Deleted equipment ID ${id}`,
    });
    return NextResponse.json({ success: true, message: "Equipment deleted" });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Failed to delete equipment" }, { status: 500 });
  }
}
