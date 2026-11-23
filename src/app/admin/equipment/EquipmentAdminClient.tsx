"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { EquipmentItem, EquipmentCategoryItem } from "@/lib/contentStore";
import {
  Radio,
  Plus,
  Trash2,
  Edit2,
  CheckCircle2,
  AlertCircle,
  X,
  Save,
  Loader2,
  Search,
  ExternalLink,
  Sparkles,
  SlidersHorizontal,
  Package,
} from "lucide-react";

interface EquipmentAdminClientProps {
  initialEquipment: EquipmentItem[];
  categories: EquipmentCategoryItem[];
}

export default function EquipmentAdminClient({
  initialEquipment,
  categories,
}: EquipmentAdminClientProps) {
  const [equipmentList, setEquipmentList] = useState<EquipmentItem[]>(initialEquipment);
  const [editingItem, setEditingItem] = useState<Partial<EquipmentItem> | null>(null);
  const [specsList, setSpecsList] = useState<string[]>([]);
  const [newSpec, setNewSpec] = useState("");
  const [saving, setSaving] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCat, setSelectedCat] = useState("ALL");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const openEdit = (item?: EquipmentItem) => {
    if (item) {
      setEditingItem({ ...item });
      try {
        setSpecsList(JSON.parse(item.specifications));
      } catch (e) {
        setSpecsList([]);
      }
    } else {
      setEditingItem({
        name: "",
        slug: "",
        brand: "",
        model: "",
        categoryId: categories[0]?.id || "",
        description: "",
        specifications: "[]",
        mainImage: "/media/gallery/yamaha-tf3-live-mixing.jpg",
        totalQuantity: 1,
        availableQuantity: 1,
        rentalPrice: null,
        showPrice: false,
        status: "AVAILABLE",
        isFeatured: false,
        displayOrder: equipmentList.length + 1,
      });
      setSpecsList([]);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem?.name || !editingItem?.brand || !editingItem?.categoryId) {
      alert("Name, brand, and category are required.");
      return;
    }

    setSaving(true);
    try {
      const payload = {
        ...editingItem,
        specifications: specsList,
      };

      const isNew = !editingItem.id;
      const url = isNew ? "/api/admin/equipment" : `/api/admin/equipment/${editingItem.id}`;
      const method = isNew ? "POST" : "PUT";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Failed to save equipment");
      }

      const data = await res.json();
      if (isNew) {
        setEquipmentList([data.equipment, ...equipmentList]);
      } else {
        setEquipmentList(equipmentList.map((item) => (item.id === data.equipment.id ? data.equipment : item)));
      }

      setEditingItem(null);
    } catch (err: any) {
      alert(err.message || "Failed to save equipment");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to delete "${name}" from inventory?`)) return;

    try {
      const res = await fetch(`/api/admin/equipment/${id}`, { method: "DELETE" });
      if (res.ok) {
        setEquipmentList(equipmentList.filter((item) => item.id !== id));
      } else {
        alert("Failed to delete equipment.");
      }
    } catch (e) {
      alert("Error deleting equipment.");
    }
  };

  const addSpec = () => {
    if (newSpec.trim()) {
      setSpecsList([...specsList, newSpec.trim()]);
      setNewSpec("");
    }
  };

  const removeSpec = (index: number) => {
    setSpecsList(specsList.filter((_, idx) => idx !== index));
  };

  const filtered = equipmentList.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.model && item.model.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCat = selectedCat === "ALL" || item.categoryId === selectedCat;
    const matchesStatus = statusFilter === "ALL" || item.status === statusFilter;

    return matchesSearch && matchesCat && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* WordPress Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#c3c4c7]">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-normal text-[#1d2327]">Equipment Inventory</h1>
          <button
            onClick={() => openEdit()}
            className="px-3 py-1 text-xs font-semibold rounded bg-[#f6f7f7] text-[#2271b1] border border-[#2271b1] hover:bg-[#2271b1] hover:text-white transition-colors"
          >
            Add New Equipment
          </button>
        </div>

        <div className="text-xs text-[#50575e]">
          Total Inventory: <strong className="text-[#1d2327]">{equipmentList.length} units</strong>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-3 bg-white border border-[#c3c4c7] rounded shadow-xs">
        <div className="flex flex-wrap items-center gap-2">
          {/* Status Tabs */}
          <div className="flex items-center text-xs border border-zinc-200 rounded overflow-hidden">
            <button
              onClick={() => setStatusFilter("ALL")}
              className={`px-3 py-1.5 font-medium ${statusFilter === "ALL" ? "bg-[#2271b1] text-white" : "bg-zinc-50 text-zinc-700 hover:bg-zinc-100"}`}
            >
              All ({equipmentList.length})
            </button>
            <button
              onClick={() => setStatusFilter("AVAILABLE")}
              className={`px-3 py-1.5 font-medium ${statusFilter === "AVAILABLE" ? "bg-[#2271b1] text-white" : "bg-zinc-50 text-zinc-700 hover:bg-zinc-100"}`}
            >
              Available ({equipmentList.filter((e) => e.status === "AVAILABLE").length})
            </button>
            <button
              onClick={() => setStatusFilter("RENTED")}
              className={`px-3 py-1.5 font-medium ${statusFilter === "RENTED" ? "bg-[#2271b1] text-white" : "bg-zinc-50 text-zinc-700 hover:bg-zinc-100"}`}
            >
              Rented ({equipmentList.filter((e) => e.status === "RENTED").length})
            </button>
          </div>

          {/* Category Dropdown */}
          <select
            value={selectedCat}
            onChange={(e) => setSelectedCat(e.target.value)}
            className="text-xs px-2.5 py-1.5 border border-[#8c8f94] rounded bg-white text-[#2c3338] focus:border-[#2271b1] outline-none"
          >
            <option value="ALL">All Categories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        {/* Search */}
        <div className="relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search equipment..."
            className="text-xs pl-8 pr-3 py-1.5 border border-[#8c8f94] rounded w-full sm:w-60 focus:border-[#2271b1] outline-none"
          />
          <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
        </div>
      </div>

      {/* Equipment Table */}
      <div className="bg-white border border-[#c3c4c7] rounded overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[#f6f7f7] border-b border-[#c3c4c7] text-[#2c3338] font-semibold">
                <th className="py-2.5 px-3 w-14">Image</th>
                <th className="py-2.5 px-3">Equipment Name & Model</th>
                <th className="py-2.5 px-3">Category</th>
                <th className="py-2.5 px-3">Stock / Quantity</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 px-3">Rental Rate</th>
                <th className="py-2.5 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f0f0f1]">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-[#50575e]">
                    No equipment found matching criteria.
                  </td>
                </tr>
              ) : (
                filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-[#f9f9f9] transition-colors">
                    {/* Thumbnail */}
                    <td className="py-2.5 px-3">
                      <div className="relative w-11 h-8 rounded bg-zinc-900 overflow-hidden border border-zinc-200">
                        <Image src={item.mainImage} alt={item.name} fill className="object-cover" />
                      </div>
                    </td>

                    {/* Name */}
                    <td className="py-2.5 px-3">
                      <div className="font-bold text-[#1d2327] hover:text-[#2271b1] cursor-pointer" onClick={() => openEdit(item)}>
                        {item.name}
                      </div>
                      <div className="text-[11px] text-[#50575e] flex items-center gap-2 mt-0.5 font-mono">
                        <span>Brand: {item.brand}</span>
                        {item.model && <span>• Model: {item.model}</span>}
                        {item.isFeatured && (
                          <span className="text-amber-600 font-bold flex items-center gap-0.5">
                            <Sparkles className="w-2.5 h-2.5" /> Featured
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Category */}
                    <td className="py-2.5 px-3 text-[#50575e]">
                      {item.category?.name || "General"}
                    </td>

                    {/* Quantity */}
                    <td className="py-2.5 px-3 font-mono">
                      <span className="font-bold text-zinc-900">{item.availableQuantity}</span>
                      <span className="text-zinc-500"> / {item.totalQuantity} total</span>
                    </td>

                    {/* Status */}
                    <td className="py-2.5 px-3">
                      <span
                        className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                          item.status === "AVAILABLE"
                            ? "bg-emerald-100 text-emerald-800"
                            : item.status === "RENTED"
                            ? "bg-amber-100 text-amber-800"
                            : "bg-rose-100 text-rose-800"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>

                    {/* Price */}
                    <td className="py-2.5 px-3 text-[#50575e] font-mono">
                      {item.rentalPrice ? `₹${item.rentalPrice.toLocaleString()}` : "On Quote"}
                    </td>

                    {/* Actions */}
                    <td className="py-2.5 px-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/equipment/${item.slug}`}
                          target="_blank"
                          className="text-[#2271b1] hover:underline flex items-center gap-0.5"
                          title="View on public site"
                        >
                          <ExternalLink className="w-3 h-3" />
                        </Link>
                        <button
                          onClick={() => openEdit(item)}
                          className="text-[#2271b1] hover:underline"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(item.id, item.name)}
                          className="text-[#b32d2e] hover:underline"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit / Add Modal Dialog */}
      {editingItem && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-2xl border border-[#c3c4c7] max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#c3c4c7] bg-[#f6f7f7]">
              <h2 className="text-base font-bold text-[#1d2327]">
                {editingItem.id ? `Edit Equipment: ${editingItem.name}` : "Add New Audio Equipment"}
              </h2>
              <button
                onClick={() => setEditingItem(null)}
                className="text-zinc-500 hover:text-zinc-800 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSave} className="p-6 space-y-4 text-xs text-left">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div className="sm:col-span-2">
                  <label className="block font-semibold text-[#1d2327] mb-1">Equipment Name *</label>
                  <input
                    type="text"
                    required
                    value={editingItem.name || ""}
                    onChange={(e) => setEditingItem({ ...editingItem, name: e.target.value })}
                    placeholder="e.g. Yamaha TF3 24-Channel Digital Console"
                    className="w-full px-3 py-2 border border-[#8c8f94] rounded text-xs focus:border-[#2271b1] outline-none"
                  />
                </div>

                {/* Brand */}
                <div>
                  <label className="block font-semibold text-[#1d2327] mb-1">Brand *</label>
                  <input
                    type="text"
                    required
                    value={editingItem.brand || ""}
                    onChange={(e) => setEditingItem({ ...editingItem, brand: e.target.value })}
                    placeholder="e.g. Yamaha, Shure, JBL"
                    className="w-full px-3 py-2 border border-[#8c8f94] rounded text-xs focus:border-[#2271b1] outline-none"
                  />
                </div>

                {/* Model */}
                <div>
                  <label className="block font-semibold text-[#1d2327] mb-1">Model</label>
                  <input
                    type="text"
                    value={editingItem.model || ""}
                    onChange={(e) => setEditingItem({ ...editingItem, model: e.target.value })}
                    placeholder="e.g. TF3, SUB-218"
                    className="w-full px-3 py-2 border border-[#8c8f94] rounded text-xs focus:border-[#2271b1] outline-none"
                  />
                </div>

                {/* Category */}
                <div>
                  <label className="block font-semibold text-[#1d2327] mb-1">Category *</label>
                  <select
                    value={editingItem.categoryId || ""}
                    onChange={(e) => setEditingItem({ ...editingItem, categoryId: e.target.value })}
                    className="w-full px-3 py-2 border border-[#8c8f94] rounded text-xs focus:border-[#2271b1] outline-none bg-white"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Status */}
                <div>
                  <label className="block font-semibold text-[#1d2327] mb-1">Availability Status</label>
                  <select
                    value={editingItem.status || "AVAILABLE"}
                    onChange={(e) => setEditingItem({ ...editingItem, status: e.target.value })}
                    className="w-full px-3 py-2 border border-[#8c8f94] rounded text-xs focus:border-[#2271b1] outline-none bg-white"
                  >
                    <option value="AVAILABLE">AVAILABLE</option>
                    <option value="RENTED">RENTED</option>
                    <option value="MAINTENANCE">MAINTENANCE</option>
                  </select>
                </div>

                {/* Total Quantity */}
                <div>
                  <label className="block font-semibold text-[#1d2327] mb-1">Total Quantity In Stock</label>
                  <input
                    type="number"
                    min="1"
                    value={editingItem.totalQuantity ?? 1}
                    onChange={(e) =>
                      setEditingItem({
                        ...editingItem,
                        totalQuantity: Number(e.target.value),
                        availableQuantity: Number(e.target.value),
                      })
                    }
                    className="w-full px-3 py-2 border border-[#8c8f94] rounded text-xs focus:border-[#2271b1] outline-none"
                  />
                </div>

                {/* Available Quantity */}
                <div>
                  <label className="block font-semibold text-[#1d2327] mb-1">Currently Available Quantity</label>
                  <input
                    type="number"
                    min="0"
                    value={editingItem.availableQuantity ?? 1}
                    onChange={(e) => setEditingItem({ ...editingItem, availableQuantity: Number(e.target.value) })}
                    className="w-full px-3 py-2 border border-[#8c8f94] rounded text-xs focus:border-[#2271b1] outline-none"
                  />
                </div>

                {/* Rental Price */}
                <div>
                  <label className="block font-semibold text-[#1d2327] mb-1">Rental Rate (₹ / Day, Optional)</label>
                  <input
                    type="number"
                    value={editingItem.rentalPrice || ""}
                    onChange={(e) => setEditingItem({ ...editingItem, rentalPrice: e.target.value ? Number(e.target.value) : null })}
                    placeholder="Leave empty for Custom Quote"
                    className="w-full px-3 py-2 border border-[#8c8f94] rounded text-xs focus:border-[#2271b1] outline-none"
                  />
                </div>

                {/* Image URL */}
                <div>
                  <label className="block font-semibold text-[#1d2327] mb-1">Main Image Path / URL</label>
                  <input
                    type="text"
                    value={editingItem.mainImage || ""}
                    onChange={(e) => setEditingItem({ ...editingItem, mainImage: e.target.value })}
                    className="w-full px-3 py-2 border border-[#8c8f94] rounded text-xs focus:border-[#2271b1] outline-none"
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block font-semibold text-[#1d2327] mb-1">Description</label>
                <textarea
                  rows={3}
                  value={editingItem.description || ""}
                  onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
                  placeholder="Equipment acoustic role, inputs, amplification type..."
                  className="w-full px-3 py-2 border border-[#8c8f94] rounded text-xs focus:border-[#2271b1] outline-none"
                />
              </div>

              {/* Specifications List */}
              <div>
                <label className="block font-semibold text-[#1d2327] mb-1">Key Technical Specifications</label>
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={newSpec}
                    onChange={(e) => setNewSpec(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addSpec();
                      }
                    }}
                    placeholder="e.g. 24 analog XLR inputs, Max SPL: 138 dB peak..."
                    className="flex-1 px-3 py-1.5 border border-[#8c8f94] rounded text-xs outline-none"
                  />
                  <button
                    type="button"
                    onClick={addSpec}
                    className="px-3 py-1.5 rounded bg-[#f6f7f7] border border-[#2271b1] text-[#2271b1] font-semibold hover:bg-[#2271b1] hover:text-white transition-colors"
                  >
                    Add Spec
                  </button>
                </div>

                <div className="space-y-1.5 max-h-36 overflow-y-auto">
                  {specsList.map((spec, i) => (
                    <div key={i} className="flex items-center justify-between p-2 rounded bg-zinc-50 border border-zinc-200">
                      <span>• {spec}</span>
                      <button type="button" onClick={() => removeSpec(i)} className="text-rose-600 hover:text-rose-800">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Featured checkbox */}
              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="featured-check"
                  checked={editingItem.isFeatured || false}
                  onChange={(e) => setEditingItem({ ...editingItem, isFeatured: e.target.checked })}
                  className="rounded border-[#8c8f94]"
                />
                <label htmlFor="featured-check" className="font-semibold text-[#1d2327] cursor-pointer">
                  Feature on Homepage Hardware Highlights
                </label>
              </div>

              {/* Modal Actions */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#c3c4c7]">
                <button
                  type="button"
                  onClick={() => setEditingItem(null)}
                  className="px-4 py-2 rounded border border-[#8c8f94] text-[#2c3338] hover:bg-[#f6f7f7]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2 rounded bg-[#2271b1] hover:bg-[#135e96] text-white font-bold flex items-center gap-1.5 transition-colors"
                >
                  {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                  <span>Save Equipment</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
