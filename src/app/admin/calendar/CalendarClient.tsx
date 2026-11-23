"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Plus,
  Clock,
  MapPin,
  User,
  Phone,
  AlertTriangle,
  CheckCircle2,
  Lock,
  Trash2,
  X,
  FileText,
  Sliders,
  Layers,
  Sparkles,
  ExternalLink,
} from "lucide-react";
import { BlockedDateItem, EquipmentItem } from "@/lib/contentStore";

export interface CalendarEvent {
  id: string;
  title: string;
  clientName: string;
  phone: string;
  serviceType: string;
  eventDate: string; // YYYY-MM-DD
  startTime?: string | null;
  endTime?: string | null;
  venue?: string | null;
  city?: string | null;
  status: string; // NEW | CONTACTED | QUOTED | CONFIRMED | COMPLETED
  referenceNumber?: string | null;
  estimatedAudience?: string | null;
  estimatedBudget?: string | null;
  notes?: string | null;
}

interface CalendarClientProps {
  initialEvents: CalendarEvent[];
  initialBlockedDates: BlockedDateItem[];
  equipmentList: EquipmentItem[];
}

export default function CalendarClient({
  initialEvents,
  initialBlockedDates,
  equipmentList,
}: CalendarClientProps) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewMode, setViewMode] = useState<"MONTH" | "WEEK" | "LIST">("MONTH");
  const [events, setEvents] = useState<CalendarEvent[]>(initialEvents);
  const [blockedDates, setBlockedDates] = useState<BlockedDateItem[]>(initialBlockedDates);
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);

  // Block Date Modal state
  const [isBlockModalOpen, setIsBlockModalOpen] = useState(false);
  const [blockForm, setBlockForm] = useState({
    startDate: new Date().toISOString().split("T")[0],
    endDate: new Date().toISOString().split("T")[0],
    reason: "",
    equipmentId: "",
    isFullBlock: true,
  });
  const [savingBlock, setSavingBlock] = useState(false);

  // Conflict Checker state
  const [checkDate, setCheckDate] = useState(new Date().toISOString().split("T")[0]);
  const [checkGearId, setCheckGearId] = useState(equipmentList[0]?.id || "");
  const [conflictResult, setConflictResult] = useState<{ available: boolean; conflictReason?: string } | null>(null);
  const [checkingConflict, setCheckingConflict] = useState(false);

  // Calendar Date Math
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];

  const firstDayIndex = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const prevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  // Helper to format YYYY-MM-DD
  const formatDayKey = (day: number) => {
    const mm = String(month + 1).padStart(2, "0");
    const dd = String(day).padStart(2, "0");
    return `${year}-${mm}-${dd}`;
  };

  // Check if a day has events
  const getEventsForDay = (dayKey: string) => {
    return events.filter((e) => e.eventDate === dayKey);
  };

  // Check if a day is blocked
  const getBlockedForDay = (dayKey: string) => {
    const day = new Date(dayKey);
    return blockedDates.filter((b) => {
      const start = new Date(b.startDate.split("T")[0]);
      const end = new Date(b.endDate.split("T")[0]);
      return day >= start && day <= end;
    });
  };

  const handleCreateBlock = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!blockForm.reason.trim()) return;

    setSavingBlock(true);
    try {
      const res = await fetch("/api/admin/blocked-dates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(blockForm),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to block dates");

      setBlockedDates([...blockedDates, data.blockedDate]);
      setIsBlockModalOpen(false);
      setBlockForm({
        startDate: new Date().toISOString().split("T")[0],
        endDate: new Date().toISOString().split("T")[0],
        reason: "",
        equipmentId: "",
        isFullBlock: true,
      });
      alert("Date range blocked successfully!");
    } catch (err: any) {
      alert(err.message || "Error blocking dates");
    } finally {
      setSavingBlock(false);
    }
  };

  const handleDeleteBlock = async (id: string) => {
    if (!confirm("Are you sure you want to remove this date block?")) return;
    try {
      await fetch(`/api/admin/blocked-dates/${id}`, { method: "DELETE" });
      setBlockedDates(blockedDates.filter((b) => b.id !== id));
    } catch (e) {
      console.error(e);
    }
  };

  const runConflictCheck = async () => {
    if (!checkGearId || !checkDate) return;
    setCheckingConflict(true);
    setConflictResult(null);

    try {
      const res = await fetch(
        `/api/admin/calendar/check-conflict?equipmentId=${checkGearId}&date=${checkDate}`
      );
      const data = await res.json();
      setConflictResult({
        available: data.available,
        conflictReason: data.conflictReason,
      });
    } catch (e) {
      setConflictResult({ available: false, conflictReason: "Failed to query availability service" });
    } finally {
      setCheckingConflict(false);
    }
  };

  const confirmedEventsCount = events.filter((e) => e.status === "CONFIRMED").length;
  const pendingEventsCount = events.filter((e) => e.status === "NEW" || e.status === "CONTACTED" || e.status === "QUOTED").length;

  return (
    <div className="space-y-5 text-[#c3c4c7] text-xs">
      {/* 1. TOP STATS BAR */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-[#1d2327] border border-[#2c3338] rounded p-3.5 shadow-sm">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#8c8f94] block">
            Confirmed Bookings
          </span>
          <span className="text-2xl font-black text-emerald-400 mt-0.5 block">
            {confirmedEventsCount}
          </span>
          <span className="text-[10px] text-emerald-500/80">Equipment Reserved</span>
        </div>

        <div className="bg-[#1d2327] border border-[#2c3338] rounded p-3.5 shadow-sm">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#8c8f94] block">
            Pending / Quoted Events
          </span>
          <span className="text-2xl font-black text-amber-400 mt-0.5 block">
            {pendingEventsCount}
          </span>
          <span className="text-[10px] text-zinc-400">Potential Dates</span>
        </div>

        <div className="bg-[#1d2327] border border-[#2c3338] rounded p-3.5 shadow-sm">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#8c8f94] block">
            Blocked Dates
          </span>
          <span className="text-2xl font-black text-red-400 mt-0.5 block">
            {blockedDates.length}
          </span>
          <span className="text-[10px] text-zinc-400">Maintenance & Holds</span>
        </div>

        <div className="bg-[#1d2327] border border-[#2c3338] rounded p-3.5 shadow-sm">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#8c8f94] block">
            Active Inventory Gear
          </span>
          <span className="text-2xl font-black text-white mt-0.5 block">
            {equipmentList.reduce((acc, eq) => acc + eq.totalQuantity, 0)} Units
          </span>
          <span className="text-[10px] text-zinc-400">{equipmentList.length} Models</span>
        </div>
      </div>

      {/* 2. CALENDAR HEADER & ACTION BAR */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-1">
        <div className="flex items-center gap-2">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <CalendarIcon className="w-5 h-5 text-amber-400" />
            <span>
              {monthNames[month]} {year}
            </span>
          </h2>
          <div className="flex items-center gap-1 ml-2">
            <button
              onClick={prevMonth}
              className="p-1 rounded bg-[#101520] hover:bg-[#2c3338] text-white border border-[#2c3338] transition-colors"
              title="Previous month"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={goToToday}
              className="px-2.5 py-1 rounded bg-[#101520] hover:bg-[#2c3338] text-white font-semibold text-[11px] border border-[#2c3338] transition-colors"
            >
              Today
            </button>
            <button
              onClick={nextMonth}
              className="p-1 rounded bg-[#101520] hover:bg-[#2c3338] text-white border border-[#2c3338] transition-colors"
              title="Next month"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* View toggle */}
          <div className="flex items-center bg-[#101520] rounded border border-[#2c3338] p-0.5 text-[11px]">
            <button
              onClick={() => setViewMode("MONTH")}
              className={`px-3 py-1 rounded font-bold transition-colors ${
                viewMode === "MONTH" ? "bg-[#2271b1] text-white" : "text-[#c3c4c7] hover:text-white"
              }`}
            >
              Month
            </button>
            <button
              onClick={() => setViewMode("LIST")}
              className={`px-3 py-1 rounded font-bold transition-colors ${
                viewMode === "LIST" ? "bg-[#2271b1] text-white" : "text-[#c3c4c7] hover:text-white"
              }`}
            >
              Schedule List
            </button>
          </div>

          {/* Block Date button */}
          <button
            onClick={() => setIsBlockModalOpen(true)}
            className="px-3 py-1.5 rounded bg-red-600/20 hover:bg-red-600/30 text-red-400 border border-red-500/30 font-bold text-xs flex items-center gap-1.5 transition-colors"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Block Dates</span>
          </button>
        </div>
      </div>

      {/* 3. CONFLICT CHECKER TOOLBAR */}
      <div className="p-3 bg-[#101520] border border-[#2c3338] rounded flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-white font-bold text-xs">
          <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
          <span>Double-Booking & Availability Checker:</span>
        </div>

        <div className="flex flex-wrap items-center gap-2 flex-1 max-w-xl">
          <input
            type="date"
            value={checkDate}
            onChange={(e) => setCheckDate(e.target.value)}
            className="px-2.5 py-1.5 bg-[#1d2327] border border-[#2c3338] rounded text-white text-xs focus:border-[#2271b1] focus:outline-none"
          />

          <select
            value={checkGearId}
            onChange={(e) => setCheckGearId(e.target.value)}
            className="flex-1 px-2.5 py-1.5 bg-[#1d2327] border border-[#2c3338] rounded text-white text-xs focus:border-[#2271b1] focus:outline-none min-w-[200px]"
          >
            {equipmentList.map((eq) => (
              <option key={eq.id} value={eq.id}>
                {eq.name} ({eq.totalQuantity} total units)
              </option>
            ))}
          </select>

          <button
            onClick={runConflictCheck}
            disabled={checkingConflict}
            className="px-3 py-1.5 rounded bg-[#2271b1] hover:bg-[#135e96] text-white font-bold text-xs flex items-center gap-1 transition-colors disabled:opacity-50"
          >
            {checkingConflict ? "Checking..." : "Check Availability"}
          </button>
        </div>

        {conflictResult && (
          <div
            className={`px-3 py-1.5 rounded text-xs font-bold flex items-center gap-1.5 ${
              conflictResult.available
                ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                : "bg-red-500/15 text-red-400 border border-red-500/30"
            }`}
          >
            {conflictResult.available ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Available — No booking conflicts found on this date.</span>
              </>
            ) : (
              <>
                <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />
                <span>Conflict: {conflictResult.conflictReason}</span>
              </>
            )}
          </div>
        )}
      </div>

      {/* 4. CALENDAR VIEW (MONTH OR SCHEDULE LIST) */}
      {viewMode === "MONTH" ? (
        <div className="bg-[#1d2327] border border-[#2c3338] rounded shadow-sm overflow-hidden">
          {/* Day Headers */}
          <div className="grid grid-cols-7 border-b border-[#2c3338] bg-[#191e23] text-center text-[11px] font-bold text-white uppercase tracking-wider py-2">
            <span>Sun</span>
            <span>Mon</span>
            <span>Tue</span>
            <span>Wed</span>
            <span>Thu</span>
            <span>Fri</span>
            <span>Sat</span>
          </div>

          {/* Grid Cells */}
          <div className="grid grid-cols-7 divide-x divide-y divide-[#2c3338]">
            {/* Empty cells before month starts */}
            {Array.from({ length: firstDayIndex }).map((_, i) => (
              <div key={`empty-${i}`} className="min-h-[105px] bg-[#15191d]/50 p-1.5" />
            ))}

            {/* Actual Month Days */}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1;
              const dayKey = formatDayKey(day);
              const dayEvents = getEventsForDay(dayKey);
              const dayBlocked = getBlockedForDay(dayKey);

              const isToday =
                new Date().toISOString().split("T")[0] === dayKey;

              return (
                <div
                  key={dayKey}
                  className={`min-h-[105px] p-1.5 transition-colors flex flex-col justify-between ${
                    isToday ? "bg-[#2271b1]/10" : "hover:bg-[#191e23]"
                  }`}
                >
                  {/* Date number */}
                  <div className="flex items-center justify-between mb-1">
                    <span
                      className={`text-xs font-mono font-bold px-1.5 py-0.5 rounded ${
                        isToday
                          ? "bg-[#2271b1] text-white"
                          : "text-zinc-400 group-hover:text-white"
                      }`}
                    >
                      {day}
                    </span>
                    {dayBlocked.length > 0 && (
                      <span className="text-[10px] text-red-400 font-bold flex items-center gap-0.5" title="Date blocked">
                        <Lock className="w-2.5 h-2.5" />
                        <span className="hidden sm:inline">HOLD</span>
                      </span>
                    )}
                  </div>

                  {/* Badges container */}
                  <div className="space-y-1 overflow-y-auto max-h-[85px]">
                    {/* Blocked Date Pills */}
                    {dayBlocked.map((b) => (
                      <div
                        key={b.id}
                        className="p-1 rounded bg-red-950/40 border border-red-500/30 text-[10px] text-red-300 truncate"
                        title={`BLOCKED: ${b.reason}`}
                      >
                        🔒 {b.reason}
                      </div>
                    ))}

                    {/* Booking Event Pills */}
                    {dayEvents.map((evt) => {
                      const isConfirmed = evt.status === "CONFIRMED";
                      const isCompleted = evt.status === "COMPLETED";
                      const isQuoted = evt.status === "QUOTED";

                      return (
                        <div
                          key={evt.id}
                          onClick={() => setSelectedEvent(evt)}
                          className={`p-1 rounded text-[10px] font-semibold cursor-pointer truncate transition-transform hover:scale-[1.02] ${
                            isConfirmed
                              ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                              : isCompleted
                              ? "bg-teal-500/20 text-teal-300 border border-teal-500/40"
                              : isQuoted
                              ? "bg-purple-500/20 text-purple-300 border border-purple-500/40"
                              : "bg-amber-500/20 text-amber-300 border border-amber-500/40"
                          }`}
                          title={`${evt.title} (${evt.status})`}
                        >
                          <span className="font-bold">{evt.clientName}</span>: {evt.serviceType}
                        </div>
                      );
                    })}
                  </div>

                  <div />
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* SCHEDULE LIST VIEW */
        <div className="bg-[#1d2327] border border-[#2c3338] rounded shadow-sm overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#191e23] border-b border-[#2c3338] text-[11px] font-bold text-white uppercase tracking-wider select-none">
                <th className="py-2.5 px-3">Event Date & Time</th>
                <th className="py-2.5 px-3">Client & Contact</th>
                <th className="py-2.5 px-3">Service / Workshop</th>
                <th className="py-2.5 px-3">Venue & City</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 px-3 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2c3338]">
              {events.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-[#8c8f94]">
                    No scheduled events currently on record.
                  </td>
                </tr>
              ) : (
                events
                  .sort((a, b) => new Date(a.eventDate).getTime() - new Date(b.eventDate).getTime())
                  .map((evt) => (
                    <tr
                      key={evt.id}
                      className="hover:bg-[#13171a] transition-colors cursor-pointer"
                      onClick={() => setSelectedEvent(evt)}
                    >
                      <td className="py-3 px-3 align-top font-mono">
                        <div className="text-amber-400 font-bold text-xs flex items-center gap-1.5">
                          <CalendarIcon className="w-3.5 h-3.5" />
                          <span>{evt.eventDate}</span>
                        </div>
                        {(evt.startTime || evt.endTime) && (
                          <div className="text-[10px] text-zinc-400 mt-0.5">
                            {evt.startTime || "Start"} - {evt.endTime || "End"}
                          </div>
                        )}
                      </td>

                      <td className="py-3 px-3 align-top">
                        <div className="font-bold text-white text-xs">{evt.clientName}</div>
                        <div className="text-[11px] text-emerald-400 font-mono mt-0.5">{evt.phone}</div>
                      </td>

                      <td className="py-3 px-3 align-top">
                        <span className="font-semibold text-white">{evt.serviceType}</span>
                        {evt.estimatedAudience && (
                          <span className="block text-[10px] text-zinc-400">Audience: {evt.estimatedAudience}</span>
                        )}
                      </td>

                      <td className="py-3 px-3 align-top text-xs text-zinc-300">
                        {evt.venue || "Venue TBD"}, {evt.city || "Dimapur"}
                      </td>

                      <td className="py-3 px-3 align-top">
                        <span
                          className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                            evt.status === "CONFIRMED"
                              ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                              : evt.status === "QUOTED"
                              ? "bg-purple-500/15 text-purple-400 border border-purple-500/30"
                              : evt.status === "CONTACTED"
                              ? "bg-sky-500/15 text-sky-400 border border-sky-500/30"
                              : "bg-amber-500/15 text-amber-400 border border-amber-500/30"
                          }`}
                        >
                          {evt.status}
                        </span>
                      </td>

                      <td className="py-3 px-3 align-top text-right">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedEvent(evt);
                          }}
                          className="px-2 py-1 rounded bg-[#2271b1] hover:bg-[#135e96] text-white text-[11px] font-semibold"
                        >
                          View
                        </button>
                      </td>
                    </tr>
                  ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* 5. BLOCKED DATES MANAGER LIST */}
      <div className="p-4 bg-[#1d2327] border border-[#2c3338] rounded">
        <div className="flex items-center justify-between pb-3 border-b border-[#2c3338] mb-3">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-red-400" />
            <h3 className="font-bold text-white text-xs">Currently Blocked Dates & Maintenance Holds</h3>
          </div>
          <button
            onClick={() => setIsBlockModalOpen(true)}
            className="text-xs text-amber-400 hover:text-amber-300 font-bold"
          >
            + Add Date Hold
          </button>
        </div>

        {blockedDates.length === 0 ? (
          <p className="text-xs text-[#8c8f94] italic">
            No dates are currently blocked. All equipment is open for rental scheduling.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {blockedDates.map((b) => (
              <div
                key={b.id}
                className="p-3 bg-[#101520] border border-red-500/20 rounded flex items-start justify-between gap-2"
              >
                <div>
                  <div className="text-xs font-bold text-red-400 font-mono">
                    {b.startDate.split("T")[0]} → {b.endDate.split("T")[0]}
                  </div>
                  <div className="text-xs text-white mt-1">{b.reason}</div>
                  <span className="text-[10px] text-[#8c8f94] block mt-0.5">
                    {b.isFullBlock ? "Full Inventory Block" : "Specific Equipment Reserved"}
                  </span>
                </div>
                <button
                  onClick={() => handleDeleteBlock(b.id)}
                  className="p-1 text-[#8c8f94] hover:text-red-400 transition-colors"
                  title="Remove block"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 6. EVENT DETAILS MODAL */}
      {selectedEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs">
          <div className="max-w-lg w-full bg-[#1d2327] border border-[#2c3338] rounded-lg shadow-2xl p-5 sm:p-6 text-xs max-h-[92vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-[#2c3338]">
              <div className="flex items-center gap-2">
                <CalendarIcon className="w-5 h-5 text-amber-400" />
                <div>
                  <h3 className="text-base font-bold text-white">Scheduled Event Reservation</h3>
                  <span className="text-[10px] text-[#8c8f94] font-mono">
                    Ref: {selectedEvent.referenceNumber || selectedEvent.id}
                  </span>
                </div>
              </div>
              <button
                onClick={() => setSelectedEvent(null)}
                className="p-1 text-[#8c8f94] hover:text-white rounded"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 py-4">
              <div className="bg-[#101520] p-3 rounded border border-[#2c3338]">
                <span className="text-[10px] uppercase font-bold text-[#8c8f94] block">Client Name</span>
                <span className="text-sm font-bold text-white mt-0.5 block">{selectedEvent.clientName}</span>
              </div>

              <div className="bg-[#101520] p-3 rounded border border-[#2c3338]">
                <span className="text-[10px] uppercase font-bold text-[#8c8f94] block">Phone / WhatsApp</span>
                <div className="flex items-center justify-between mt-0.5">
                  <span className="text-sm font-mono text-emerald-400">{selectedEvent.phone}</span>
                  <a
                    href={`https://wa.me/${selectedEvent.phone.replace(/[^0-9]/g, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded font-bold hover:bg-emerald-500/30"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>

              <div className="bg-[#101520] p-3 rounded border border-[#2c3338]">
                <span className="text-[10px] uppercase font-bold text-[#8c8f94] block">Event Date & Time</span>
                <span className="text-sm font-mono text-amber-400 mt-0.5 block">
                  {selectedEvent.eventDate}
                  {selectedEvent.startTime && ` (${selectedEvent.startTime} - ${selectedEvent.endTime || ""})`}
                </span>
              </div>

              <div className="bg-[#101520] p-3 rounded border border-[#2c3338]">
                <span className="text-[10px] uppercase font-bold text-[#8c8f94] block">Service</span>
                <span className="text-sm font-semibold text-white mt-0.5 block">{selectedEvent.serviceType}</span>
              </div>

              <div className="bg-[#101520] p-3 rounded border border-[#2c3338] sm:col-span-2">
                <span className="text-[10px] uppercase font-bold text-[#8c8f94] block">Venue & Location</span>
                <span className="text-sm text-zinc-200 mt-0.5 block">
                  {selectedEvent.venue || "TBD"}, {selectedEvent.city || "Dimapur"}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-[#2c3338]">
              <Link
                href="/admin/bookings"
                className="px-3 py-1.5 rounded bg-zinc-800 hover:bg-zinc-700 text-white font-semibold text-xs flex items-center gap-1.5"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Open in Bookings Manager</span>
              </Link>

              <button
                type="button"
                onClick={() => setSelectedEvent(null)}
                className="px-4 py-1.5 rounded bg-[#2271b1] hover:bg-[#135e96] text-white font-bold text-xs"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 7. BLOCK DATES MODAL */}
      {isBlockModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs">
          <div className="max-w-md w-full bg-[#1d2327] border border-[#2c3338] rounded-lg shadow-2xl p-5 text-xs">
            <div className="flex items-center justify-between pb-3 border-b border-[#2c3338]">
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4 text-red-400" />
                <h3 className="font-bold text-white text-sm">Block Dates for Maintenance / Private Hold</h3>
              </div>
              <button
                onClick={() => setIsBlockModalOpen(false)}
                className="p-1 text-[#8c8f94] hover:text-white rounded"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateBlock} className="space-y-4 pt-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-white mb-1">Start Date</label>
                  <input
                    type="date"
                    required
                    value={blockForm.startDate}
                    onChange={(e) => setBlockForm({ ...blockForm, startDate: e.target.value })}
                    className="w-full px-3 py-2 bg-[#101520] border border-[#2c3338] rounded text-white text-xs focus:border-[#2271b1] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-white mb-1">End Date</label>
                  <input
                    type="date"
                    required
                    value={blockForm.endDate}
                    onChange={(e) => setBlockForm({ ...blockForm, endDate: e.target.value })}
                    className="w-full px-3 py-2 bg-[#101520] border border-[#2c3338] rounded text-white text-xs focus:border-[#2271b1] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-white mb-1">Reason for Hold</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Annual Cable Soldering & Audio Testing"
                  value={blockForm.reason}
                  onChange={(e) => setBlockForm({ ...blockForm, reason: e.target.value })}
                  className="w-full px-3 py-2 bg-[#101520] border border-[#2c3338] rounded text-white text-xs focus:border-[#2271b1] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-white mb-1">
                  Specific Gear or Full Block
                </label>
                <select
                  value={blockForm.isFullBlock ? "FULL" : blockForm.equipmentId}
                  onChange={(e) => {
                    if (e.target.value === "FULL") {
                      setBlockForm({ ...blockForm, isFullBlock: true, equipmentId: "" });
                    } else {
                      setBlockForm({ ...blockForm, isFullBlock: false, equipmentId: e.target.value });
                    }
                  }}
                  className="w-full px-3 py-2 bg-[#101520] border border-[#2c3338] rounded text-white text-xs focus:border-[#2271b1] focus:outline-none"
                >
                  <option value="FULL">Entire Inventory Block (No bookings permitted)</option>
                  {equipmentList.map((eq) => (
                    <option key={eq.id} value={eq.id}>
                      Only: {eq.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#2c3338]">
                <button
                  type="button"
                  onClick={() => setIsBlockModalOpen(false)}
                  className="px-4 py-2 rounded bg-[#101520] hover:bg-[#191e23] text-[#c3c4c7] font-semibold border border-[#2c3338]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingBlock}
                  className="px-5 py-2 rounded bg-red-600 hover:bg-red-500 text-white font-bold text-xs"
                >
                  {savingBlock ? "Saving..." : "Confirm Date Block"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}