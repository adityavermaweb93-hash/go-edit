import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { updateFaq, deleteFaq, logActivity } from "@/lib/contentStore";

export const revalidate = 0;

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireAuth(req);
  if ("error" in auth) return auth.error;

  const { id } = await params;
  const body = await req.json();

  const ok = await updateFaq(id, body);
  if (!ok) {
    return NextResponse.json({ error: "Failed to update FAQ" }, { status: 400 });
  }

  await logActivity({
    adminId: auth.user.userId,
    action: "UPDATE_FAQ",
    entity: "FAQ",
    entityId: id,
    description: `Updated FAQ ID ${id}`,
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
  const ok = await deleteFaq(id);

  if (!ok) {
    return NextResponse.json({ error: "Failed to delete FAQ" }, { status: 400 });
  }

  await logActivity({
    adminId: auth.user.userId,
    action: "DELETE_FAQ",
    entity: "FAQ",
    entityId: id,
    description: `Deleted FAQ ID ${id}`,
  });

  return NextResponse.json({ success: true });
}