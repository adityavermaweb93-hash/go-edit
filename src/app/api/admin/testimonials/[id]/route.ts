import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { updateTestimonial, deleteTestimonial, logActivity } from "@/lib/contentStore";

export const revalidate = 0;

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireAuth(req);
  if ("error" in auth) return auth.error;

  const { id } = await params;
  const body = await req.json();

  const ok = await updateTestimonial(id, body);
  if (!ok) {
    return NextResponse.json({ error: "Failed to update testimonial" }, { status: 400 });
  }

  await logActivity({
    adminId: auth.user.userId,
    action: "UPDATE_TESTIMONIAL",
    entity: "Testimonial",
    entityId: id,
    description: `Updated testimonial ID ${id}`,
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
  const ok = await deleteTestimonial(id);

  if (!ok) {
    return NextResponse.json({ error: "Failed to delete testimonial" }, { status: 400 });
  }

  await logActivity({
    adminId: auth.user.userId,
    action: "DELETE_TESTIMONIAL",
    entity: "Testimonial",
    entityId: id,
    description: `Deleted testimonial ID ${id}`,
  });

  return NextResponse.json({ success: true });
}