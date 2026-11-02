"use client";

import React, { useState } from "react";
import {
  Inbox,
  Filter,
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

const statusOptions = ["ALL", "NEW", "IN_REVIEW", "CONTACTED", "COMPLETED", "ARCHIVED"];

export default function EnquiriesClient({ initialEnquiries }: EnquiriesClientProps) {
  const [enquiries, setEnquiries] = useState<Enquiry[]>(initialEnquiries);
  const [filter, setFilter] = useState("ALL");
  const [selectedEnquiry, setSelectedEnquiry] = useState<Enquiry | null>(null);
  const [notes, setNotes] = useState("");
  const [status, setStatus] = useState("NEW");
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const filteredEnquiries = enquiries.filter((e) => {
    if (filter === "ALL") return true;
    return e.status === filter;
  });

  const openDetails = (enq: Enquiry) => {
    setSelectedEnquiry(enq);
    setNotes(enq.adminNotes || "");
    setStatus(enq.status);
  };

  const handleUpdate = async () => {
    if (!selectedEnquiry) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/enquiries/${selectedEnquiry.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status, adminNotes: notes }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      // Update state
      setEnquiries((prev) =>
        prev.map((e) =>
          e.id === selectedEnquiry.id ? { ...e, status, adminNotes: notes } : e
        )
      );
      setSelectedEnquiry((prev) => (prev ? { ...prev, status, adminNotes: notes } : null));
    } catch (err: any) {
      alert("Error updating enquiry: " + err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to permanently delete this enquiry?")) return;
    setDeletingId(id);
    try {
      const res = await fetch(`/api/admin/enquiries/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete enquiry");

      setEnquiries((prev) => prev.filter((e) => e.id !== id));
      if (selectedEnquiry?.id === id) setSelectedEnquiry(null);
    } catch (err: any) {
      alert("Delete failed: " + err.message);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-zinc-900/40 border border-white/5">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-sky-400" />
          <span className="text-xs font-mono uppercase text-zinc-400">Filter By Status:</span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {statusOptions.map((st) => (
            <button
              key={st}
              onClick={() => setFilter(st)}
              className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors ${
                filter === st
                  ? "bg-sky-400 text-zinc-950 font-bold"
                  : "bg-white/5 text-zinc-300 hover:bg-white/10"
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Enquiries Table */}
      <div className="bg-zinc-900/40 border border-white/10 rounded-3xl overflow-hidden shadow-xl">
        {filteredEnquiries.length === 0 ? (
          <div className="py-20 text-center text-zinc-400 text-sm">
            No enquiries match the selected filter ({filter}).
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-zinc-950/60 border-b border-white/10 text-zinc-400 font-mono uppercase">
                  <th className="py-3.5 px-6 font-semibold">Client</th>
                  <th className="py-3.5 px-4 font-semibold">Service Type</th>
                  <th className="py-3.5 px-4 font-semibold">Contact</th>
                  <th className="py-3.5 px-4 font-semibold">Date & Location</th>
                  <th className="py-3.5 px-4 font-semibold">Status</th>
                  <th className="py-3.5 px-6 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredEnquiries.map((enq) => (
                  <tr key={enq.id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-4 px-6 font-semibold text-white">
                      <div>{enq.fullName}</div>
                      <div className="text-[11px] text-zinc-500 font-normal">{enq.email}</div>
                    </td>
                    <td className="py-4 px-4 text-zinc-300 font-medium">
                      <span className="max-w-[220px] truncate block">{enq.serviceType}</span>
                    </td>
                    <td className="py-4 px-4 text-zinc-300 font-mono">{enq.phone}</td>
                    <td className="py-4 px-4 text-zinc-400">
                      <div>{enq.eventDate || "Date TBD"}</div>
                      <div className="text-[11px] text-zinc-500">{enq.eventLocation || "—"}</div>
                    </td>
                    <td className="py-4 px-4">
                      <span
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          enq.status === "NEW"
                            ? "bg-sky-500/20 text-sky-400 border border-sky-500/30"
                            : enq.status === "CONTACTED"
                            ? "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                            : enq.status === "COMPLETED"
                            ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                            : "bg-zinc-800 text-zinc-400"
                        }`}
                      >
                        {enq.status}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right space-x-2">
                      <button
                        onClick={() => openDetails(enq)}
                        className="px-3 py-1.5 rounded-lg bg-sky-500/10 hover:bg-sky-500/20 text-sky-400 border border-sky-500/20 transition-colors"
                      >
                        Details
                      </button>
                      <button
                        onClick={() => handleDelete(enq.id)}
                        disabled={deletingId === enq.id}
                        className="px-2.5 py-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 transition-colors disabled:opacity-50"
                        title="Delete Enquiry"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Details Modal */}
      {selectedEnquiry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="relative w-full max-w-2xl bg-zinc-900 border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedEnquiry(null)}
              className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-1">
              <span className="text-[11px] font-mono text-zinc-500 uppercase">
                ID: {selectedEnquiry.id}
              </span>
            </div>
            <h2 className="text-xl font-black text-white">{selectedEnquiry.fullName}</h2>
            <p className="text-xs text-sky-400 font-semibold">{selectedEnquiry.serviceType}</p>

            {/* Info Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 my-6 p-4 rounded-2xl bg-zinc-950 border border-white/5 text-xs">
              <div>
                <span className="text-zinc-500 block mb-0.5">Phone / WhatsApp</span>
                <span className="text-white font-mono">{selectedEnquiry.phone}</span>
              </div>
              <div>
                <span className="text-zinc-500 block mb-0.5">Email Address</span>
                <span className="text-white">{selectedEnquiry.email}</span>
              </div>
              <div>
                <span className="text-zinc-500 block mb-0.5">Budget</span>
                <span className="text-white">{selectedEnquiry.estimatedBudget || "Not specified"}</span>
              </div>
              <div>
                <span className="text-zinc-500 block mb-0.5">Event Date</span>
                <span className="text-white">{selectedEnquiry.eventDate || "Flexible"}</span>
              </div>
              <div>
                <span className="text-zinc-500 block mb-0.5">Venue / City</span>
                <span className="text-white">{selectedEnquiry.eventLocation || "Not specified"}</span>
              </div>
              <div>
                <span className="text-zinc-500 block mb-0.5">Received Date</span>
                <span className="text-white font-mono">
                  {new Date(selectedEnquiry.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>

            {/* Client Message */}
            <div className="mb-6">
              <label className="block text-xs font-mono uppercase text-zinc-400 mb-2">
                Client Requirements / Message
              </label>
              <div className="p-4 rounded-xl bg-zinc-950 border border-white/5 text-xs text-zinc-200 leading-relaxed whitespace-pre-wrap">
                {selectedEnquiry.message}
              </div>
            </div>

            {/* Status & Internal Notes Editor */}
            <div className="space-y-4 pt-4 border-t border-white/10">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="w-full sm:w-1/2">
                  <label className="block text-xs font-mono uppercase text-zinc-400 mb-2">
                    Enquiry Status
                  </label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-zinc-950 border border-white/10 text-xs text-white focus:outline-none focus:border-sky-400"
                  >
                    <option value="NEW">NEW - Awaiting Initial Contact</option>
                    <option value="IN_REVIEW">IN_REVIEW - Inspecting Gear & Venue</option>
                    <option value="CONTACTED">CONTACTED - Reached Out via Phone/WA</option>
                    <option value="COMPLETED">COMPLETED - Confirmed & Scheduled</option>
                    <option value="ARCHIVED">ARCHIVED - Closed / Passed</option>
                  </select>
                </div>

                <div className="sm:self-end">
                  <button
                    onClick={handleUpdate}
                    disabled={saving}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-zinc-950 bg-sky-400 hover:bg-sky-300 transition-all disabled:opacity-50"
                  >
                    {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                    <span>Save Status & Notes</span>
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-zinc-400 mb-2">
                  Internal Admin Notes
                </label>
                <textarea
                  rows={3}
                  placeholder="Record quotes provided, telephone notes, equipment availability..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full p-3 rounded-xl bg-zinc-950 border border-white/10 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-sky-400"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
