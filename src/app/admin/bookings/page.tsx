import React from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { getBookings } from "@/lib/contentStore";
import BookingsClient, { Booking } from "./BookingsClient";
import { CalendarCheck } from "lucide-react";

export const revalidate = 0;

export default async function AdminBookingsPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const enquiries = await getBookings();

  // Convert dates to ISO strings for client component
  const serialized: Booking[] = enquiries.map((e) => ({
    id: e.id,
    referenceNumber: e.referenceNumber || null,
    fullName: e.fullName,
    email: e.email,
    phone: e.phone,
    serviceType: e.serviceType,
    eventDate: e.eventDate || null,
    startTime: e.startTime || null,
    endTime: e.endTime || null,
    venue: e.venue || null,
    eventLocation: e.eventLocation || e.venue || null,
    city: e.city || "Dimapur",
    estimatedAudience: e.estimatedAudience || null,
    estimatedBudget: e.estimatedBudget || null,
    message: e.message,
    status: e.status,
    adminNotes: e.adminNotes || null,
    ipAddress: e.ipAddress || null,
    createdAt: String(e.createdAt || new Date().toISOString()),
    updatedAt: String(e.updatedAt || new Date().toISOString()),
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
