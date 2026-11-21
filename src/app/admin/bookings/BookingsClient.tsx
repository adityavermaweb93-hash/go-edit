"use client";

import React, { useState } from "react";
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
} from "lucide-react";

export interface Booking {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  serviceType: string;
  eventDate: string | null;
  eventLocation: string | null;
  estimatedBudget: string | null;
  message: string;
  status: string;
  adminNotes: string | null;
  ipAddress: string | null;
  createdAt: string;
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
    const matchesSearch =
      b.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.phone.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (b.eventLocation && b.eventLocation.toLowerCase().includes(searchQuery.toLowerCase())) ||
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

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedBooking) return;

    setSaving(true);
    try {
      const res = await fetch(`/api/admin/bookings/${selectedBooking.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status, adminNotes: notes }),
      });

      const data = await res.json();
      const updated = data.booking || data.enquiry;
      setBookings(bookings.map((b) => (b.id === updated.id ? updated : b)));
      setSelectedBooking(updated);
      alert("Booking status updated successfully!");
    } catch (err) {
      console.error("Update failed", err);
      alert("Failed to update booking status.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this event booking record?")) return;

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
  const reviewCount = bookings.filter((b) => b.status === "IN_REVIEW").length;
  const contactedCount = bookings.filter((b) => b.status === "CONTACTED").length;
  const completedCount = bookings.filter((b) => b.status === "COMPLETED").length;

  return (
    <div className="space-y-5 text-[#c3c4c7] text-xs">
      {/* ============================================================== */}
      {/* 1. TOP STATS BANNER: HOW MANY PEOPLE HAVE BOOKED EVENTS        */}
      {/* ============================================================== */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        {/* Card 1: Total Bookings */}
        <div className="bg-[#1d2327] border border-[#2c3338] rounded p-3.5 sm:p-4 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#8c8f94] block">
              Total People Booked
            </span>
            <span className="text-2xl sm:text-3xl font-black text-white mt-0.5 block">
              {totalCount}
            </span>
            <span className="text-[10px] text-emerald-400 mt-0.5 block">
              All Event Inquiries
            </span>
          </div>
          <div className="w-10 h-10 rounded-full bg-[#2271b1]/20 border border-[#2271b1]/40 flex items-center justify-center text-[#72aee6]">
            <CalendarCheck className="w-5 h-5" />
          </div>
        </div>

        {/* Card 2: New / Pending Action */}
        <div
          onClick={() => setFilter("NEW")}
          className={`cursor-pointer bg-[#1d2327] border rounded p-3.5 sm:p-4 shadow-sm flex items-center justify-between transition-colors ${
            filter === "NEW" ? "border-amber-500 bg-[#242b31]" : "border-[#2c3338] hover:border-[#3c434a]"
          }`}
        >
          <div>
            <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#8c8f94] block">
              Pending Follow-Up
            </span>
            <span className="text-2xl sm:text-3xl font-black text-amber-400 mt-0.5 block">
              {newCount}
            </span>
            <span className="text-[10px] text-zinc-400 mt-0.5 block">
              Needs Contact
            </span>
          </div>
          <div className="w-10 h-10 rounded-full bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
            <Clock className="w-5 h-5" />
          </div>
        </div>

        {/* Card 3: Contacted / Confirmed */}
        <div
          onClick={() => setFilter("CONTACTED")}
          className={`cursor-pointer bg-[#1d2327] border rounded p-3.5 sm:p-4 shadow-sm flex items-center justify-between transition-colors ${
            filter === "CONTACTED" ? "border-[#2271b1] bg-[#242b31]" : "border-[#2c3338] hover:border-[#3c434a]"
          }`}
        >
          <div>
            <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#8c8f94] block">
              Confirmed / In Talk
            </span>
            <span className="text-2xl sm:text-3xl font-black text-[#72aee6] mt-0.5 block">
              {contactedCount}
            </span>
            <span className="text-[10px] text-zinc-400 mt-0.5 block">
              Quotes In Progress
            </span>
          </div>
          <div className="w-10 h-10 rounded-full bg-[#2271b1]/20 border border-[#2271b1]/40 flex items-center justify-center text-[#72aee6]">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </div>

        {/* Card 4: Completed */}
        <div
          onClick={() => setFilter("COMPLETED")}
          className={`cursor-pointer bg-[#1d2327] border rounded p-3.5 sm:p-4 shadow-sm flex items-center justify-between transition-colors ${
            filter === "COMPLETED" ? "border-emerald-500 bg-[#242b31]" : "border-[#2c3338] hover:border-[#3c434a]"
          }`}
        >
          <div>
            <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#8c8f94] block">
              Completed Events
            </span>
            <span className="text-2xl sm:text-3xl font-black text-emerald-400 mt-0.5 block">
              {completedCount}
            </span>
            <span className="text-[10px] text-zinc-400 mt-0.5 block">
              Successfully Delivered
            </span>
          </div>
          <div className="w-10 h-10 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
            <Sparkles className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* ============================================================== */}
      {/* 2. WORDPRESS STYLE SUB-NAV STATUS TABS                         */}
      {/* ============================================================== */}
      <div className="flex flex-wrap items-center gap-1.5 pt-2 text-xs border-b border-[#2c3338] pb-2">
        <button
          onClick={() => setFilter("ALL")}
          className={`px-2 py-0.5 rounded text-xs transition-colors ${
            filter === "ALL"
              ? "font-bold text-[#72aee6] border-b-2 border-[#2271b1] -mb-[9px] pb-2"
              : "text-[#c3c4c7] hover:text-[#72aee6]"
          }`}
        >
          All Bookings ({totalCount})
        </button>
        <span className="text-[#8c8f94]">•</span>
        <button
          onClick={() => setFilter("NEW")}
          className={`px-2 py-0.5 rounded text-xs transition-colors ${
            filter === "NEW"
              ? "font-bold text-amber-400 border-b-2 border-amber-500 -mb-[9px] pb-2"
              : "text-[#c3c4c7] hover:text-amber-400"
          }`}
        >
          Pending Review ({newCount})
        </button>
        <span className="text-[#8c8f94]">•</span>
        <button
          onClick={() => setFilter("IN_REVIEW")}
          className={`px-2 py-0.5 rounded text-xs transition-colors ${
            filter === "IN_REVIEW"
              ? "font-bold text-[#72aee6] border-b-2 border-[#2271b1] -mb-[9px] pb-2"
              : "text-[#c3c4c7] hover:text-[#72aee6]"
          }`}
        >
          In Review ({reviewCount})
        </button>
        <span className="text-[#8c8f94]">•</span>
        <button
          onClick={() => setFilter("CONTACTED")}
          className={`px-2 py-0.5 rounded text-xs transition-colors ${
            filter === "CONTACTED"
              ? "font-bold text-emerald-400 border-b-2 border-emerald-500 -mb-[9px] pb-2"
              : "text-[#c3c4c7] hover:text-emerald-400"
          }`}
        >
          Contacted / Confirmed ({contactedCount})
        </button>
        <span className="text-[#8c8f94]">•</span>
        <button
          onClick={() => setFilter("COMPLETED")}
          className={`px-2 py-0.5 rounded text-xs transition-colors ${
            filter === "COMPLETED"
              ? "font-bold text-emerald-400 border-b-2 border-emerald-500 -mb-[9px] pb-2"
              : "text-[#c3c4c7] hover:text-emerald-400"
          }`}
        >
          Completed ({completedCount})
        </button>
      </div>

      {/* ============================================================== */}
      {/* 3. SEARCH & FILTERS BAR                                        */}
      {/* ============================================================== */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-1">
        <div className="relative flex-1 max-w-md">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#8c8f94]" />
          <input
            type="text"
            placeholder="Search bookings by name, phone, city, or event..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 bg-[#101520] border border-[#2c3338] rounded text-white text-xs focus:border-[#2271b1] focus:outline-none"
          />
        </div>

        <div className="text-right text-[11px] text-[#8c8f94]">
          Showing <strong>{filteredBookings.length}</strong> of {totalCount} bookings
        </div>
      </div>

      {/* ============================================================== */}
      {/* 4. WORDPRESS DATA TABLE                                        */}
      {/* ============================================================== */}
      <div className="bg-[#1d2327] border border-[#2c3338] rounded shadow-sm overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#191e23] border-b border-[#2c3338] text-[11px] font-bold text-white uppercase tracking-wider select-none">
              <th className="py-2.5 px-3">Client / Contact</th>
              <th className="py-2.5 px-3">Service & Event Details</th>
              <th className="py-2.5 px-3">Date & Venue</th>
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

                return (
                  <tr
                    key={b.id}
                    className="hover:bg-[#13171a] transition-colors group cursor-pointer"
                    onClick={() => openDetails(b)}
                  >
                    {/* Client Name & Quick Contact */}
                    <td className="py-3 px-3 align-top">
                      <div className="font-bold text-white text-[13px] group-hover:text-[#72aee6] transition-colors flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-[#8c8f94]" />
                        <span>{b.fullName}</span>
                      </div>
                      <div className="text-[11px] text-[#8c8f94] flex items-center gap-1.5 mt-1">
                        <Phone className="w-3 h-3 text-emerald-400" />
                        <span className="font-mono">{b.phone}</span>
                      </div>
                      <div className="text-[11px] text-[#8c8f94] flex items-center gap-1.5 mt-0.5">
                        <Mail className="w-3 h-3 text-zinc-500" />
                        <span>{b.email}</span>
                      </div>

                      {/* Direct WhatsApp Callout Pill */}
                      {phoneClean && (
                        <div className="mt-2" onClick={(e) => e.stopPropagation()}>
                          <a
                            href={`https://wa.me/${phoneClean}?text=${encodeURIComponent(
                              `Hello ${b.fullName}! This is UD Sounds regarding your event booking for ${b.serviceType}.`
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 text-[10px] font-semibold transition-colors"
                          >
                            <Phone className="w-2.5 h-2.5" />
                            <span>WhatsApp Client</span>
                          </a>
                        </div>
                      )}
                    </td>

                    {/* Service & Event Details */}
                    <td className="py-3 px-3 align-top max-w-xs">
                      <span className="inline-block font-semibold text-white text-xs mb-1 px-1.5 py-0.5 rounded bg-[#101520] border border-[#2c3338]">
                        {b.serviceType}
                      </span>
                      <p className="text-[11px] text-[#a7aaad] line-clamp-2 leading-relaxed">
                        {b.message}
                      </p>
                    </td>

                    {/* Event Date & Venue */}
                    <td className="py-3 px-3 align-top">
                      <div className="flex items-center gap-1.5 text-amber-400 font-mono text-xs font-bold">
                        <Calendar className="w-3.5 h-3.5 shrink-0" />
                        <span>{b.eventDate || "Date Flexible"}</span>
                      </div>
                      <div className="flex items-center gap-1 text-[11px] text-[#8c8f94] mt-1">
                        <MapPin className="w-3 h-3 text-[#c3c4c7] shrink-0" />
                        <span>{b.eventLocation || "Nagaland"}</span>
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
                            : b.status === "IN_REVIEW"
                            ? "bg-purple-500/15 text-purple-400 border border-purple-500/30"
                            : b.status === "CONTACTED"
                            ? "bg-[#2271b1]/20 text-[#72aee6] border border-[#2271b1]/40"
                            : "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                        }`}
                      >
                        {b.status === "NEW" && "Pending Review"}
                        {b.status === "IN_REVIEW" && "In Review"}
                        {b.status === "CONTACTED" && "Confirmed"}
                        {b.status === "COMPLETED" && "Delivered"}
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
          <div className="max-w-2xl w-full bg-[#1d2327] border border-[#2c3338] rounded-lg shadow-2xl p-5 sm:p-6 text-xs max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-[#2c3338]">
              <div className="flex items-center gap-2">
                <CalendarCheck className="w-5 h-5 text-amber-400" />
                <div>
                  <h3 className="text-base font-bold text-white">Event Booking Details</h3>
                  <span className="text-[10px] text-[#8c8f94]">Ref ID: {selectedBooking.id}</span>
                </div>
              </div>
              <button
                onClick={closeDetails}
                className="p-1 text-[#8c8f94] hover:text-white rounded"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4">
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
                      `Hello ${selectedBooking.fullName}! Regarding your sound system booking with UD Sounds.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded font-bold hover:bg-emerald-500/30"
                  >
                    Open WhatsApp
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
                <span className="text-[10px] uppercase font-bold text-[#8c8f94] block">Event Date</span>
                <span className="text-sm font-mono text-white mt-0.5 block">{selectedBooking.eventDate || "Flexible / Not Specified"}</span>
              </div>

              <div className="bg-[#101520] p-3 rounded border border-[#2c3338]">
                <span className="text-[10px] uppercase font-bold text-[#8c8f94] block">Venue & City</span>
                <span className="text-sm text-zinc-200 mt-0.5 block">{selectedBooking.eventLocation || "Nagaland"}</span>
              </div>

              <div className="bg-[#101520] p-3 rounded border border-[#2c3338] sm:col-span-2">
                <span className="text-[10px] uppercase font-bold text-[#8c8f94] block">Estimated Budget</span>
                <span className="text-sm font-mono text-emerald-400 mt-0.5 block">{selectedBooking.estimatedBudget || "Not Decided Yet"}</span>
              </div>
            </div>

            <div className="bg-[#101520] p-3.5 rounded border border-[#2c3338] mb-4">
              <span className="text-[10px] uppercase font-bold text-[#8c8f94] block mb-1">
                Client Event Requirements & Notes
              </span>
              <p className="text-xs text-white leading-relaxed whitespace-pre-wrap">
                {selectedBooking.message}
              </p>
            </div>

            <form onSubmit={handleUpdate} className="space-y-4 pt-2 border-t border-[#2c3338]">
              <div>
                <label className="block text-[11px] font-bold text-white mb-1.5">
                  Update Booking Status
                </label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full px-3 py-2 bg-[#101520] border border-[#2c3338] rounded text-white text-xs focus:border-[#2271b1] focus:outline-none"
                >
                  <option value="NEW">Pending Review (Waiting for response)</option>
                  <option value="IN_REVIEW">In Review (Checking gear & date availability)</option>
                  <option value="CONTACTED">Confirmed (Spoke with client / deposit discussed)</option>
                  <option value="COMPLETED">Completed (Event successfully produced)</option>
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
                  placeholder="Record call logs, speaker requirements, custom cables, or deposit notes here..."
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
                  <span>Save Booking Status</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
