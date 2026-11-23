import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { getBlockedDates, createBlockedDate, logActivity } from "@/lib/contentStore";

export const revalidate = 0;

export async function GET(req: NextRequest) {
  const auth = await requireAuth(req);
  if ("error" in auth) return auth.error;

  const blocked = await getBlockedDates();
  return NextResponse.json({ success: true, blockedDates: blocked });
}

export async function POST(req: NextRequest) {
  const auth = await requireAuth(req);
  if ("error" in auth) return auth.error;

  try {
    const body = await req.json();
    if (!body.startDate || !body.endDate || !body.reason) {
      return NextResponse.json(
        { error: "Start date, end date, and reason are required" },
        { status: 400 }
      );
    }

    const created = await createBlockedDate({
      startDate: body.startDate,
      endDate: body.endDate,
      reason: body.reason,
      equipmentId: body.equipmentId || null,
      isFullBlock: body.isFullBlock ?? true,
    });

    await logActivity({
      adminId: auth.user.userId,
      action: "BLOCK_DATE",
      entity: "BlockedDate",
      entityId: created.id,
      description: `Blocked dates from ${body.startDate} to ${body.endDate}: ${body.reason}`,
    });

    return NextResponse.json({ success: true, blockedDate: created }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Failed to block date" }, { status: 500 });
  }
}