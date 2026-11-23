import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { getBookings } from "@/lib/contentStore";

export const revalidate = 0;

export async function GET(req: NextRequest) {
  const auth = await requireAuth(req);
  if ("error" in auth) return auth.error;

  const url = new URL(req.url);
  const status = url.searchParams.get("status");

  const enquiries = await getBookings(status && status !== "ALL" ? { status } : undefined);
  return NextResponse.json({ enquiries });
}
