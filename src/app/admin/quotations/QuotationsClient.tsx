"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import {
  FileText,
  Plus,
  Search,
  Trash2,
  Printer,
  Phone,
  Mail,
  Calendar,
  MapPin,
  CheckCircle2,
  AlertCircle,
  Eye,
  X,
  Send,
  Save,
  Loader2,
  ArrowRight,
  Receipt,
  Download,
  ExternalLink,
} from "lucide-react";
import { QuotationRecord, EquipmentItem } from "@/lib/contentStore";

interface QuotationsClientProps {
  initialQuotations: QuotationRecord[];
  equipmentList: EquipmentItem[];
}

export default function QuotationsClient({
  initialQuotations,
  equipmentList,
}: QuotationsClientProps) {
  const searchParams = useSearchParams();
  const [quotations, setQuotations] = useState<QuotationRecord[]>(initialQuotations);
  const [filter, setFilter] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");

  // Create Modal / Drawer state
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  // Print / View Quotation state
  const [printQuotation, setPrintQuotation] = useState<QuotationRecord | null>(null);

  // Form state
  const [formData, setFormData] = useState({
    bookingId: "",
    clientName: "",
    clientPhone: "",
    clientEmail: "",
    eventName: "Live Concert Sound Setup",
    eventDate: "",
    eventVenue: "",
    discount: 0,
    transportFee: 3000,
    technicianFee: 5000,
    taxRate: 0,
    terms:
      "1. 50% advance booking deposit required to lock dates and reserve equipment.\n2. Balance 50% payable upon system handover at soundcheck.\n3. Continuous, stabilized 3-phase power supply or generator is the responsibility of event organizers.\n4. Safe, weatherproof overnight staging/storage must be provided for multi-day events.",
    notes: "",
    items: [
      {
        itemType: "EQUIPMENT",
        description: "Yamaha TF3 24-Channel Digital Mixing Console",
        quantity: 1,
        unitPrice: 8500,
      },
      {
        itemType: "EQUIPMENT",
        description: "JBL VRX932LAP Active Line Array Speakers",
        quantity: 4,
        unitPrice: 4000,
      },
      {
        itemType: "EQUIPMENT",
        description: "JBL VRX918SP 18\" Powered Flyable Subwoofers",
        quantity: 2,
        unitPrice: 3500,
      },
    ],
  });

  // Check URL params to prefill from booking
  useEffect(() => {
    if (searchParams.get("new") === "true") {
      setIsCreateOpen(true);
    }
    const bId = searchParams.get("bookingId");
    if (bId) {
      setFormData((prev) => ({
        ...prev,
        bookingId: bId,
        clientName: searchParams.get("clientName") || prev.clientName,
        clientPhone: searchParams.get("clientPhone") || prev.clientPhone,
        clientEmail: searchParams.get("clientEmail") || prev.clientEmail,
        eventName: searchParams.get("eventName") || prev.eventName,
        eventDate: searchParams.get("eventDate") || prev.eventDate,
        eventVenue: searchParams.get("eventVenue") || prev.eventVenue,
      }));
      setIsCreateOpen(true);
    }
  }, [searchParams]);

  // Live item computations
  const subtotal = formData.items.reduce(
    (sum, item) => sum + (Number(item.quantity) || 0) * (Number(item.unitPrice) || 0),
    0
  );
  const discountVal = Number(formData.discount) || 0;
  const transportVal = Number(formData.transportFee) || 0;
  const techVal = Number(formData.technicianFee) || 0;
  const taxable = subtotal - discountVal + transportVal + techVal;
  const taxAmount = (taxable * (Number(formData.taxRate) || 0)) / 100;
  const grandTotal = taxable + taxAmount;

  const addItem = (desc: string = "", price: number = 0, type: string = "EQUIPMENT") => {
    setFormData({
      ...formData,
      items: [
        ...formData.items,
        { itemType: type, description: desc, quantity: 1, unitPrice: price },
      ],
    });
  };

  const removeItem = (index: number) => {
    if (formData.items.length <= 1) return;
    setFormData({
      ...formData,
      items: formData.items.filter((_, idx) => idx !== index),
    });
  };

  const updateItem = (index: number, field: string, value: any) => {
    const updated = [...formData.items];
    (updated[index] as any)[field] = value;
    setFormData({ ...formData, items: updated });
  };

  const handleCreateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const res = await fetch("/api/admin/quotations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          subtotal,
          discount: discountVal,
          transportFee: transportVal,
          technicianFee: techVal,
          taxRate: Number(formData.taxRate) || 0,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to create quotation");

      setQuotations([data.quotation, ...quotations]);
      setIsCreateOpen(false);
      setPrintQuotation(data.quotation);
    } catch (err: any) {
      alert(err.message || "Failed to create quotation");
    } finally {
      setSaving(false);
    }
  };

  const handleStatusChange = async (id: string, status: string) => {
    try {
      await fetch(`/api/admin/quotations/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      setQuotations(quotations.map((q) => (q.id === id ? { ...q, status } : q)));
      if (printQuotation?.id === id) {
        setPrintQuotation({ ...printQuotation, status });
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this quotation?")) return;
    try {
      await fetch(`/api/admin/quotations/${id}`, { method: "DELETE" });
      setQuotations(quotations.filter((q) => q.id !== id));
      if (printQuotation?.id === id) setPrintQuotation(null);
    } catch (e) {
      console.error(e);
    }
  };

  const handleConvertToInvoice = async (q: QuotationRecord) => {
    if (!confirm(`Convert Quotation ${q.quotationNumber} into an official Invoice?`)) return;

    try {
      const res = await fetch("/api/admin/invoices", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          quotationId: q.id,
          bookingId: q.bookingId,
          customerId: q.customerId,
          clientName: q.clientName,
          clientPhone: q.clientPhone,
          clientEmail: q.clientEmail,
          totalAmount: q.totalAmount,
          notes: `Generated from accepted quotation ${q.quotationNumber} (${q.eventName || "Event"})`,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to generate invoice");

      alert(`Invoice ${data.invoice.invoiceNumber} successfully created!`);
      window.location.href = "/admin/invoices";
    } catch (err: any) {
      alert(err.message || "Error generating invoice");
    }
  };

  const filtered = quotations.filter((q) => {
    const matchesFilter = filter === "ALL" ? true : q.status === filter;
    const s = searchQuery.toLowerCase();
    const matchesSearch =
      q.quotationNumber.toLowerCase().includes(s) ||
      q.clientName.toLowerCase().includes(s) ||
      q.clientPhone.toLowerCase().includes(s) ||
      (q.eventName && q.eventName.toLowerCase().includes(s));
    return matchesFilter && matchesSearch;
  });

  const totalValue = quotations.reduce((acc, q) => acc + q.totalAmount, 0);
  const acceptedValue = quotations
    .filter((q) => q.status === "ACCEPTED")
    .reduce((acc, q) => acc + q.totalAmount, 0);

  return (
    <div className="space-y-5 text-[#c3c4c7] text-xs">
      {/* 1. TOP STATS BANNER */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-[#1d2327] border border-[#2c3338] rounded p-3.5 shadow-sm">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#8c8f94] block">
            Total Quotations
          </span>
          <span className="text-2xl font-black text-white mt-0.5 block">{quotations.length}</span>
          <span className="text-[10px] text-zinc-400">All Pipeline Value</span>
        </div>

        <div className="bg-[#1d2327] border border-[#2c3338] rounded p-3.5 shadow-sm">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#8c8f94] block">
            Quoted Pipeline Value
          </span>
          <span className="text-2xl font-black text-amber-400 mt-0.5 block">
            ₹{totalValue.toLocaleString("en-IN")}
          </span>
          <span className="text-[10px] text-zinc-400">Generated Volume</span>
        </div>

        <div className="bg-[#1d2327] border border-[#2c3338] rounded p-3.5 shadow-sm">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#8c8f94] block">
            Accepted Quotations
          </span>
          <span className="text-2xl font-black text-emerald-400 mt-0.5 block">
            ₹{acceptedValue.toLocaleString("en-IN")}
          </span>
          <span className="text-[10px] text-emerald-500/80">
            {quotations.filter((q) => q.status === "ACCEPTED").length} Deals Locked
          </span>
        </div>

        <div className="bg-[#1d2327] border border-[#2c3338] rounded p-3.5 shadow-sm">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#8c8f94] block">
            Pending Client Decision
          </span>
          <span className="text-2xl font-black text-sky-400 mt-0.5 block">
            {quotations.filter((q) => q.status === "SENT" || q.status === "DRAFT").length}
          </span>
          <span className="text-[10px] text-zinc-400">Awaiting Feedback</span>
        </div>
      </div>

      {/* 2. SUB-NAV STATUS TABS & ACTIONS */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 border-b border-[#2c3338] pb-2">
        <div className="flex items-center gap-2 overflow-x-auto">
          {["ALL", "DRAFT", "SENT", "ACCEPTED", "REJECTED"].map((st) => (
            <button
              key={st}
              onClick={() => setFilter(st)}
              className={`px-2.5 py-1 rounded text-xs font-bold transition-colors whitespace-nowrap ${
                filter === st
                  ? "bg-[#2271b1] text-white"
                  : "text-[#c3c4c7] hover:text-white hover:bg-[#2c3338]"
              }`}
            >
              {st} ({st === "ALL" ? quotations.length : quotations.filter((q) => q.status === st).length})
            </button>
          ))}
        </div>

        <button
          onClick={() => setIsCreateOpen(true)}
          className="px-3.5 py-1.5 rounded bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors shadow-sm"
        >
          <Plus className="w-4 h-4 text-zinc-950" />
          <span>New Quotation</span>
        </button>
      </div>

      {/* 3. SEARCH BAR */}
      <div className="relative max-w-md">
        <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#8c8f94]" />
        <input
          type="text"
          placeholder="Search by quote number (QUO-2026-...), client name, phone..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-9 pr-3 py-1.5 bg-[#101520] border border-[#2c3338] rounded text-white text-xs focus:border-[#2271b1] focus:outline-none"
        />
      </div>

      {/* 4. QUOTATIONS TABLE */}
      <div className="bg-[#1d2327] border border-[#2c3338] rounded shadow-sm overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#191e23] border-b border-[#2c3338] text-[11px] font-bold text-white uppercase tracking-wider select-none">
              <th className="py-2.5 px-3">Quotation Ref</th>
              <th className="py-2.5 px-3">Client & Event</th>
              <th className="py-2.5 px-3">Date & Location</th>
              <th className="py-2.5 px-3">Total Amount</th>
              <th className="py-2.5 px-3">Status</th>
              <th className="py-2.5 px-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#2c3338]">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-8 text-center text-[#8c8f94]">
                  No quotations match your current filter. Click "+ New Quotation" to create one.
                </td>
              </tr>
            ) : (
              filtered.map((q) => {
                const phoneClean = q.clientPhone.replace(/[^0-9]/g, "");

                return (
                  <tr
                    key={q.id}
                    className="hover:bg-[#13171a] transition-colors cursor-pointer group"
                    onClick={() => setPrintQuotation(q)}
                  >
                    <td className="py-3 px-3 align-top font-mono">
                      <span className="font-bold text-amber-400 text-xs">{q.quotationNumber}</span>
                      <span className="block text-[10px] text-[#8c8f94] mt-0.5">
                        {new Date(q.createdAt).toLocaleDateString()}
                      </span>
                    </td>

                    <td className="py-3 px-3 align-top">
                      <div className="font-bold text-white text-xs group-hover:text-[#72aee6] transition-colors">
                        {q.clientName}
                      </div>
                      <div className="text-[11px] text-zinc-300 mt-0.5 font-medium">
                        {q.eventName || "Sound Rental Production"}
                      </div>
                      <div className="text-[10px] text-emerald-400 font-mono mt-0.5">
                        {q.clientPhone}
                      </div>
                    </td>

                    <td className="py-3 px-3 align-top">
                      <div className="text-xs text-white font-mono">
                        {q.eventDate || "Date Flexible"}
                      </div>
                      <div className="text-[11px] text-[#8c8f94] mt-0.5">
                        {q.eventVenue || "Venue TBD"}
                      </div>
                    </td>

                    <td className="py-3 px-3 align-top font-mono">
                      <span className="text-sm font-black text-white">
                        ₹{q.totalAmount.toLocaleString("en-IN")}
                      </span>
                      {q.discount > 0 && (
                        <span className="block text-[10px] text-emerald-400">
                          -₹{q.discount.toLocaleString("en-IN")} discount
                        </span>
                      )}
                    </td>

                    <td className="py-3 px-3 align-top">
                      <span
                        className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                          q.status === "ACCEPTED"
                            ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                            : q.status === "SENT"
                            ? "bg-sky-500/15 text-sky-400 border border-sky-500/30"
                            : q.status === "REJECTED"
                            ? "bg-red-500/15 text-red-400 border border-red-500/30"
                            : "bg-amber-500/15 text-amber-400 border border-amber-500/30"
                        }`}
                      >
                        {q.status}
                      </span>
                    </td>

                    <td className="py-3 px-3 align-top text-right" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => setPrintQuotation(q)}
                          className="px-2 py-1 rounded bg-[#2271b1] hover:bg-[#135e96] text-white text-[11px] font-semibold flex items-center gap-1"
                          title="Print / View Quotation Sheet"
                        >
                          <Printer className="w-3 h-3" />
                          <span>Print</span>
                        </button>
                        {phoneClean && (
                          <a
                            href={`https://wa.me/${phoneClean}?text=${encodeURIComponent(
                              `Hello ${q.clientName}! Here is your UD Sounds Quotation #${q.quotationNumber} for ${q.eventName || "Sound Rental"} for ₹${q.totalAmount.toLocaleString("en-IN")}. Please let us know if you would like to confirm!`
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1 rounded bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20"
                            title="Share on WhatsApp"
                          >
                            <Send className="w-3 h-3" />
                          </a>
                        )}
                        <button
                          onClick={() => handleConvertToInvoice(q)}
                          className="px-2 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-amber-400 text-[11px] font-semibold flex items-center gap-1 border border-zinc-700"
                          title="Convert to Invoice"
                        >
                          <Receipt className="w-3 h-3" />
                          <span className="hidden md:inline">Invoice</span>
                        </button>
                        <button
                          onClick={() => handleDelete(q.id)}
                          className="p-1 rounded text-[#8c8f94] hover:text-red-400 hover:bg-[#13171a]"
                          title="Delete quotation"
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

      {/* 5. CREATE QUOTATION MODAL */}
      {isCreateOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-xs">
          <div className="max-w-3xl w-full bg-[#1d2327] border border-[#2c3338] rounded-xl shadow-2xl p-5 sm:p-6 text-xs max-h-[94vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-[#2c3338]">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-amber-400" />
                <h3 className="text-base font-bold text-white">Quotation Builder</h3>
              </div>
              <button
                onClick={() => setIsCreateOpen(false)}
                className="p-1 text-[#8c8f94] hover:text-white rounded"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateSubmit} className="space-y-4 pt-4">
              {/* Row 1: Client & Event Header */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-white mb-1">Client Full Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.clientName}
                    onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                    className="w-full px-3 py-2 bg-[#101520] border border-[#2c3338] rounded text-white text-xs focus:border-[#2271b1] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-white mb-1">Phone / WhatsApp *</label>
                  <input
                    type="tel"
                    required
                    value={formData.clientPhone}
                    onChange={(e) => setFormData({ ...formData, clientPhone: e.target.value })}
                    className="w-full px-3 py-2 bg-[#101520] border border-[#2c3338] rounded text-white text-xs focus:border-[#2271b1] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-white mb-1">Email Address</label>
                  <input
                    type="email"
                    value={formData.clientEmail}
                    onChange={(e) => setFormData({ ...formData, clientEmail: e.target.value })}
                    className="w-full px-3 py-2 bg-[#101520] border border-[#2c3338] rounded text-white text-xs focus:border-[#2271b1] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-white mb-1">Event / Service Name</label>
                  <input
                    type="text"
                    value={formData.eventName}
                    onChange={(e) => setFormData({ ...formData, eventName: e.target.value })}
                    className="w-full px-3 py-2 bg-[#101520] border border-[#2c3338] rounded text-white text-xs focus:border-[#2271b1] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-white mb-1">Event Date</label>
                  <input
                    type="date"
                    value={formData.eventDate}
                    onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                    className="w-full px-3 py-2 bg-[#101520] border border-[#2c3338] rounded text-white text-xs focus:border-[#2271b1] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-white mb-1">Venue & City</label>
                  <input
                    type="text"
                    value={formData.eventVenue}
                    onChange={(e) => setFormData({ ...formData, eventVenue: e.target.value })}
                    className="w-full px-3 py-2 bg-[#101520] border border-[#2c3338] rounded text-white text-xs focus:border-[#2271b1] focus:outline-none"
                  />
                </div>
              </div>

              {/* Row 2: Equipment & Service Line Items */}
              <div className="pt-2">
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#2c3338]">
                  <span className="text-xs font-bold text-white uppercase tracking-wider">
                    Quotation Line Items
                  </span>
                  <div className="flex items-center gap-2">
                    <select
                      onChange={(e) => {
                        const eq = equipmentList.find((x) => x.id === e.target.value);
                        if (eq) {
                          addItem(eq.name, eq.rentalPrice || 2500, "EQUIPMENT");
                          e.target.value = "";
                        }
                      }}
                      className="px-2 py-1 bg-[#101520] border border-[#2c3338] rounded text-[11px] text-amber-400"
                    >
                      <option value="">+ Add From Inventory...</option>
                      {equipmentList.map((eq) => (
                        <option key={eq.id} value={eq.id}>
                          {eq.name} ({eq.rentalPrice ? `₹${eq.rentalPrice}` : "Quote"})
                        </option>
                      ))}
                    </select>

                    <button
                      type="button"
                      onClick={() => addItem("Custom Item", 1000, "SERVICE")}
                      className="px-2 py-1 bg-[#2271b1] hover:bg-[#135e96] text-white rounded font-bold text-[11px]"
                    >
                      + Custom Line
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  {formData.items.map((item, idx) => (
                    <div
                      key={idx}
                      className="grid grid-cols-12 gap-2 items-center bg-[#101520] p-2 rounded border border-[#2c3338]"
                    >
                      <div className="col-span-2">
                        <select
                          value={item.itemType}
                          onChange={(e) => updateItem(idx, "itemType", e.target.value)}
                          className="w-full px-2 py-1 bg-[#1d2327] border border-[#2c3338] rounded text-white text-[11px]"
                        >
                          <option value="EQUIPMENT">Gear</option>
                          <option value="SERVICE">Service</option>
                          <option value="LOGISTICS">Transport</option>
                          <option value="LABOUR">Crew</option>
                        </select>
                      </div>

                      <div className="col-span-5">
                        <input
                          type="text"
                          required
                          value={item.description}
                          onChange={(e) => updateItem(idx, "description", e.target.value)}
                          placeholder="Description of speaker, mixer, mics..."
                          className="w-full px-2.5 py-1 bg-[#1d2327] border border-[#2c3338] rounded text-white text-xs"
                        />
                      </div>

                      <div className="col-span-2">
                        <input
                          type="number"
                          min="1"
                          required
                          value={item.quantity}
                          onChange={(e) => updateItem(idx, "quantity", Number(e.target.value))}
                          placeholder="Qty"
                          className="w-full px-2 py-1 bg-[#1d2327] border border-[#2c3338] rounded text-white text-xs font-mono text-center"
                        />
                      </div>

                      <div className="col-span-2">
                        <input
                          type="number"
                          min="0"
                          step="100"
                          required
                          value={item.unitPrice}
                          onChange={(e) => updateItem(idx, "unitPrice", Number(e.target.value))}
                          placeholder="Rate"
                          className="w-full px-2 py-1 bg-[#1d2327] border border-[#2c3338] rounded text-white text-xs font-mono text-right"
                        />
                      </div>

                      <div className="col-span-1 text-right">
                        <button
                          type="button"
                          onClick={() => removeItem(idx)}
                          className="p-1 text-[#8c8f94] hover:text-red-400"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Row 3: Totals & Charges breakdown */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-3 bg-[#101520] border border-[#2c3338] rounded">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] text-[#8c8f94]">Discount (₹)</span>
                    <input
                      type="number"
                      min="0"
                      value={formData.discount}
                      onChange={(e) => setFormData({ ...formData, discount: Number(e.target.value) })}
                      className="w-28 px-2 py-1 bg-[#1d2327] border border-[#2c3338] rounded text-white text-xs font-mono text-right"
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-[11px] text-[#8c8f94]">Logistics & Transport Fee (₹)</span>
                    <input
                      type="number"
                      min="0"
                      value={formData.transportFee}
                      onChange={(e) =>
                        setFormData({ ...formData, transportFee: Number(e.target.value) })
                      }
                      className="w-28 px-2 py-1 bg-[#1d2327] border border-[#2c3338] rounded text-white text-xs font-mono text-right"
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-[11px] text-[#8c8f94]">Sound Engineer & Crew Fee (₹)</span>
                    <input
                      type="number"
                      min="0"
                      value={formData.technicianFee}
                      onChange={(e) =>
                        setFormData({ ...formData, technicianFee: Number(e.target.value) })
                      }
                      className="w-28 px-2 py-1 bg-[#1d2327] border border-[#2c3338] rounded text-white text-xs font-mono text-right"
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-[11px] text-[#8c8f94]">Tax / GST % (Optional)</span>
                    <input
                      type="number"
                      min="0"
                      max="28"
                      value={formData.taxRate}
                      onChange={(e) => setFormData({ ...formData, taxRate: Number(e.target.value) })}
                      className="w-28 px-2 py-1 bg-[#1d2327] border border-[#2c3338] rounded text-white text-xs font-mono text-right"
                    />
                  </div>
                </div>

                <div className="flex flex-col justify-end text-right space-y-1.5 p-3 rounded bg-[#191e23] border border-[#2c3338]">
                  <div className="flex justify-between text-xs text-[#8c8f94]">
                    <span>Items Subtotal:</span>
                    <span className="font-mono text-white">₹{subtotal.toLocaleString("en-IN")}</span>
                  </div>
                  {discountVal > 0 && (
                    <div className="flex justify-between text-xs text-emerald-400">
                      <span>Discount:</span>
                      <span className="font-mono">-₹{discountVal.toLocaleString("en-IN")}</span>
                    </div>
                  )}
                  {taxAmount > 0 && (
                    <div className="flex justify-between text-xs text-[#8c8f94]">
                      <span>Tax ({formData.taxRate}%):</span>
                      <span className="font-mono text-white">₹{taxAmount.toLocaleString("en-IN")}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm font-black text-amber-400 pt-2 border-t border-[#2c3338]">
                    <span>Grand Total:</span>
                    <span className="font-mono text-lg">₹{grandTotal.toLocaleString("en-IN")}</span>
                  </div>
                </div>
              </div>

              {/* Row 4: Terms & Notes */}
              <div>
                <label className="block text-[11px] font-bold text-white mb-1">
                  Terms & Conditions (Printed on Quotation)
                </label>
                <textarea
                  rows={3}
                  value={formData.terms}
                  onChange={(e) => setFormData({ ...formData, terms: e.target.value })}
                  className="w-full px-3 py-2 bg-[#101520] border border-[#2c3338] rounded text-white text-xs"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#2c3338]">
                <button
                  type="button"
                  onClick={() => setIsCreateOpen(false)}
                  className="px-4 py-2 rounded bg-[#101520] hover:bg-[#191e23] text-[#c3c4c7] font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-2 rounded bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-xs flex items-center gap-2 shadow"
                >
                  {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                  <span>Generate & Save Quotation</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 6. PRINTABLE QUOTATION SHEET MODAL */}
      {printQuotation && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-xs">
          <div className="max-w-3xl w-full bg-[#1d2327] border border-[#2c3338] rounded-xl shadow-2xl p-4 sm:p-6 text-xs max-h-[94vh] overflow-y-auto flex flex-col">
            {/* Modal Bar: Actions */}
            <div className="flex items-center justify-between pb-3 border-b border-[#2c3338] mb-4">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-amber-400" />
                <span className="font-bold text-white text-sm">
                  Quotation: {printQuotation.quotationNumber}
                </span>
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                    printQuotation.status === "ACCEPTED"
                      ? "bg-emerald-500/20 text-emerald-400"
                      : "bg-amber-500/20 text-amber-400"
                  }`}
                >
                  {printQuotation.status}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {/* Status Transitions */}
                <select
                  value={printQuotation.status}
                  onChange={(e) => handleStatusChange(printQuotation.id, e.target.value)}
                  className="px-2 py-1 bg-[#101520] border border-[#2c3338] rounded text-white text-[11px]"
                >
                  <option value="DRAFT">DRAFT</option>
                  <option value="SENT">SENT</option>
                  <option value="ACCEPTED">ACCEPTED</option>
                  <option value="REJECTED">REJECTED</option>
                  <option value="EXPIRED">EXPIRED</option>
                </select>

                {/* Print button */}
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-3 py-1.5 rounded bg-[#2271b1] hover:bg-[#135e96] text-white font-bold text-xs flex items-center gap-1.5"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print / PDF</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPrintQuotation(null)}
                  className="p-1 text-[#8c8f94] hover:text-white rounded"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* PRINTABLE SHEET CONTAINER (Clean White Professional Pro-Audio Invoice Style) */}
            <div
              id="printable-quotation-sheet"
              className="bg-white text-zinc-950 p-6 sm:p-8 rounded-lg shadow border border-zinc-200 font-sans"
            >
              {/* Header */}
              <div className="flex items-start justify-between pb-6 border-b border-zinc-200">
                <div className="flex items-center gap-3">
                  <div className="relative w-14 h-14 rounded-full overflow-hidden border border-zinc-300 bg-white">
                    <Image
                      src="https://sdscraneservices.in/wp-content/uploads/sites/7/2022/08/cropped-sds-logo-modified.png"
                      alt="UD Sounds Logo"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h1 className="text-xl font-black uppercase tracking-wider text-zinc-950">
                      UD Sounds
                    </h1>
                    <p className="text-[11px] font-semibold text-zinc-600">
                      Live Audio Rental • Church Sound Workshops • Flight Cases
                    </p>
                    <p className="text-[10px] text-zinc-500">
                      Medziphema & Dimapur, Nagaland | ud-sounds.vercel.app
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <h2 className="text-2xl font-black text-amber-600 uppercase tracking-tight">
                    Quotation
                  </h2>
                  <div className="text-xs font-mono font-bold text-zinc-900 mt-1">
                    {printQuotation.quotationNumber}
                  </div>
                  <div className="text-[11px] text-zinc-600 mt-0.5">
                    Date: {new Date(printQuotation.createdAt).toLocaleDateString()}
                  </div>
                  {printQuotation.validUntil && (
                    <div className="text-[10px] text-zinc-500">
                      Valid Until: {new Date(printQuotation.validUntil).toLocaleDateString()}
                    </div>
                  )}
                </div>
              </div>

              {/* Client & Event Info */}
              <div className="grid grid-cols-2 gap-6 py-5 border-b border-zinc-200 text-xs">
                <div>
                  <span className="font-bold text-[10px] uppercase text-zinc-500 block mb-1">
                    Quote Issued To:
                  </span>
                  <div className="text-sm font-bold text-zinc-950">{printQuotation.clientName}</div>
                  <div className="text-zinc-700 font-mono mt-0.5">{printQuotation.clientPhone}</div>
                  {printQuotation.clientEmail && (
                    <div className="text-zinc-600">{printQuotation.clientEmail}</div>
                  )}
                </div>

                <div className="text-right">
                  <span className="font-bold text-[10px] uppercase text-zinc-500 block mb-1">
                    Event Details:
                  </span>
                  <div className="text-sm font-bold text-zinc-950">
                    {printQuotation.eventName || "Sound Rental"}
                  </div>
                  <div className="text-zinc-700 mt-0.5">
                    Date: <strong>{printQuotation.eventDate || "TBD"}</strong>
                  </div>
                  <div className="text-zinc-600">
                    Venue: {printQuotation.eventVenue || "Nagaland"}
                  </div>
                </div>
              </div>

              {/* Items Table */}
              <div className="py-5">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b-2 border-zinc-950 text-[10px] font-bold text-zinc-950 uppercase tracking-wider">
                      <th className="py-2">Item Description</th>
                      <th className="py-2 text-center w-16">Type</th>
                      <th className="py-2 text-center w-16">Qty</th>
                      <th className="py-2 text-right w-24">Rate (₹)</th>
                      <th className="py-2 text-right w-28">Amount (₹)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-200 text-xs">
                    {printQuotation.items.map((item, idx) => (
                      <tr key={idx}>
                        <td className="py-2.5 font-medium text-zinc-900">{item.description}</td>
                        <td className="py-2.5 text-center text-[10px] text-zinc-500">
                          {item.itemType}
                        </td>
                        <td className="py-2.5 text-center font-mono font-bold text-zinc-950">
                          {item.quantity}
                        </td>
                        <td className="py-2.5 text-right font-mono text-zinc-700">
                          {item.unitPrice.toLocaleString("en-IN")}
                        </td>
                        <td className="py-2.5 text-right font-mono font-bold text-zinc-950">
                          {item.totalPrice.toLocaleString("en-IN")}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Summary Totals */}
              <div className="flex justify-end pt-4 border-t border-zinc-200">
                <div className="w-64 space-y-1.5 text-xs text-right">
                  <div className="flex justify-between text-zinc-600">
                    <span>Subtotal:</span>
                    <span className="font-mono text-zinc-950">
                      ₹{printQuotation.subtotal.toLocaleString("en-IN")}
                    </span>
                  </div>
                  {printQuotation.discount > 0 && (
                    <div className="flex justify-between text-emerald-600 font-semibold">
                      <span>Discount:</span>
                      <span className="font-mono">
                        -₹{printQuotation.discount.toLocaleString("en-IN")}
                      </span>
                    </div>
                  )}
                  {printQuotation.transportFee > 0 && (
                    <div className="flex justify-between text-zinc-600">
                      <span>Transport & Logistics:</span>
                      <span className="font-mono text-zinc-950">
                        ₹{printQuotation.transportFee.toLocaleString("en-IN")}
                      </span>
                    </div>
                  )}
                  {printQuotation.technicianFee > 0 && (
                    <div className="flex justify-between text-zinc-600">
                      <span>Sound Engineers & Crew:</span>
                      <span className="font-mono text-zinc-950">
                        ₹{printQuotation.technicianFee.toLocaleString("en-IN")}
                      </span>
                    </div>
                  )}
                  {printQuotation.taxAmount > 0 && (
                    <div className="flex justify-between text-zinc-600">
                      <span>Tax ({printQuotation.taxRate}%):</span>
                      <span className="font-mono text-zinc-950">
                        ₹{printQuotation.taxAmount.toLocaleString("en-IN")}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between text-base font-black text-zinc-950 pt-2 border-t-2 border-zinc-950">
                    <span>Total Amount:</span>
                    <span className="font-mono text-amber-600 text-lg">
                      ₹{printQuotation.totalAmount.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>
              </div>

              {/* Terms & Conditions */}
              {printQuotation.terms && (
                <div className="mt-8 pt-4 border-t border-zinc-200">
                  <h4 className="text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1.5">
                    Terms & Conditions:
                  </h4>
                  <p className="text-[11px] text-zinc-700 whitespace-pre-wrap leading-relaxed">
                    {printQuotation.terms}
                  </p>
                </div>
              )}

              {/* Signatures & Bank Transfer details */}
              <div className="grid grid-cols-2 gap-8 pt-8 mt-6 border-t border-zinc-200 text-xs">
                <div>
                  <span className="font-bold text-[10px] uppercase text-zinc-500 block mb-1">
                    Payment Instructions:
                  </span>
                  <p className="text-[11px] text-zinc-800">
                    Google Pay / PhonePe / UPI: <strong>UD Sounds Production</strong>
                  </p>
                  <p className="text-[11px] text-zinc-600">
                    Bank Transfer details provided upon quotation acceptance.
                  </p>
                </div>

                <div className="text-right flex flex-col justify-end">
                  <div className="h-10 border-b border-zinc-400 w-48 ml-auto" />
                  <span className="font-bold text-xs text-zinc-950 mt-1">Authorized Signatory</span>
                  <span className="text-[10px] text-zinc-500">UD Sounds, Nagaland</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}