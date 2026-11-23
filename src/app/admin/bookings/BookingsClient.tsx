"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CalendarCheck,
  Calendar,
  Phone,
  Mail,
  MapPin,
  Trash2,
  Save,
  Loader2,
  AlertCircle,
  Eye,
  X,
  MessageSquare,
  Search,
  Filter,
  DollarSign,
  Clock,
  CheckCircle2,
  User,
  Sparkles,
  FileText,
  Users,
  Send,
  ExternalLink,
} from "lucide-react";

export interface Booking {
  id: string;
  referenceNumber?: string | null;
  fullName: string;
  email: string;
  phone: string;
  serviceType: string;
  eventDate: string | null;
  startTime?: string | null;
  endTime?: string | null;
  venue?: string | null;
  eventLocation?: string | null;
  city?: string | null;
  estimatedAudience?: string | null;
  estimatedBudget: string | null;
  message: string;
  status: string; // "NEW" | "CONTACTED" | "QUOTED" | "CONFIRMED" | "COMPLETED" | "CANCELLED"
  adminNotes: string | null;
  assignedAdminId?: string | null;
  ipAddress: string | null;
  createdAt: string;
  updatedAt?: string;
}

interface BookingsClientProps {
  initialBookings: Booking[];
}

export default function BookingsClient({ initialBookings }: BookingsClientProps) {
  const [bookings, setBookings] = useState<Booking[]>(initialBookings);
  const [filter, setFilter] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [notes, setNotes] = useState("");
  const [status, setStatus] = useState("NEW");
  const [saving, setSaving] = useState(false);

  const filteredBookings = bookings.filter((b) => {
    const matchesFilter = filter === "ALL" ? true : b.status === filter;
    const ref = b.referenceNumber || "";
    const city = b.city || "";
    const loc = b.eventLocation || b.venue || "";
    const matchesSearch =
      b.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.phone.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ref.toLowerCase().includes(searchQuery.toLowerCase()) ||
      city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      loc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.serviceType.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.message.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const openDetails = (booking: Booking) => {
    setSelectedBooking(booking);
    setNotes(booking.adminNotes || "");
    setStatus(booking.status);
  };

  const closeDetails = () => {
    setSelectedBooking(null);
  };

  const handleUpdate = async (e?: React.FormEvent, directStatus?: string) => {
    if (e) e.preventDefault();
    if (!selectedBooking) return;

    const newStatus = directStatus || status;
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/bookings/${selectedBooking.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus, adminNotes: notes }),
      });

      const data = await res.json();
      const updated = data.booking || data.enquiry;
      setBookings(bookings.map((b) => (b.id === updated.id ? { ...b, ...updated } : b)));
      setSelectedBooking({ ...selectedBooking, status: newStatus, adminNotes: notes });
      setStatus(newStatus);
    } catch (err) {
      console.error("Update failed", err);
      alert("Failed to update booking status.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to permanently delete this event booking record?")) return;

    try {
      await fetch(`/api/admin/bookings/${id}`, { method: "DELETE" });
      setBookings(bookings.filter((b) => b.id !== id));
      if (selectedBooking?.id === id) closeDetails();
    } catch (err) {
      console.error("Delete failed", err);
    }
  };

  const totalCount = bookings.length;
  const newCount = bookings.filter((b) => b.status === "NEW").length;
  const contactedCount = bookings.filter((b) => b.status === "CONTACTED").length;
  const quotedCount = bookings.filter((b) => b.status === "QUOTED").length;
  const confirmedCount = bookings.filter((b) => b.status === "CONFIRMED").length;
  const completedCount = bookings.filter((b) => b.status === "COMPLETED").length;
  const cancelledCount = bookings.filter((b) => b.status === "CANCELLED").length;

  return (
    <div className="space-y-5 text-[#c3c4c7] text-xs">
      {/* ============================================================== */}
      {/* 1. TOP STATS BANNER: SUMMARY OF BOOKINGS & STAGES              */}
      {/* ============================================================== */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {/* Card 1: Total */}
        <div
          onClick={() => setFilter("ALL")}
          className={`cursor-pointer bg-[#1d2327] border rounded p-3 shadow-sm transition-colors ${
            filter === "ALL" ? "border-[#2271b1] bg-[#242b31]" : "border-[#2c3338] hover:border-[#3c434a]"
          }`}
        >
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#8c8f94] block">
            Total Inquiries
          </span>
          <span className="text-2xl font-black text-white mt-0.5 block">{totalCount}</span>
          <span className="text-[10px] text-zinc-400">All Time</span>
        </div>

        {/* Card 2: New */}
        <div
          onClick={() => setFilter("NEW")}
          className={`cursor-pointer bg-[#1d2327] border rounded p-3 shadow-sm transition-colors ${
            filter === "NEW" ? "border-amber-500 bg-[#242b31]" : "border-[#2c3338] hover:border-[#3c434a]"
          }`}
        >
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#8c8f94] block">
            New Inquiries
          </span>
          <span className="text-2xl font-black text-amber-400 mt-0.5 block">{newCount}</span>
          <span className="text-[10px] text-amber-500/80">Pending Action</span>
        </div>

        {/* Card 3: Contacted */}
        <div
          onClick={() => setFilter("CONTACTED")}
          className={`cursor-pointer bg-[#1d2327] border rounded p-3 shadow-sm transition-colors ${
            filter === "CONTACTED" ? "border-sky-500 bg-[#242b31]" : "border-[#2c3338] hover:border-[#3c434a]"
          }`}
        >
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#8c8f94] block">
            Contacted
          </span>
          <span className="text-2xl font-black text-sky-400 mt-0.5 block">{contactedCount}</span>
          <span className="text-[10px] text-sky-500/80">Discussing Scope</span>
        </div>

        {/* Card 4: Quoted */}
        <div
          onClick={() => setFilter("QUOTED")}
          className={`cursor-pointer bg-[#1d2327] border rounded p-3 shadow-sm transition-colors ${
            filter === "QUOTED" ? "border-purple-500 bg-[#242b31]" : "border-[#2c3338] hover:border-[#3c434a]"
          }`}
        >
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#8c8f94] block">
            Quoted
          </span>
          <span className="text-2xl font-black text-purple-400 mt-0.5 block">{quotedCount}</span>
          <span className="text-[10px] text-purple-500/80">Quote Sent</span>
        </div>

        {/* Card 5: Confirmed */}
        <div
          onClick={() => setFilter("CONFIRMED")}
          className={`cursor-pointer bg-[#1d2327] border rounded p-3 shadow-sm transition-colors ${
            filter === "CONFIRMED" ? "border-emerald-500 bg-[#242b31]" : "border-[#2c3338] hover:border-[#3c434a]"
          }`}
        >
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#8c8f94] block">
            Confirmed
          </span>
          <span className="text-2xl font-black text-emerald-400 mt-0.5 block">{confirmedCount}</span>
          <span className="text-[10px] text-emerald-500/80">Gear Reserved</span>
        </div>

        {/* Card 6: Completed */}
        <div
          onClick={() => setFilter("COMPLETED")}
          className={`cursor-pointer bg-[#1d2327] border rounded p-3 shadow-sm transition-colors ${
            filter === "COMPLETED" ? "border-teal-500 bg-[#242b31]" : "border-[#2c3338] hover:border-[#3c434a]"
          }`}
        >
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#8c8f94] block">
            Completed
          </span>
          <span className="text-2xl font-black text-teal-400 mt-0.5 block">{completedCount}</span>
          <span className="text-[10px] text-teal-500/80">Successfully Done</span>
        </div>
      </div>

      {/* ============================================================== */}
      {/* 2. SUB-NAV STATUS TABS                                         */}
      {/* ============================================================== */}
      <div className="flex flex-wrap items-center gap-1.5 pt-2 text-xs border-b border-[#2c3338] pb-2 overflow-x-auto">
        <button
          onClick={() => setFilter("ALL")}
          className={`px-2 py-0.5 rounded text-xs transition-colors whitespace-nowrap ${
            filter === "ALL"
              ? "font-bold text-[#72aee6] border-b-2 border-[#2271b1] -mb-[9px] pb-2"
              : "text-[#c3c4c7] hover:text-[#72aee6]"
          }`}
        >
          All ({totalCount})
        </button>
        <span className="text-[#8c8f94]">•</span>
        <button
          onClick={() => setFilter("NEW")}
          className={`px-2 py-0.5 rounded text-xs transition-colors whitespace-nowrap ${
            filter === "NEW"
              ? "font-bold text-amber-400 border-b-2 border-amber-500 -mb-[9px] pb-2"
              : "text-[#c3c4c7] hover:text-amber-400"
          }`}
        >
          New ({newCount})
        </button>
        <span className="text-[#8c8f94]">•</span>
        <button
          onClick={() => setFilter("CONTACTED")}
          className={`px-2 py-0.5 rounded text-xs transition-colors whitespace-nowrap ${
            filter === "CONTACTED"
              ? "font-bold text-sky-400 border-b-2 border-sky-500 -mb-[9px] pb-2"
              : "text-[#c3c4c7] hover:text-sky-400"
          }`}
        >
          Contacted ({contactedCount})
        </button>
        <span className="text-[#8c8f94]">•</span>
        <button
          onClick={() => setFilter("QUOTED")}
          className={`px-2 py-0.5 rounded text-xs transition-colors whitespace-nowrap ${
            filter === "QUOTED"
              ? "font-bold text-purple-400 border-b-2 border-purple-500 -mb-[9px] pb-2"
              : "text-[#c3c4c7] hover:text-purple-400"
          }`}
        >
          Quoted ({quotedCount})
        </button>
        <span className="text-[#8c8f94]">•</span>
        <button
          onClick={() => setFilter("CONFIRMED")}
          className={`px-2 py-0.5 rounded text-xs transition-colors whitespace-nowrap ${
            filter === "CONFIRMED"
              ? "font-bold text-emerald-400 border-b-2 border-emerald-500 -mb-[9px] pb-2"
              : "text-[#c3c4c7] hover:text-emerald-400"
          }`}
        >
          Confirmed ({confirmedCount})
        </button>
        <span className="text-[#8c8f94]">•</span>
        <button
          onClick={() => setFilter("COMPLETED")}
          className={`px-2 py-0.5 rounded text-xs transition-colors whitespace-nowrap ${
            filter === "COMPLETED"
              ? "font-bold text-teal-400 border-b-2 border-teal-500 -mb-[9px] pb-2"
              : "text-[#c3c4c7] hover:text-teal-400"
          }`}
        >
          Completed ({completedCount})
        </button>
        {cancelledCount > 0 && (
          <>
            <span className="text-[#8c8f94]">•</span>
            <button
              onClick={() => setFilter("CANCELLED")}
              className={`px-2 py-0.5 rounded text-xs transition-colors whitespace-nowrap ${
                filter === "CANCELLED"
                  ? "font-bold text-red-400 border-b-2 border-red-500 -mb-[9px] pb-2"
                  : "text-[#c3c4c7] hover:text-red-400"
              }`}
            >
              Cancelled ({cancelledCount})
            </button>
          </>
        )}
      </div>

      {/* ============================================================== */}
      {/* 3. SEARCH & FILTERS BAR                                        */}
      {/* ============================================================== */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-1">
        <div className="relative flex-1 max-w-md">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#8c8f94]" />
          <input
            type="text"
            placeholder="Search by client, phone, ref (UDS-2026-...), venue..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 bg-[#101520] border border-[#2c3338] rounded text-white text-xs focus:border-[#2271b1] focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right text-[11px] text-[#8c8f94]">
            Showing <strong>{filteredBookings.length}</strong> of {totalCount} bookings
          </div>
          <Link
            href="/admin/quotations?new=true"
            className="px-3 py-1.5 rounded bg-[#2271b1] hover:bg-[#135e96] text-white font-bold text-xs flex items-center gap-1.5 transition-colors"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Create New Quote</span>
          </Link>
        </div>
      </div>

      {/* ============================================================== */}
      {/* 4. DATA TABLE                                                  */}
      {/* ============================================================== */}
      <div className="bg-[#1d2327] border border-[#2c3338] rounded shadow-sm overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#191e23] border-b border-[#2c3338] text-[11px] font-bold text-white uppercase tracking-wider select-none">
              <th className="py-2.5 px-3">Ref & Client</th>
              <th className="py-2.5 px-3">Service & Event Scale</th>
              <th className="py-2.5 px-3">Date, Time & Venue</th>
              <th className="py-2.5 px-3">Budget</th>
              <th className="py-2.5 px-3">Status</th>
              <th className="py-2.5 px-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#2c3338]">
            {filteredBookings.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-8 text-center text-[#8c8f94]">
                  No event bookings match your current filter.
                </td>
              </tr>
            ) : (
              filteredBookings.map((b) => {
                const phoneClean = b.phone.replace(/[^0-9]/g, "");
                const refNum = b.referenceNumber || `UDS-2026-${b.id.slice(0, 4).toUpperCase()}`;

                return (
                  <tr
                    key={b.id}
                    className="hover:bg-[#13171a] transition-colors group cursor-pointer"
                    onClick={() => openDetails(b)}
                  >
                    {/* Client Name & Quick Contact */}
                    <td className="py-3 px-3 align-top">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#101520] border border-amber-500/30 text-amber-400">
                          {refNum}
                        </span>
                      </div>
                      <div className="font-bold text-white text-[13px] group-hover:text-[#72aee6] transition-colors flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-[#8c8f94]" />
                        <span>{b.fullName}</span>
                      </div>
                      <div className="text-[11px] text-[#8c8f94] flex items-center gap-1.5 mt-1">
                        <Phone className="w-3 h-3 text-emerald-400" />
                        <span className="font-mono">{b.phone}</span>
                      </div>
                      {b.email && (
                        <div className="text-[11px] text-[#8c8f94] flex items-center gap-1.5 mt-0.5 truncate max-w-[180px]">
                          <Mail className="w-3 h-3 text-zinc-500" />
                          <span>{b.email}</span>
                        </div>
                      )}

                      {/* Direct WhatsApp Callout Pill */}
                      {phoneClean && (
                        <div className="mt-2" onClick={(e) => e.stopPropagation()}>
                          <a
                            href={`https://wa.me/${phoneClean}?text=${encodeURIComponent(
                              `Hello ${b.fullName}! This is UD Sounds regarding your event reservation (${refNum}) for ${b.serviceType}.`
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 text-[10px] font-semibold transition-colors"
                          >
                            <Phone className="w-2.5 h-2.5" />
                            <span>WhatsApp</span>
                          </a>
                        </div>
                      )}
                    </td>

                    {/* Service & Event Details */}
                    <td className="py-3 px-3 align-top max-w-xs">
                      <span className="inline-block font-semibold text-white text-xs mb-1 px-1.5 py-0.5 rounded bg-[#101520] border border-[#2c3338]">
                        {b.serviceType}
                      </span>
                      {b.estimatedAudience && (
                        <div className="flex items-center gap-1 text-[11px] text-zinc-400 mb-1">
                          <Users className="w-3 h-3 text-amber-500" />
                          <span>Audience: {b.estimatedAudience}</span>
                        </div>
                      )}
                      <p className="text-[11px] text-[#a7aaad] line-clamp-2 leading-relaxed">
                        {b.message}
                      </p>
                    </td>

                    {/* Event Date, Timing & Venue */}
                    <td className="py-3 px-3 align-top">
                      <div className="flex items-center gap-1.5 text-amber-400 font-mono text-xs font-bold">
                        <Calendar className="w-3.5 h-3.5 shrink-0" />
                        <span>{b.eventDate || "Date Flexible"}</span>
                      </div>
                      {(b.startTime || b.endTime) && (
                        <div className="text-[10px] text-zinc-400 font-mono mt-0.5 flex items-center gap-1">
                          <Clock className="w-3 h-3 text-zinc-500" />
                          <span>{b.startTime || "Start"} - {b.endTime || "End"}</span>
                        </div>
                      )}
                      <div className="flex items-center gap-1 text-[11px] text-[#8c8f94] mt-1">
                        <MapPin className="w-3 h-3 text-[#c3c4c7] shrink-0" />
                        <span>{b.venue || b.eventLocation || "Venue TBD"}, {b.city || "Dimapur"}</span>
                      </div>
                    </td>

                    {/* Estimated Budget */}
                    <td className="py-3 px-3 align-top text-xs font-mono text-white">
                      {b.estimatedBudget || "Quote Request"}
                    </td>

                    {/* Status */}
                    <td className="py-3 px-3 align-top">
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                          b.status === "NEW"
                            ? "bg-amber-500/15 text-amber-400 border border-amber-500/30"
                            : b.status === "CONTACTED"
                            ? "bg-sky-500/15 text-sky-400 border border-sky-500/30"
                            : b.status === "QUOTED"
                            ? "bg-purple-500/15 text-purple-400 border border-purple-500/30"
                            : b.status === "CONFIRMED"
                            ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                            : b.status === "COMPLETED"
                            ? "bg-teal-500/15 text-teal-400 border border-teal-500/30"
                            : "bg-red-500/15 text-red-400 border border-red-500/30"
                        }`}
                      >
                        {b.status}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="py-3 px-3 align-top text-right" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => openDetails(b)}
                          className="px-2 py-1 rounded bg-[#2271b1] hover:bg-[#135e96] text-white text-[11px] font-semibold flex items-center gap-1 transition-colors"
                        >
                          <Eye className="w-3 h-3" />
                          <span>View</span>
                        </button>
                        <Link
                          href={`/admin/quotations?bookingId=${b.id}&clientName=${encodeURIComponent(
                            b.fullName
                          )}&clientPhone=${encodeURIComponent(b.phone)}&clientEmail=${encodeURIComponent(
                            b.email
                          )}&eventName=${encodeURIComponent(b.serviceType)}&eventDate=${encodeURIComponent(
                            b.eventDate || ""
                          )}&eventVenue=${encodeURIComponent(b.venue || b.eventLocation || "")}`}
                          className="px-2 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-amber-400 text-[11px] font-semibold flex items-center gap-1 transition-colors border border-zinc-700"
                          title="Generate quotation for this booking"
                        >
                          <FileText className="w-3 h-3" />
                          <span>Quote</span>
                        </Link>
                        <button
                          onClick={() => handleDelete(b.id)}
                          className="p-1 rounded text-[#8c8f94] hover:text-[#d63638] hover:bg-[#13171a] transition-colors"
                          title="Delete booking record"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* ============================================================== */}
      {/* 5. MODAL: DETAILED EVENT BOOKING INSPECTION & MANAGEMENT       */}
      {/* ============================================================== */}
      {selectedBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs">
          <div className="max-w-2xl w-full bg-[#1d2327] border border-[#2c3338] rounded-lg shadow-2xl p-5 sm:p-6 text-xs max-h-[92vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-[#2c3338]">
              <div className="flex items-center gap-2">
                <CalendarCheck className="w-5 h-5 text-amber-400" />
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-bold text-white">Event Booking Details</h3>
                    <span className="font-mono text-xs font-bold text-amber-400 px-2 py-0.5 rounded bg-[#101520] border border-amber-500/30">
                      {selectedBooking.referenceNumber || `UDS-2026-${selectedBooking.id.slice(0, 4).toUpperCase()}`}
                    </span>
                  </div>
                  <span className="text-[10px] text-[#8c8f94]">Database ID: {selectedBooking.id}</span>
                </div>
              </div>
              <button
                onClick={closeDetails}
                className="p-1 text-[#8c8f94] hover:text-white rounded"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Status Workflow Action Bar */}
            <div className="mt-4 p-3 rounded bg-[#101520] border border-[#2c3338]">
              <span className="text-[10px] uppercase font-bold text-[#8c8f94] block mb-2">
                Quick Workflow Transitions
              </span>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => handleUpdate(undefined, "CONTACTED")}
                  disabled={saving}
                  className="px-2.5 py-1 rounded text-xs font-bold bg-sky-500/20 hover:bg-sky-500/30 text-sky-400 border border-sky-500/40 transition-colors"
                >
                  Mark Contacted
                </button>
                <button
                  type="button"
                  onClick={() => handleUpdate(undefined, "QUOTED")}
                  disabled={saving}
                  className="px-2.5 py-1 rounded text-xs font-bold bg-purple-500/20 hover:bg-purple-500/30 text-purple-400 border border-purple-500/40 transition-colors"
                >
                  Mark Quoted
                </button>
                <button
                  type="button"
                  onClick={() => handleUpdate(undefined, "CONFIRMED")}
                  disabled={saving}
                  className="px-2.5 py-1 rounded text-xs font-bold bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 border border-emerald-500/40 transition-colors"
                >
                  Mark Confirmed (Reserve Gear)
                </button>
                <button
                  type="button"
                  onClick={() => handleUpdate(undefined, "COMPLETED")}
                  disabled={saving}
                  className="px-2.5 py-1 rounded text-xs font-bold bg-teal-500/20 hover:bg-teal-500/30 text-teal-400 border border-teal-500/40 transition-colors"
                >
                  Mark Completed
                </button>
                <button
                  type="button"
                  onClick={() => handleUpdate(undefined, "CANCELLED")}
                  disabled={saving}
                  className="px-2.5 py-1 rounded text-xs font-bold bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 transition-colors"
                >
                  Cancel Booking
                </button>
              </div>
            </div>

            {/* Booking Details Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 py-4">
              <div className="bg-[#101520] p-3 rounded border border-[#2c3338]">
                <span className="text-[10px] uppercase font-bold text-[#8c8f94] block">Client Name</span>
                <span className="text-sm font-bold text-white mt-0.5 block">{selectedBooking.fullName}</span>
              </div>

              <div className="bg-[#101520] p-3 rounded border border-[#2c3338]">
                <span className="text-[10px] uppercase font-bold text-[#8c8f94] block">Phone / WhatsApp</span>
                <div className="flex items-center justify-between mt-0.5">
                  <span className="text-sm font-mono text-emerald-400">{selectedBooking.phone}</span>
                  <a
                    href={`https://wa.me/${selectedBooking.phone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
                      `Hello ${selectedBooking.fullName}! Regarding your sound system booking (${selectedBooking.referenceNumber || selectedBooking.id}) with UD Sounds.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded font-bold hover:bg-emerald-500/30 flex items-center gap-1"
                  >
                    <ExternalLink className="w-3 h-3" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>

              <div className="bg-[#101520] p-3 rounded border border-[#2c3338]">
                <span className="text-[10px] uppercase font-bold text-[#8c8f94] block">Email Address</span>
                <span className="text-sm text-zinc-200 mt-0.5 block">{selectedBooking.email}</span>
              </div>

              <div className="bg-[#101520] p-3 rounded border border-[#2c3338]">
                <span className="text-[10px] uppercase font-bold text-[#8c8f94] block">Service Booked</span>
                <span className="text-sm font-semibold text-amber-400 mt-0.5 block">{selectedBooking.serviceType}</span>
              </div>

              <div className="bg-[#101520] p-3 rounded border border-[#2c3338]">
                <span className="text-[10px] uppercase font-bold text-[#8c8f94] block">Event Date & Time</span>
                <span className="text-sm font-mono text-white mt-0.5 block">
                  {selectedBooking.eventDate || "Flexible / Not Specified"}
                  {selectedBooking.startTime && ` (${selectedBooking.startTime} - ${selectedBooking.endTime || ""})`}
                </span>
              </div>

              <div className="bg-[#101520] p-3 rounded border border-[#2c3338]">
                <span className="text-[10px] uppercase font-bold text-[#8c8f94] block">Venue & City</span>
                <span className="text-sm text-zinc-200 mt-0.5 block">
                  {selectedBooking.venue || selectedBooking.eventLocation || "TBD"}, {selectedBooking.city || "Dimapur"}
                </span>
              </div>

              <div className="bg-[#101520] p-3 rounded border border-[#2c3338]">
                <span className="text-[10px] uppercase font-bold text-[#8c8f94] block">Estimated Audience</span>
                <span className="text-sm font-mono text-amber-400 mt-0.5 block">
                  {selectedBooking.estimatedAudience || "Not Specified"}
                </span>
              </div>

              <div className="bg-[#101520] p-3 rounded border border-[#2c3338]">
                <span className="text-[10px] uppercase font-bold text-[#8c8f94] block">Estimated Budget</span>
                <span className="text-sm font-mono text-emerald-400 mt-0.5 block">
                  {selectedBooking.estimatedBudget || "Standard Quote"}
                </span>
              </div>
            </div>

            {/* Client Requirements Message */}
            <div className="bg-[#101520] p-3.5 rounded border border-[#2c3338] mb-4">
              <span className="text-[10px] uppercase font-bold text-[#8c8f94] block mb-1">
                Client Event Requirements & Notes
              </span>
              <p className="text-xs text-white leading-relaxed whitespace-pre-wrap">
                {selectedBooking.message}
              </p>
            </div>

            {/* Quick Link to Quotation Builder */}
            <div className="flex items-center justify-between p-3 rounded bg-zinc-900 border border-amber-500/30 mb-4">
              <div>
                <span className="text-xs font-bold text-white block">Ready to issue a price quote?</span>
                <span className="text-[10px] text-zinc-400 block">Pre-fills this client's name, phone, date, and venue.</span>
              </div>
              <Link
                href={`/admin/quotations?bookingId=${selectedBooking.id}&clientName=${encodeURIComponent(
                  selectedBooking.fullName
                )}&clientPhone=${encodeURIComponent(selectedBooking.phone)}&clientEmail=${encodeURIComponent(
                  selectedBooking.email
                )}&eventName=${encodeURIComponent(selectedBooking.serviceType)}&eventDate=${encodeURIComponent(
                  selectedBooking.eventDate || ""
                )}&eventVenue=${encodeURIComponent(selectedBooking.venue || selectedBooking.eventLocation || "")}`}
                className="px-3 py-1.5 rounded bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-xs flex items-center gap-1.5 transition-colors"
              >
                <FileText className="w-3.5 h-3.5 text-zinc-950" />
                <span>Create Quotation</span>
              </Link>
            </div>

            {/* Update Form */}
            <form onSubmit={(e) => handleUpdate(e)} className="space-y-4 pt-2 border-t border-[#2c3338]">
              <div>
                <label className="block text-[11px] font-bold text-white mb-1.5">
                  Update Booking Status
                </label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full px-3 py-2 bg-[#101520] border border-[#2c3338] rounded text-white text-xs focus:border-[#2271b1] focus:outline-none"
                >
                  <option value="NEW">NEW — Received, awaiting initial contact</option>
                  <option value="CONTACTED">CONTACTED — Client reached on phone/WhatsApp</option>
                  <option value="QUOTED">QUOTED — Quotation generated and delivered</option>
                  <option value="CONFIRMED">CONFIRMED — Advance paid, equipment reserved</option>
                  <option value="COMPLETED">COMPLETED — Event delivered successfully</option>
                  <option value="CANCELLED">CANCELLED — Withdrawn or dates unavailable</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-white mb-1.5">
                  Internal Private Notes (Only visible to admin)
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Record call logs, speaker requirements, custom flight cases, or deposit notes here..."
                  className="w-full px-3 py-2 bg-[#101520] border border-[#2c3338] rounded text-white text-xs focus:border-[#2271b1] focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={closeDetails}
                  className="px-4 py-2 rounded bg-[#101520] hover:bg-[#191e23] text-[#c3c4c7] font-semibold border border-[#2c3338]"
                >
                  Close
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2 rounded bg-[#2271b1] hover:bg-[#135e96] text-white font-bold flex items-center gap-2 shadow"
                >
                  {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
                  <span>Save Booking Details</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}