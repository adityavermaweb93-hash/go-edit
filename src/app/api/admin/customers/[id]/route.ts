import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { getCustomerById, updateCustomer, deleteCustomer, logActivity } from "@/lib/contentStore";

export const revalidate = 0;

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireAuth(req);
  if ("error" in auth) return auth.error;

  const { id } = await params;
  const customer = await getCustomerById(id);

  if (!customer) {
    return NextResponse.json({ error: "Customer not found" }, { status: 404 });
  }

  return NextResponse.json({ success: true, customer });
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireAuth(req);
  if ("error" in auth) return auth.error;

  const { id } = await params;
  const body = await req.json();

  const updated = await updateCustomer(id, body);
  if (!updated) {
    return NextResponse.json({ error: "Failed to update customer" }, { status: 400 });
  }

  await logActivity({
    adminId: auth.user.userId,
    action: "UPDATE",
    entity: "Customer",
    entityId: id,
    description: `Updated customer profile for ${updated.fullName}`,
  });

  return NextResponse.json({ success: true, customer: updated });
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireAuth(req);
  if ("error" in auth) return auth.error;

  const { id } = await params;
  const ok = await deleteCustomer(id);

  if (!ok) {
    return NextResponse.json({ error: "Failed to delete customer" }, { status: 400 });
  }

  await logActivity({
    adminId: auth.user.userId,
    action: "DELETE",
    entity: "Customer",
    entityId: id,
    description: `Deleted customer record ID ${id}`,
  });

  return NextResponse.json({ success: true });
}