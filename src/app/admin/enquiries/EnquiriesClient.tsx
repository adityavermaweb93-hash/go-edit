"use client";

import React, { useState } from "react";
import {
  Inbox,
  CheckCircle2,
  Clock,
  Phone,
  Mail,
  Calendar,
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
} from "lucide-react";

interface Enquiry {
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

interface EnquiriesClientProps {
  initialEnquiries: Enquiry[];
}

export default function EnquiriesClient({ initialEnquiries }: EnquiriesClientProps) {
  const [enquiries, setEnquiries] = useState<Enquiry[]>(initialEnquiries);
  const [filter, setFilter] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedEnquiry, setSelectedEnquiry] = useState<Enquiry | null>(null);
  const [notes, setNotes] = useState("");
  const [status, setStatus] = useState("NEW");
  const [saving, setSaving] = useState(false);

  const filteredEnquiries = enquiries.filter((e) => {
    const matchesFilter = filter === "ALL" ? true : e.status === filter;
    const matchesSearch =
      e.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.serviceType.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.message.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const openDetails = (enq: Enquiry) => {
    setSelectedEnquiry(enq);
    setNotes(enq.adminNotes || "");
    setStatus(enq.status);
  };

  const closeDetails = () => {
    setSelectedEnquiry(null);
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEnquiry) return;

    setSaving(true);
    try {
      const res = await fetch(`/api/admin/enquiries/${selectedEnquiry.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status, adminNotes: notes }),
      });

      const updated = await res.json();
      setEnquiries(enquiries.map((e) => (e.id === updated.id ? updated : e)));
      setSelectedEnquiry(updated);
      alert("Enquiry status updated successfully!");
    } catch (err) {
      console.error("Update failed", err);
      alert("Failed to update status.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to move this enquiry to Trash?")) return;

    try {
      await fetch(`/api/admin/enquiries/${id}`, { method: "DELETE" });
      setEnquiries(enquiries.filter((e) => e.id !== id));
      if (selectedEnquiry?.id === id) closeDetails();
    } catch (err) {
      console.error("Delete failed", err);
    }
  };

  const newCount = enquiries.filter((e) => e.status === "NEW").length;
  const contactedCount = enquiries.filter((e) => e.status === "CONTACTED").length;
  const completedCount = enquiries.filter((e) => e.status === "COMPLETED").length;

  return (
    <div className="space-y-4 text-[#c3c4c7] text-xs">
      {/* ============================================================== */}
      {/* 1. WORDPRESS HEADER                                            */}
      {/* ============================================================== */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-[#2c3338]">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Leads & Enquiries</h1>
          <p className="text-[11px] text-[#8c8f94] mt-0.5">
            Manage incoming live sound quote requests, workshop bookings, and church sound consultations.
          </p>
        </div>

        {/* Search */}
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <div className="relative w-full sm:w-auto">
            <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Enquiries..."
              className="pl-8 pr-3 py-1.5 sm:py-1 bg-[#101520] border border-[#2c3338] rounded text-white text-xs focus:border-[#2271b1] focus:outline-none w-full sm:w-60"
            />
          </div>
        </div>
      </div>

      {/* ============================================================== */}
      {/* 2. STATUS TABS (WORDPRESS EDIT-COMMENTS STYLE)                  */}
      {/* ============================================================== */}
      <div className="flex flex-wrap items-center gap-2 text-xs border-b border-[#2c3338] pb-2 text-[#8c8f94]">
        <button
          onClick={() => setFilter("ALL")}
          className={`hover:text-[#72aee6] ${filter === "ALL" ? "text-white font-bold" : ""}`}
        >
          All <span className="opacity-60">({enquiries.length})</span>
        </button>
        <span>|</span>
        <button
          onClick={() => setFilter("NEW")}
          className={`hover:text-[#72aee6] ${filter === "NEW" ? "text-white font-bold" : ""}`}
        >
          New Leads <span className="opacity-60">({newCount})</span>
        </button>
        <span>|</span>
        <button
          onClick={() => setFilter("CONTACTED")}
          className={`hover:text-[#72aee6] ${filter === "CONTACTED" ? "text-white font-bold" : ""}`}
        >
          Contacted <span className="opacity-60">({contactedCount})</span>
        </button>
        <span>|</span>
        <button
          onClick={() => setFilter("COMPLETED")}
          className={`hover:text-[#72aee6] ${filter === "COMPLETED" ? "text-white font-bold" : ""}`}
        >
          Completed <span className="opacity-60">({completedCount})</span>
        </button>
      </div>

      {/* ============================================================== */}
      {/* 3. WORDPRESS TABLE LIST VIEW                                   */}
      {/* ============================================================== */}
      <div className="bg-[#1d2327] border border-[#2c3338] rounded shadow-sm overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-[#2c3338] bg-[#161a1d] text-[#c3c4c7] font-bold">
              <th className="py-2.5 px-3 w-8">
                <input type="checkbox" className="accent-[#2271b1]" />
              </th>
              <th className="py-2.5 px-3">Lead / Client</th>
              <th className="py-2.5 px-3">Requested Service</th>
              <th className="py-2.5 px-3 hidden md:table-cell">Event Date & Location</th>
              <th className="py-2.5 px-3 text-center w-28">Status</th>
              <th className="py-2.5 px-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#2c3338]">
            {filteredEnquiries.length > 0 ? (
              filteredEnquiries.map((enq) => (
                <tr key={enq.id} className="group hover:bg-[#161c28] transition-colors">
                  <td className="py-3 px-3">
                    <input type="checkbox" className="accent-[#2271b1]" />
                  </td>

                  <td className="py-3 px-3">
                    <div>
                      <button
                        onClick={() => openDetails(enq)}
                        className="font-bold text-white hover:text-[#72aee6] text-left"
                      >
                        {enq.fullName}
                      </button>
                      <div className="text-[11px] text-[#8c8f94] flex flex-col gap-0.5 mt-0.5">
                        <span className="text-[#72aee6]">{enq.email}</span>
                        <span>{enq.phone}</span>
                      </div>

                      {/* Hover Actions */}
                      <div className="flex items-center gap-2 text-[10px] text-[#8c8f94] mt-1 opacity-80 group-hover:opacity-100">
                        <button
                          onClick={() => openDetails(enq)}
                          className="text-[#72aee6] hover:underline"
                        >
                          Review & Notes
                        </button>
                        <span>|</span>
                        <button
                          onClick={() => handleDelete(enq.id)}
                          className="text-[#d63638] hover:underline"
                        >
                          Trash
                        </button>
                      </div>
                    </div>
                  </td>

                  <td className="py-3 px-3">
                    <span className="font-semibold text-zinc-200 block">{enq.serviceType}</span>
                    <p className="text-[11px] text-[#8c8f94] line-clamp-1 italic mt-0.5 max-w-xs">
                      &quot;{enq.message}&quot;
                    </p>
                  </td>

                  <td className="py-3 px-3 hidden md:table-cell text-[11px] text-zinc-300">
                    <div>{enq.eventDate || "Date TBD"}</div>
                    <div className="text-[#8c8f94]">{enq.eventLocation || "Nagaland"}</div>
                  </td>

                  <td className="py-3 px-3 text-center">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        enq.status === "NEW"
                          ? "bg-red-500/20 text-red-300 border border-red-500/30"
                          : enq.status === "CONTACTED"
                          ? "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                          : "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                      }`}
                    >
                      {enq.status}
                    </span>
                  </td>

                  <td className="py-3 px-3 text-right">
                    <button
                      onClick={() => openDetails(enq)}
                      className="px-2.5 py-1 rounded bg-[#2c3338] hover:bg-[#3c434a] text-white text-xs font-semibold transition-colors"
                    >
                      Inspect
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="py-8 text-center text-[#8c8f94]">
                  No inquiries found matching this criteria.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* ============================================================== */}
      {/* 4. MODAL / INSPECT DRAWER (WORDPRESS COMMENT / ORDER DETAIL)   */}
      {/* ============================================================== */}
      {selectedEnquiry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
          <div className="w-full max-w-2xl bg-[#1d2327] border border-[#2c3338] rounded-lg shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            {/* Modal Header */}
            <div className="px-5 py-3.5 bg-[#161a1d] border-b border-[#2c3338] flex items-center justify-between">
              <h3 className="font-bold text-white text-sm">
                Enquiry Details: {selectedEnquiry.fullName}
              </h3>
              <button
                onClick={closeDetails}
                className="text-[#8c8f94] hover:text-white p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Content */}
            <form onSubmit={handleUpdate} className="p-4 sm:p-6 space-y-4 overflow-y-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 p-3.5 sm:p-4 rounded bg-[#101520] border border-[#2c3338] text-xs">
                <div>
                  <span className="text-[#8c8f94] block">Client Name:</span>
                  <strong className="text-white text-sm">{selectedEnquiry.fullName}</strong>
                </div>
                <div>
                  <span className="text-[#8c8f94] block">Requested Service:</span>
                  <strong className="text-amber-400 text-sm">{selectedEnquiry.serviceType}</strong>
                </div>
                <div>
                  <span className="text-[#8c8f94] block">Email:</span>
                  <a href={`mailto:${selectedEnquiry.email}`} className="text-[#72aee6] hover:underline">
                    {selectedEnquiry.email}
                  </a>
                </div>
                <div>
                  <span className="text-[#8c8f94] block">Phone / WhatsApp:</span>
                  <a href={`tel:${selectedEnquiry.phone}`} className="text-white hover:underline">
                    {selectedEnquiry.phone}
                  </a>
                </div>
                <div>
                  <span className="text-[#8c8f94] block">Event Date:</span>
                  <span className="text-zinc-300">{selectedEnquiry.eventDate || "Not specified"}</span>
                </div>
                <div>
                  <span className="text-[#8c8f94] block">Event Location:</span>
                  <span className="text-zinc-300">{selectedEnquiry.eventLocation || "Not specified"}</span>
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block text-xs font-bold text-white mb-1">
                  Client Requirements & Message:
                </label>
                <div className="p-3 bg-[#101520] border border-[#2c3338] rounded text-xs text-zinc-300 leading-relaxed">
                  {selectedEnquiry.message}
                </div>
              </div>

              {/* Status Selector */}
              <div>
                <label className="block text-xs font-bold text-white mb-1">
                  Enquiry Status:
                </label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full px-3 py-1.5 bg-[#101520] border border-[#2c3338] rounded text-white text-xs focus:border-[#2271b1] focus:outline-none"
                >
                  <option value="NEW">NEW — Unprocessed Lead</option>
                  <option value="CONTACTED">CONTACTED — Reached out via Phone/WhatsApp</option>
                  <option value="COMPLETED">COMPLETED — Booked / Fulfilled</option>
                  <option value="ARCHIVED">ARCHIVED — Closed</option>
                </select>
              </div>

              {/* Internal Notes */}
              <div>
                <label className="block text-xs font-bold text-white mb-1">
                  Internal Administrative Notes:
                </label>
                <textarea
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Record quote amounts given, confirmed gear specifications, or follow-up notes..."
                  className="w-full px-3 py-2 bg-[#101520] border border-[#2c3338] rounded text-white text-xs focus:border-[#2271b1] focus:outline-none"
                />
              </div>

              {/* Footer Actions */}
              <div className="pt-3 border-t border-[#2c3338] flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => handleDelete(selectedEnquiry.id)}
                  className="text-xs text-[#d63638] hover:underline"
                >
                  Move to Trash
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={closeDetails}
                    className="px-3 py-1.5 bg-[#2c3338] hover:bg-[#3c434a] text-white text-xs rounded"
                  >
                    Close
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="px-4 py-1.5 bg-[#2271b1] hover:bg-[#135e96] text-white text-xs font-bold rounded shadow-sm disabled:opacity-50"
                  >
                    {saving ? "Saving..." : "Save Changes"}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
