import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { getBookings, getBlockedDates, getEquipmentList } from "@/lib/contentStore";

export const revalidate = 0;

export async function GET(req: NextRequest) {
  const auth = await requireAuth(req);
  if ("error" in auth) return auth.error;

  const [bookings, blockedDates, equipment] = await Promise.all([
    getBookings(),
    getBlockedDates(),
    getEquipmentList(),
  ]);

  // Filter bookings that have a valid eventDate
  const calendarEvents = bookings
    .filter((b) => b.eventDate && b.status !== "CANCELLED")
    .map((b) => ({
      id: b.id,
      title: `${b.fullName} — ${b.serviceType}`,
      clientName: b.fullName,
      phone: b.phone,
      serviceType: b.serviceType,
      eventDate: b.eventDate,
      startTime: b.startTime,
      endTime: b.endTime,
      venue: b.venue || b.eventLocation,
      city: b.city,
      status: b.status,
      referenceNumber: b.referenceNumber,
      estimatedAudience: b.estimatedAudience,
      estimatedBudget: b.estimatedBudget,
      notes: b.adminNotes,
    }));

  return NextResponse.json({
    success: true,
    events: calendarEvents,
    blockedDates,
    equipment,
  });
}