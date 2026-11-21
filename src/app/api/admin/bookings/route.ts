import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const auth = await requireAuth(req);
  if ("error" in auth) return auth.error;

  const url = new URL(req.url);
  const status = url.searchParams.get("status");

  const whereClause: any = {};
  if (status && status !== "ALL") {
    whereClause.status = status;
  }

  const enquiries = await prisma.enquiry.findMany({
    where: whereClause,
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ enquiries, bookings: enquiries, total: enquiries.length });
}
