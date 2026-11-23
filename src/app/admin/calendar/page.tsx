import React from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { getBookings, getBlockedDates, getEquipmentList } from "@/lib/contentStore";
import CalendarClient, { CalendarEvent } from "./CalendarClient";
import { Calendar } from "lucide-react";

export const revalidate = 0;

export default async function AdminCalendarPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const [bookings, blockedDates, equipment] = await Promise.all([
    getBookings(),
    getBlockedDates(),
    getEquipmentList(),
  ]);

  const calendarEvents: CalendarEvent[] = bookings
    .filter((b) => b.eventDate && b.status !== "CANCELLED")
    .map((b) => ({
      id: b.id,
      title: `${b.fullName} — ${b.serviceType}`,
      clientName: b.fullName,
      phone: b.phone,
      serviceType: b.serviceType,
      eventDate: b.eventDate as string,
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

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#2c3338]">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Calendar className="w-4 h-4 text-amber-400" />
            <span className="text-[11px] font-mono uppercase text-[#8c8f94]">Operations & Schedule Matrix</span>
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Event Calendar & Availability</h1>
          <p className="text-xs text-[#8c8f94] mt-1">
            Interactive schedule tracking confirmed events, pending inquiries, maintenance holds, and automated gear conflict detection.
          </p>
        </div>
      </div>

      <CalendarClient
        initialEvents={calendarEvents}
        initialBlockedDates={blockedDates}
        equipmentList={equipment}
      />
    </div>
  );
}