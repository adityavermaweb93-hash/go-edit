import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { deleteBlockedDate, logActivity } from "@/lib/contentStore";

export const revalidate = 0;

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireAuth(req);
  if ("error" in auth) return auth.error;

  const { id } = await params;
  await deleteBlockedDate(id);

  await logActivity({
    adminId: auth.user.userId,
    action: "UNBLOCK_DATE",
    entity: "BlockedDate",
    entityId: id,
    description: `Removed blocked date ID ${id}`,
  });

  return NextResponse.json({ success: true, message: "Blocked date removed" });
}