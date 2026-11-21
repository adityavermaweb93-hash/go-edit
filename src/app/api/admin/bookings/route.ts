import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { getBookings } from "@/lib/contentStore";

export const revalidate = 0;

export async function GET(req: NextRequest) {
  const auth = await requireAuth(req);
  if ("error" in auth) return auth.error;

  const url = new URL(req.url);
  const status = url.searchParams.get("status");

  let enquiries = await getBookings();
  if (status && status !== "ALL") {
    enquiries = enquiries.filter((e) => e.status === status);
  }

  return NextResponse.json({ enquiries, bookings: enquiries, total: enquiries.length });
}
