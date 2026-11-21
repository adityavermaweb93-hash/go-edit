import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireAuth(req);
  if ("error" in auth) return auth.error;

  const { id } = await params;
  const body = await req.json();

  const { status, adminNotes } = body;

  const validStatuses = ["NEW", "IN_REVIEW", "CONTACTED", "COMPLETED", "ARCHIVED"];
  if (status && !validStatuses.includes(status)) {
    return NextResponse.json({ error: "Invalid status value" }, { status: 400 });
  }

  const updateData: any = {};
  if (status) updateData.status = status;
  if (adminNotes !== undefined) updateData.adminNotes = adminNotes;

  const updated = await prisma.enquiry.update({
    where: { id },
    data: updateData,
  });

  return NextResponse.json({ success: true, booking: updated, enquiry: updated });
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireAuth(req);
  if ("error" in auth) return auth.error;

  const { id } = await params;

  await prisma.enquiry.delete({
    where: { id },
  });

  return NextResponse.json({ success: true, message: "Booking deleted" });
}
