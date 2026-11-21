import React from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import BookingsClient, { Booking } from "./BookingsClient";
import { CalendarCheck } from "lucide-react";

export const revalidate = 0;

export default async function AdminBookingsPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  let enquiries: any[] = [];
  try {
    enquiries = await prisma.enquiry.findMany({
      orderBy: { createdAt: "desc" },
    });
  } catch (err) {
    console.warn("[ADMIN BOOKINGS DB FALLBACK]:", err);
  }

  // Convert dates to ISO strings for client component
  const serialized: Booking[] = enquiries.map((e) => ({
    ...e,
    createdAt: e.createdAt instanceof Date ? e.createdAt.toISOString() : String(e.createdAt || new Date()),
    updatedAt: e.updatedAt instanceof Date ? e.updatedAt.toISOString() : String(e.updatedAt || new Date()),
  }));

  return (
    <div className="space-y-6">
      {/* WordPress Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#2c3338]">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <CalendarCheck className="w-4 h-4 text-amber-400" />
            <span className="text-[11px] font-mono uppercase text-[#8c8f94]">Live Event Reservations</span>
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Event Bookings</h1>
          <p className="text-xs text-[#8c8f94] mt-1">
            Track all client reservations, view event dates, audience scale, venue locations, and manage quote status.
          </p>
        </div>
      </div>

      <BookingsClient initialBookings={serialized} />
    </div>
  );
}
