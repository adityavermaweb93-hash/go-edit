"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Users,
  Search,
  Phone,
  Mail,
  MapPin,
  Building,
  CalendarCheck,
  FileText,
  Trash2,
  Save,
  Loader2,
  X,
  ExternalLink,
  Edit,
  CheckCircle2,
} from "lucide-react";
import { CustomerItem } from "@/lib/contentStore";

interface CustomersClientProps {
  initialCustomers: CustomerItem[];
}

export default function CustomersClient({ initialCustomers }: CustomersClientProps) {
  const [customers, setCustomers] = useState<CustomerItem[]>(initialCustomers);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCustomer, setSelectedCustomer] = useState<CustomerItem | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    whatsappNumber: "",
    organization: "",
    address: "",
    city: "",
    notes: "",
  });
  const [saving, setSaving] = useState(false);

  const filtered = customers.filter((c) => {
    const q = searchQuery.toLowerCase();
    return (
      c.fullName.toLowerCase().includes(q) ||
      c.phone.toLowerCase().includes(q) ||
      (c.email && c.email.toLowerCase().includes(q)) ||
      (c.organization && c.organization.toLowerCase().includes(q)) ||
      (c.city && c.city.toLowerCase().includes(q))
    );
  });

  const openCustomer = (customer: CustomerItem) => {
    setSelectedCustomer(customer);
    setEditForm({
      fullName: customer.fullName || "",
      phone: customer.phone || "",
      email: customer.email || "",
      whatsappNumber: customer.whatsappNumber || customer.phone || "",
      organization: customer.organization || "",
      address: customer.address || "",
      city: customer.city || "Dimapur",
      notes: customer.notes || "",
    });
    setIsEditing(false);
  };

  const closeDrawer = () => {
    setSelectedCustomer(null);
    setIsEditing(false);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCustomer) return;

    setSaving(true);
    try {
      const res = await fetch(`/api/admin/customers/${selectedCustomer.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editForm),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to update customer");

      const updated = data.customer;
      setCustomers(
        customers.map((c) =>
          c.id === updated.id
            ? { ...c, ...updated, totalBookings: c.totalBookings, totalQuotations: c.totalQuotations }
            : c
        )
      );
      setSelectedCustomer({
        ...selectedCustomer,
        ...updated,
      });
      setIsEditing(false);
      alert("Customer updated successfully!");
    } catch (err: any) {
      alert(err.message || "Failed to save customer");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this customer record?")) return;

    try {
      const res = await fetch(`/api/admin/customers/${id}`, { method: "DELETE" });
      if (res.ok) {
        setCustomers(customers.filter((c) => c.id !== id));
        if (selectedCustomer?.id === id) closeDrawer();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const totalClients = customers.length;
  const churchClients = customers.filter(
    (c) =>
      c.organization?.toLowerCase().includes("church") ||
      c.organization?.toLowerCase().includes("ministry") ||
      c.organization?.toLowerCase().includes("baptist")
  ).length;

  return (
    <div className="space-y-5 text-[#c3c4c7] text-xs">
      {/* Top Stats Banner */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-[#1d2327] border border-[#2c3338] rounded p-3.5 shadow-sm">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#8c8f94] block">
            Total Client Profiles
          </span>
          <span className="text-2xl font-black text-white mt-0.5 block">{totalClients}</span>
          <span className="text-[10px] text-emerald-400">Recorded In System</span>
        </div>

        <div className="bg-[#1d2327] border border-[#2c3338] rounded p-3.5 shadow-sm">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#8c8f94] block">
            Churches & Ministries
          </span>
          <span className="text-2xl font-black text-amber-400 mt-0.5 block">{churchClients}</span>
          <span className="text-[10px] text-zinc-400">Workshops & Installations</span>
        </div>

        <div className="bg-[#1d2327] border border-[#2c3338] rounded p-3.5 shadow-sm">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#8c8f94] block">
            Total Event Bookings
          </span>
          <span className="text-2xl font-black text-sky-400 mt-0.5 block">
            {customers.reduce((acc, c) => acc + c.totalBookings, 0)}
          </span>
          <span className="text-[10px] text-zinc-400">All Time</span>
        </div>

        <div className="bg-[#1d2327] border border-[#2c3338] rounded p-3.5 shadow-sm">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#8c8f94] block">
            Total Quotations Issued
          </span>
          <span className="text-2xl font-black text-purple-400 mt-0.5 block">
            {customers.reduce((acc, c) => acc + c.totalQuotations, 0)}
          </span>
          <span className="text-[10px] text-zinc-400">Delivered</span>
        </div>
      </div>

      {/* Search and Action Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-1">
        <div className="relative flex-1 max-w-md">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#8c8f94]" />
          <input
            type="text"
            placeholder="Search clients by name, phone, church/organization, or city..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 bg-[#101520] border border-[#2c3338] rounded text-white text-xs focus:border-[#2271b1] focus:outline-none"
          />
        </div>

        <div className="text-right text-[11px] text-[#8c8f94]">
          Showing <strong>{filtered.length}</strong> of {totalClients} clients
        </div>
      </div>

      {/* Customers Table */}
      <div className="bg-[#1d2327] border border-[#2c3338] rounded shadow-sm overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#191e23] border-b border-[#2c3338] text-[11px] font-bold text-white uppercase tracking-wider select-none">
              <th className="py-2.5 px-3">Client Name</th>
              <th className="py-2.5 px-3">Organization / Church</th>
              <th className="py-2.5 px-3">Contact Details</th>
              <th className="py-2.5 px-3">City / Location</th>
              <th className="py-2.5 px-3">Bookings</th>
              <th className="py-2.5 px-3">Quotations</th>
              <th className="py-2.5 px-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#2c3338]">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-8 text-center text-[#8c8f94]">
                  No customers found. Customers are automatically registered whenever someone books online.
                </td>
              </tr>
            ) : (
              filtered.map((c) => {
                const phoneClean = c.phone.replace(/[^0-9]/g, "");

                return (
                  <tr
                    key={c.id}
                    className="hover:bg-[#13171a] transition-colors group cursor-pointer"
                    onClick={() => openCustomer(c)}
                  >
                    <td className="py-3 px-3 align-top">
                      <div className="font-bold text-white text-[13px] group-hover:text-[#72aee6] transition-colors">
                        {c.fullName}
                      </div>
                      <span className="text-[10px] text-[#8c8f94] block mt-0.5">
                        Added: {new Date(c.createdAt).toLocaleDateString()}
                      </span>
                    </td>

                    <td className="py-3 px-3 align-top">
                      {c.organization ? (
                        <div className="flex items-center gap-1.5 text-zinc-200">
                          <Building className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                          <span className="font-semibold">{c.organization}</span>
                        </div>
                      ) : (
                        <span className="text-[#8c8f94] italic text-[11px]">Individual Client</span>
                      )}
                    </td>

                    <td className="py-3 px-3 align-top">
                      <div className="flex items-center gap-1.5 text-emerald-400 font-mono text-[11px]">
                        <Phone className="w-3 h-3 shrink-0" />
                        <span>{c.phone}</span>
                      </div>
                      {c.email && (
                        <div className="flex items-center gap-1.5 text-[#8c8f94] text-[11px] mt-0.5">
                          <Mail className="w-3 h-3 shrink-0 text-zinc-500" />
                          <span>{c.email}</span>
                        </div>
                      )}
                    </td>

                    <td className="py-3 px-3 align-top">
                      <div className="flex items-center gap-1 text-[11px] text-zinc-300">
                        <MapPin className="w-3 h-3 text-amber-500 shrink-0" />
                        <span>{c.city || "Dimapur"}, {c.state || "Nagaland"}</span>
                      </div>
                    </td>

                    <td className="py-3 px-3 align-top font-mono font-bold text-sky-400">
                      {c.totalBookings}
                    </td>

                    <td className="py-3 px-3 align-top font-mono font-bold text-purple-400">
                      {c.totalQuotations}
                    </td>

                    <td className="py-3 px-3 align-top text-right" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center justify-end gap-1.5">
                        {phoneClean && (
                          <a
                            href={`https://wa.me/${phoneClean}?text=${encodeURIComponent(
                              `Hello ${c.fullName}! This is UD Sounds.`
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1 rounded bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20"
                            title="Chat on WhatsApp"
                          >
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                        <button
                          onClick={() => openCustomer(c)}
                          className="px-2 py-1 rounded bg-[#2271b1] hover:bg-[#135e96] text-white text-[11px] font-semibold flex items-center gap-1"
                        >
                          <Edit className="w-3 h-3" />
                          <span>Profile</span>
                        </button>
                        <button
                          onClick={() => handleDelete(c.id)}
                          className="p-1 rounded text-[#8c8f94] hover:text-[#d63638] hover:bg-[#13171a]"
                          title="Delete customer"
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

      {/* Customer Profile & Edit Modal */}
      {selectedCustomer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs">
          <div className="max-w-xl w-full bg-[#1d2327] border border-[#2c3338] rounded-lg shadow-2xl p-5 sm:p-6 text-xs max-h-[92vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-[#2c3338]">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-amber-400" />
                <div>
                  <h3 className="text-base font-bold text-white">Client Profile</h3>
                  <span className="text-[10px] text-[#8c8f94]">ID: {selectedCustomer.id}</span>
                </div>
              </div>
              <button onClick={closeDrawer} className="p-1 text-[#8c8f94] hover:text-white rounded">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 pt-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-white mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={editForm.fullName}
                    onChange={(e) => setEditForm({ ...editForm, fullName: e.target.value })}
                    className="w-full px-3 py-2 bg-[#101520] border border-[#2c3338] rounded text-white text-xs focus:border-[#2271b1] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-white mb-1">Phone / WhatsApp</label>
                  <input
                    type="tel"
                    required
                    value={editForm.phone}
                    onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                    className="w-full px-3 py-2 bg-[#101520] border border-[#2c3338] rounded text-white text-xs focus:border-[#2271b1] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-white mb-1">Email Address</label>
                  <input
                    type="email"
                    value={editForm.email}
                    onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                    className="w-full px-3 py-2 bg-[#101520] border border-[#2c3338] rounded text-white text-xs focus:border-[#2271b1] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-white mb-1">Church / Organization</label>
                  <input
                    type="text"
                    placeholder="e.g. Town Baptist Church"
                    value={editForm.organization}
                    onChange={(e) => setEditForm({ ...editForm, organization: e.target.value })}
                    className="w-full px-3 py-2 bg-[#101520] border border-[#2c3338] rounded text-white text-xs focus:border-[#2271b1] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-white mb-1">City</label>
                  <input
                    type="text"
                    value={editForm.city}
                    onChange={(e) => setEditForm({ ...editForm, city: e.target.value })}
                    className="w-full px-3 py-2 bg-[#101520] border border-[#2c3338] rounded text-white text-xs focus:border-[#2271b1] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-white mb-1">Street Address</label>
                  <input
                    type="text"
                    value={editForm.address}
                    onChange={(e) => setEditForm({ ...editForm, address: e.target.value })}
                    className="w-full px-3 py-2 bg-[#101520] border border-[#2c3338] rounded text-white text-xs focus:border-[#2271b1] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-white mb-1">Client Notes</label>
                <textarea
                  rows={3}
                  value={editForm.notes}
                  onChange={(e) => setEditForm({ ...editForm, notes: e.target.value })}
                  placeholder="Record customer preferences, past sound engineers, preferred microphones, etc..."
                  className="w-full px-3 py-2 bg-[#101520] border border-[#2c3338] rounded text-white text-xs focus:border-[#2271b1] focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-[#2c3338]">
                <a
                  href={`https://wa.me/${selectedCustomer.phone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
                    `Hello ${selectedCustomer.fullName}! This is UD Sounds.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2 rounded bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Open WhatsApp</span>
                </a>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={closeDrawer}
                    className="px-4 py-2 rounded bg-[#101520] hover:bg-[#191e23] text-[#c3c4c7] font-semibold border border-[#2c3338]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="px-5 py-2 rounded bg-[#2271b1] hover:bg-[#135e96] text-white font-bold flex items-center gap-2"
                  >
                    {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
                    <span>Save Customer Profile</span>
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