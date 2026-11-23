import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { updateInvoicePayment, deleteInvoice, logActivity } from "@/lib/contentStore";

export const revalidate = 0;

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireAuth(req);
  if ("error" in auth) return auth.error;

  const { id } = await params;
  const body = await req.json();

  const ok = await updateInvoicePayment(
    id,
    Number(body.amountPaid) || 0,
    body.paymentMethod,
    body.notes
  );

  if (!ok) {
    return NextResponse.json({ error: "Failed to update invoice payment" }, { status: 400 });
  }

  await logActivity({
    adminId: auth.user.userId,
    action: "RECORD_PAYMENT",
    entity: "Invoice",
    entityId: id,
    description: `Recorded payment of ₹${Number(body.amountPaid || 0).toLocaleString("en-IN")} on Invoice ID ${id}`,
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
  const ok = await deleteInvoice(id);

  if (!ok) {
    return NextResponse.json({ error: "Failed to delete invoice" }, { status: 400 });
  }

  await logActivity({
    adminId: auth.user.userId,
    action: "DELETE_INVOICE",
    entity: "Invoice",
    entityId: id,
    description: `Deleted invoice record ID ${id}`,
  });

  return NextResponse.json({ success: true });
}