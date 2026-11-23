import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { updateQuotationStatus, deleteQuotation, logActivity } from "@/lib/contentStore";

export const revalidate = 0;

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireAuth(req);
  if ("error" in auth) return auth.error;

  const { id } = await params;
  const body = await req.json();

  const ok = await updateQuotationStatus(id, body.status, body.notes);
  if (!ok) {
    return NextResponse.json({ error: "Failed to update quotation" }, { status: 400 });
  }

  await logActivity({
    adminId: auth.user.userId,
    action: "UPDATE_QUOTATION_STATUS",
    entity: "Quotation",
    entityId: id,
    description: `Updated quotation ID ${id} status to ${body.status}`,
  });

  return NextResponse.json({ success: true });
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireAuth(req);
  if ("error" in auth) return auth.error;

  const { id } = await params;
  const ok = await deleteQuotation(id);

  if (!ok) {
    return NextResponse.json({ error: "Failed to delete quotation" }, { status: 400 });
  }

  await logActivity({
    adminId: auth.user.userId,
    action: "DELETE_QUOTATION",
    entity: "Quotation",
    entityId: id,
    description: `Deleted quotation ID ${id}`,
  });

  return NextResponse.json({ success: true });
}