import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { checkEquipmentAvailability } from "@/lib/contentStore";

export const revalidate = 0;

export async function GET(req: NextRequest) {
  const auth = await requireAuth(req);
  if ("error" in auth) return auth.error;

  const url = new URL(req.url);
  const equipmentId = url.searchParams.get("equipmentId");
  const eventDate = url.searchParams.get("date");
  const quantity = Number(url.searchParams.get("quantity")) || 1;

  if (!equipmentId || !eventDate) {
    return NextResponse.json(
      { error: "equipmentId and date query parameters are required" },
      { status: 400 }
    );
  }

  const result = await checkEquipmentAvailability(equipmentId, eventDate, quantity);
  return NextResponse.json({ success: true, ...result });
}