"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Receipt,
  Plus,
  Search,
  Trash2,
  Printer,
  Phone,
  Mail,
  Calendar,
  DollarSign,
  CheckCircle2,
  AlertCircle,
  Eye,
  X,
  Send,
  Save,
  Loader2,
  CreditCard,
  Building,
  User,
  Clock,
} from "lucide-react";
import { InvoiceRecord } from "@/lib/contentStore";

interface InvoicesClientProps {
  initialInvoices: InvoiceRecord[];
}

export default function InvoicesClient({ initialInvoices }: InvoicesClientProps) {
  const [invoices, setInvoices] = useState<InvoiceRecord[]>(initialInvoices);
  const [filter, setFilter] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");

  // Print state
  const [printInvoice, setPrintInvoice] = useState<InvoiceRecord | null>(null);

  // Payment Recording Modal
  const [paymentModalInvoice, setPaymentModalInvoice] = useState<InvoiceRecord | null>(null);
  const [paymentAmount, setPaymentAmount] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState("UPI / Google Pay");
  const [paymentNotes, setPaymentNotes] = useState("");
  const [recordingPayment, setRecordingPayment] = useState(false);

  // Create Standalone Invoice Modal
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [createForm, setCreateForm] = useState({
    clientName: "",
    clientPhone: "",
    clientEmail: "",
    totalAmount: 15000,
    amountPaid: 0,
    dueDate: new Date().toISOString().split("T")[0],
    paymentMethod: "Bank Transfer",
    notes: "Professional audio rental and technician services in Nagaland",
  });
  const [savingNew, setSavingNew] = useState(false);

  const handleRecordPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!paymentModalInvoice) return;

    setRecordingPayment(true);
    try {
      const res = await fetch(`/api/admin/invoices/${paymentModalInvoice.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amountPaid: Number(paymentAmount),
          paymentMethod,
          notes: paymentNotes,
        }),
      });

      if (!res.ok) throw new Error("Failed to record payment");

      const balanceDue = paymentModalInvoice.totalAmount - Number(paymentAmount);
      const newStatus = balanceDue <= 0 ? "PAID" : Number(paymentAmount) > 0 ? "PARTIALLY_PAID" : "PENDING";

      setInvoices(
        invoices.map((inv) =>
          inv.id === paymentModalInvoice.id
            ? {
                ...inv,
                amountPaid: Number(paymentAmount),
                balanceDue,
                status: newStatus,
                paymentMethod,
                paymentDate: Number(paymentAmount) > 0 ? new Date().toISOString() : null,
              }
            : inv
        )
      );

      if (printInvoice?.id === paymentModalInvoice.id) {
        setPrintInvoice({
          ...printInvoice,
          amountPaid: Number(paymentAmount),
          balanceDue,
          status: newStatus,
          paymentMethod,
          paymentDate: Number(paymentAmount) > 0 ? new Date().toISOString() : null,
        });
      }

      setPaymentModalInvoice(null);
      alert("Payment updated successfully!");
    } catch (err: any) {
      alert(err.message || "Error recording payment");
    } finally {
      setRecordingPayment(false);
    }
  };

  const handleCreateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingNew(true);

    try {
      const res = await fetch("/api/admin/invoices", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(createForm),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to create invoice");

      setInvoices([data.invoice, ...invoices]);
      setIsCreateOpen(false);
      setPrintInvoice(data.invoice);
    } catch (err: any) {
      alert(err.message || "Error creating invoice");
    } finally {
      setSavingNew(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this invoice record?")) return;
    try {
      await fetch(`/api/admin/invoices/${id}`, { method: "DELETE" });
      setInvoices(invoices.filter((i) => i.id !== id));
      if (printInvoice?.id === id) setPrintInvoice(null);
    } catch (e) {
      console.error(e);
    }
  };

  const filtered = invoices.filter((i) => {
    const matchesFilter = filter === "ALL" ? true : i.status === filter;
    const s = searchQuery.toLowerCase();
    const matchesSearch =
      i.invoiceNumber.toLowerCase().includes(s) ||
      i.clientName.toLowerCase().includes(s) ||
      i.clientPhone.toLowerCase().includes(s);
    return matchesFilter && matchesSearch;
  });

  const totalInvoiced = invoices.reduce((acc, i) => acc + i.totalAmount, 0);
  const totalPaid = invoices.reduce((acc, i) => acc + i.amountPaid, 0);
  const totalOutstanding = invoices.reduce((acc, i) => acc + i.balanceDue, 0);
  const paidCount = invoices.filter((i) => i.status === "PAID").length;

  return (
    <div className="space-y-5 text-[#c3c4c7] text-xs">
      {/* 1. TOP STATS BAR */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-[#1d2327] border border-[#2c3338] rounded p-3.5 shadow-sm">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#8c8f94] block">
            Total Invoiced
          </span>
          <span className="text-2xl font-black text-white mt-0.5 block">
            ₹{totalInvoiced.toLocaleString("en-IN")}
          </span>
          <span className="text-[10px] text-zinc-400">{invoices.length} Invoices</span>
        </div>

        <div className="bg-[#1d2327] border border-[#2c3338] rounded p-3.5 shadow-sm">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#8c8f94] block">
            Total Revenue Collected
          </span>
          <span className="text-2xl font-black text-emerald-400 mt-0.5 block">
            ₹{totalPaid.toLocaleString("en-IN")}
          </span>
          <span className="text-[10px] text-emerald-500/80">{paidCount} Paid In Full</span>
        </div>

        <div className="bg-[#1d2327] border border-[#2c3338] rounded p-3.5 shadow-sm">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#8c8f94] block">
            Balance Due / Outstanding
          </span>
          <span className="text-2xl font-black text-amber-400 mt-0.5 block">
            ₹{totalOutstanding.toLocaleString("en-IN")}
          </span>
          <span className="text-[10px] text-amber-500/80">Pending Receipts</span>
        </div>

        <div className="bg-[#1d2327] border border-[#2c3338] rounded p-3.5 shadow-sm">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#8c8f94] block">
            Collection Ratio
          </span>
          <span className="text-2xl font-black text-sky-400 mt-0.5 block">
            {totalInvoiced > 0 ? Math.round((totalPaid / totalInvoiced) * 100) : 100}%
          </span>
          <span className="text-[10px] text-zinc-400">Cash Flow Efficiency</span>
        </div>
      </div>

      {/* 2. SUB-NAV STATUS TABS & ACTIONS */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 border-b border-[#2c3338] pb-2">
        <div className="flex items-center gap-2 overflow-x-auto">
          {["ALL", "PAID", "PARTIALLY_PAID", "PENDING", "CANCELLED"].map((st) => (
            <button
              key={st}
              onClick={() => setFilter(st)}
              className={`px-2.5 py-1 rounded text-xs font-bold transition-colors whitespace-nowrap ${
                filter === st
                  ? "bg-[#2271b1] text-white"
                  : "text-[#c3c4c7] hover:text-white hover:bg-[#2c3338]"
              }`}
            >
              {st} ({st === "ALL" ? invoices.length : invoices.filter((i) => i.status === st).length})
            </button>
          ))}
        </div>

        <button
          onClick={() => setIsCreateOpen(true)}
          className="px-3.5 py-1.5 rounded bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span>New Invoice</span>
        </button>
      </div>

      {/* 3. SEARCH BAR */}
      <div className="relative max-w-md">
        <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#8c8f94]" />
        <input
          type="text"
          placeholder="Search by invoice number (INV-2026-...), client, phone..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-9 pr-3 py-1.5 bg-[#101520] border border-[#2c3338] rounded text-white text-xs focus:border-[#2271b1] focus:outline-none"
        />
      </div>

      {/* 4. INVOICES TABLE */}
      <div className="bg-[#1d2327] border border-[#2c3338] rounded shadow-sm overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#191e23] border-b border-[#2c3338] text-[11px] font-bold text-white uppercase tracking-wider select-none">
              <th className="py-2.5 px-3">Invoice #</th>
              <th className="py-2.5 px-3">Client & Contact</th>
              <th className="py-2.5 px-3">Total Amount</th>
              <th className="py-2.5 px-3">Amount Paid</th>
              <th className="py-2.5 px-3">Balance Due</th>
              <th className="py-2.5 px-3">Status</th>
              <th className="py-2.5 px-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#2c3338]">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-8 text-center text-[#8c8f94]">
                  No invoices match your current filter. Click "+ New Invoice" or convert an accepted quotation.
                </td>
              </tr>
            ) : (
              filtered.map((inv) => {
                const phoneClean = inv.clientPhone.replace(/[^0-9]/g, "");

                return (
                  <tr
                    key={inv.id}
                    className="hover:bg-[#13171a] transition-colors cursor-pointer group"
                    onClick={() => setPrintInvoice(inv)}
                  >
                    <td className="py-3 px-3 align-top font-mono">
                      <span className="font-bold text-emerald-400 text-xs">{inv.invoiceNumber}</span>
                      <span className="block text-[10px] text-[#8c8f94] mt-0.5">
                        {new Date(inv.createdAt).toLocaleDateString()}
                      </span>
                    </td>

                    <td className="py-3 px-3 align-top">
                      <div className="font-bold text-white text-xs group-hover:text-[#72aee6] transition-colors">
                        {inv.clientName}
                      </div>
                      <div className="text-[10px] text-emerald-400 font-mono mt-0.5">
                        {inv.clientPhone}
                      </div>
                    </td>

                    <td className="py-3 px-3 align-top font-mono font-bold text-white">
                      ₹{inv.totalAmount.toLocaleString("en-IN")}
                    </td>

                    <td className="py-3 px-3 align-top font-mono text-emerald-400 font-semibold">
                      ₹{inv.amountPaid.toLocaleString("en-IN")}
                    </td>

                    <td className="py-3 px-3 align-top font-mono font-bold text-amber-400">
                      ₹{inv.balanceDue.toLocaleString("en-IN")}
                    </td>

                    <td className="py-3 px-3 align-top">
                      <span
                        className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                          inv.status === "PAID"
                            ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                            : inv.status === "PARTIALLY_PAID"
                            ? "bg-amber-500/15 text-amber-400 border border-amber-500/30"
                            : inv.status === "PENDING"
                            ? "bg-purple-500/15 text-purple-400 border border-purple-500/30"
                            : "bg-red-500/15 text-red-400 border border-red-500/30"
                        }`}
                      >
                        {inv.status}
                      </span>
                    </td>

                    <td className="py-3 px-3 align-top text-right" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => {
                            setPaymentModalInvoice(inv);
                            setPaymentAmount(inv.amountPaid);
                            setPaymentMethod(inv.paymentMethod || "UPI / Google Pay");
                            setPaymentNotes(inv.notes || "");
                          }}
                          className="px-2 py-1 rounded bg-amber-500 hover:bg-amber-400 text-zinc-950 text-[11px] font-bold flex items-center gap-1"
                          title="Record payment"
                        >
                          <CreditCard className="w-3 h-3" />
                          <span>Pay</span>
                        </button>
                        <button
                          onClick={() => setPrintInvoice(inv)}
                          className="px-2 py-1 rounded bg-[#2271b1] hover:bg-[#135e96] text-white text-[11px] font-semibold flex items-center gap-1"
                          title="Print / View Invoice Sheet"
                        >
                          <Printer className="w-3 h-3" />
                          <span>Print</span>
                        </button>
                        {phoneClean && (
                          <a
                            href={`https://wa.me/${phoneClean}?text=${encodeURIComponent(
                              `Hello ${inv.clientName}! Here is your UD Sounds Invoice #${inv.invoiceNumber} for ₹${inv.totalAmount.toLocaleString("en-IN")} (Balance: ₹${inv.balanceDue.toLocaleString("en-IN")}). Thank you for your business!`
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
                          onClick={() => handleDelete(inv.id)}
                          className="p-1 rounded text-[#8c8f94] hover:text-red-400 hover:bg-[#13171a]"
                          title="Delete invoice"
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

      {/* 5. RECORD PAYMENT MODAL */}
      {paymentModalInvoice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs">
          <div className="max-w-md w-full bg-[#1d2327] border border-[#2c3338] rounded-xl shadow-2xl p-5 text-xs">
            <div className="flex items-center justify-between pb-3 border-b border-[#2c3338]">
              <div className="flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-emerald-400" />
                <h3 className="font-bold text-white text-sm">Record Client Payment</h3>
              </div>
              <button
                onClick={() => setPaymentModalInvoice(null)}
                className="p-1 text-[#8c8f94] hover:text-white rounded"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleRecordPayment} className="space-y-4 pt-4">
              <div className="p-3 bg-[#101520] rounded border border-[#2c3338] flex justify-between items-center">
                <div>
                  <span className="text-[10px] text-[#8c8f94] uppercase font-bold block">
                    Invoice Total
                  </span>
                  <span className="text-base font-bold text-white font-mono">
                    ₹{paymentModalInvoice.totalAmount.toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-[#8c8f94] uppercase font-bold block">
                    Remaining Balance
                  </span>
                  <span className="text-base font-bold text-amber-400 font-mono">
                    ₹{(paymentModalInvoice.totalAmount - paymentAmount).toLocaleString("en-IN")}
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-white mb-1">
                  Cumulative Amount Paid To Date (₹) *
                </label>
                <input
                  type="number"
                  min="0"
                  max={paymentModalInvoice.totalAmount}
                  required
                  value={paymentAmount}
                  onChange={(e) => setPaymentAmount(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-[#101520] border border-[#2c3338] rounded text-white text-sm font-mono focus:border-[#2271b1] focus:outline-none"
                />
                <span className="text-[10px] text-[#8c8f94] block mt-1">
                  To mark completely PAID, enter ₹{paymentModalInvoice.totalAmount}.
                </span>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-white mb-1">Payment Method</label>
                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="w-full px-3 py-2 bg-[#101520] border border-[#2c3338] rounded text-white text-xs focus:border-[#2271b1] focus:outline-none"
                >
                  <option value="UPI / Google Pay">UPI / Google Pay / PhonePe</option>
                  <option value="Bank NEFT / IMPS">Bank NEFT / IMPS Transfer</option>
                  <option value="Cash">Cash Handover</option>
                  <option value="Cheque">Bank Cheque</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-white mb-1">Payment Reference / Notes</label>
                <input
                  type="text"
                  placeholder="e.g. UTR / Transaction ID #823901"
                  value={paymentNotes}
                  onChange={(e) => setPaymentNotes(e.target.value)}
                  className="w-full px-3 py-2 bg-[#101520] border border-[#2c3338] rounded text-white text-xs focus:border-[#2271b1] focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#2c3338]">
                <button
                  type="button"
                  onClick={() => setPaymentModalInvoice(null)}
                  className="px-4 py-2 rounded bg-[#101520] hover:bg-[#191e23] text-[#c3c4c7] font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={recordingPayment}
                  className="px-5 py-2 rounded bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs"
                >
                  {recordingPayment ? "Updating..." : "Save Payment Record"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 6. CREATE INVOICE MODAL */}
      {isCreateOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs">
          <div className="max-w-md w-full bg-[#1d2327] border border-[#2c3338] rounded-xl shadow-2xl p-5 text-xs max-h-[92vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-[#2c3338]">
              <div className="flex items-center gap-2">
                <Receipt className="w-5 h-5 text-emerald-400" />
                <h3 className="font-bold text-white text-sm">Create New Official Invoice</h3>
              </div>
              <button
                onClick={() => setIsCreateOpen(false)}
                className="p-1 text-[#8c8f94] hover:text-white rounded"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateSubmit} className="space-y-4 pt-4">
              <div>
                <label className="block text-[11px] font-bold text-white mb-1">Client Full Name *</label>
                <input
                  type="text"
                  required
                  value={createForm.clientName}
                  onChange={(e) => setCreateForm({ ...createForm, clientName: e.target.value })}
                  className="w-full px-3 py-2 bg-[#101520] border border-[#2c3338] rounded text-white text-xs focus:border-[#2271b1] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-white mb-1">Phone / WhatsApp *</label>
                <input
                  type="tel"
                  required
                  value={createForm.clientPhone}
                  onChange={(e) => setCreateForm({ ...createForm, clientPhone: e.target.value })}
                  className="w-full px-3 py-2 bg-[#101520] border border-[#2c3338] rounded text-white text-xs focus:border-[#2271b1] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-white mb-1">Email Address</label>
                <input
                  type="email"
                  value={createForm.clientEmail}
                  onChange={(e) => setCreateForm({ ...createForm, clientEmail: e.target.value })}
                  className="w-full px-3 py-2 bg-[#101520] border border-[#2c3338] rounded text-white text-xs focus:border-[#2271b1] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-white mb-1">Total Bill (₹) *</label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={createForm.totalAmount}
                    onChange={(e) =>
                      setCreateForm({ ...createForm, totalAmount: Number(e.target.value) })
                    }
                    className="w-full px-3 py-2 bg-[#101520] border border-[#2c3338] rounded text-white text-xs font-mono focus:border-[#2271b1] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-white mb-1">Amount Paid (₹)</label>
                  <input
                    type="number"
                    min="0"
                    value={createForm.amountPaid}
                    onChange={(e) =>
                      setCreateForm({ ...createForm, amountPaid: Number(e.target.value) })
                    }
                    className="w-full px-3 py-2 bg-[#101520] border border-[#2c3338] rounded text-white text-xs font-mono focus:border-[#2271b1] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-white mb-1">Service / Description</label>
                <input
                  type="text"
                  value={createForm.notes}
                  onChange={(e) => setCreateForm({ ...createForm, notes: e.target.value })}
                  className="w-full px-3 py-2 bg-[#101520] border border-[#2c3338] rounded text-white text-xs focus:border-[#2271b1] focus:outline-none"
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
                  disabled={savingNew}
                  className="px-5 py-2 rounded bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs"
                >
                  {savingNew ? "Generating..." : "Create Invoice"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 7. PRINTABLE INVOICE SHEET MODAL */}
      {printInvoice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-xs">
          <div className="max-w-2xl w-full bg-[#1d2327] border border-[#2c3338] rounded-xl shadow-2xl p-4 sm:p-6 text-xs max-h-[94vh] overflow-y-auto flex flex-col">
            <div className="flex items-center justify-between pb-3 border-b border-[#2c3338] mb-4">
              <div className="flex items-center gap-2">
                <Receipt className="w-5 h-5 text-emerald-400" />
                <span className="font-bold text-white text-sm">
                  Invoice: {printInvoice.invoiceNumber}
                </span>
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                    printInvoice.status === "PAID"
                      ? "bg-emerald-500/20 text-emerald-400"
                      : "bg-amber-500/20 text-amber-400"
                  }`}
                >
                  {printInvoice.status}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-3 py-1.5 rounded bg-[#2271b1] hover:bg-[#135e96] text-white font-bold text-xs flex items-center gap-1.5"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print Invoice</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPrintInvoice(null)}
                  className="p-1 text-[#8c8f94] hover:text-white rounded"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* PRINTABLE INVOICE SHEET */}
            <div
              id="printable-invoice-sheet"
              className="bg-white text-zinc-950 p-6 sm:p-8 rounded-lg shadow border border-zinc-200 font-sans"
            >
              {/* Header */}
              <div className="flex items-start justify-between pb-6 border-b border-zinc-200">
                <div className="flex items-center gap-3">
                  <div className="relative w-14 h-14 rounded-full overflow-hidden border border-zinc-300 bg-white">
                    <Image
                      src="https://sdscraneservices.in/wp-content/uploads/sites/7/2022/08/cropped-sds-logo-modified.png"
                      alt="SDS Crane Services Logo"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h1 className="text-xl font-black uppercase tracking-wider text-zinc-950">
                      UD Sounds
                    </h1>
                    <p className="text-[11px] font-semibold text-zinc-600">
                      Professional Audio Production & Sound Equipment Rental
                    </p>
                    <p className="text-[10px] text-zinc-500">
                      Medziphema & Dimapur, Nagaland | Phone: +91 98620 XXXXX
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <h2 className="text-2xl font-black text-emerald-700 uppercase tracking-tight">
                    Invoice
                  </h2>
                  <div className="text-xs font-mono font-bold text-zinc-900 mt-1">
                    {printInvoice.invoiceNumber}
                  </div>
                  <div className="text-[11px] text-zinc-600 mt-0.5">
                    Date: {new Date(printInvoice.createdAt).toLocaleDateString()}
                  </div>
                </div>
              </div>

              {/* Billed To */}
              <div className="py-5 border-b border-zinc-200 text-xs">
                <span className="font-bold text-[10px] uppercase text-zinc-500 block mb-1">
                  Billed To:
                </span>
                <div className="text-sm font-bold text-zinc-950">{printInvoice.clientName}</div>
                <div className="text-zinc-700 font-mono mt-0.5">{printInvoice.clientPhone}</div>
                {printInvoice.clientEmail && (
                  <div className="text-zinc-600">{printInvoice.clientEmail}</div>
                )}
              </div>

              {/* Description */}
              <div className="py-5 border-b border-zinc-200 text-xs">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b-2 border-zinc-950 text-[10px] font-bold text-zinc-950 uppercase">
                      <th className="py-2">Description</th>
                      <th className="py-2 text-right">Amount (₹)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="py-3 font-medium text-zinc-900">
                        {printInvoice.notes || "Live Sound System Rental & Audio Engineering Services"}
                      </td>
                      <td className="py-3 text-right font-mono font-bold text-zinc-950">
                        {printInvoice.totalAmount.toLocaleString("en-IN")}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Totals & Status Stamp */}
              <div className="flex items-center justify-between pt-5">
                {/* Stamp */}
                <div
                  className={`border-2 rounded px-4 py-2 font-black uppercase text-sm tracking-widest -rotate-6 ${
                    printInvoice.status === "PAID"
                      ? "border-emerald-600 text-emerald-700"
                      : "border-amber-600 text-amber-700"
                  }`}
                >
                  {printInvoice.status}
                </div>

                {/* Amounts Breakdown */}
                <div className="w-60 space-y-1.5 text-xs text-right">
                  <div className="flex justify-between text-zinc-600">
                    <span>Total Amount:</span>
                    <span className="font-mono text-zinc-950 font-bold">
                      ₹{printInvoice.totalAmount.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <div className="flex justify-between text-emerald-600 font-semibold">
                    <span>Amount Paid:</span>
                    <span className="font-mono">
                      ₹{printInvoice.amountPaid.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <div className="flex justify-between text-base font-black text-zinc-950 pt-2 border-t-2 border-zinc-950">
                    <span>Balance Due:</span>
                    <span className="font-mono text-amber-600 text-lg">
                      ₹{printInvoice.balanceDue.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>
              </div>

              {/* Signatures */}
              <div className="pt-10 mt-6 border-t border-zinc-200 flex justify-between items-end text-xs">
                <div>
                  <span className="font-bold text-[10px] uppercase text-zinc-500 block mb-1">
                    Payment Method:
                  </span>
                  <span className="font-mono text-zinc-800">
                    {printInvoice.paymentMethod || "UPI / Bank Transfer"}
                  </span>
                </div>
                <div className="text-right">
                  <div className="h-8 border-b border-zinc-400 w-44 ml-auto" />
                  <span className="font-bold text-xs text-zinc-950 mt-1 block">
                    Authorized Signatory
                  </span>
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