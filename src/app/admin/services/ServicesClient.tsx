"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Sliders,
  Plus,
  Trash2,
  CheckCircle2,
  XCircle,
  X,
  Save,
  Loader2,
  UploadCloud,
  Check,
  Search,
  ExternalLink,
  ChevronDown,
  Layers,
  Calendar,
} from "lucide-react";

interface ServiceItem {
  id: string;
  title: string;
  slug: string;
  shortDesc: string;
  fullDesc: string;
  features: string;
  imageUrl: string;
  displayOrder: number;
  isPublished: boolean;
}

export default function ServicesClient({
  initialServices,
}: {
  initialServices: ServiceItem[];
}) {
  const [services, setServices] = useState<ServiceItem[]>(initialServices);
  const [editingService, setEditingService] = useState<Partial<ServiceItem> | null>(null);
  const [featuresList, setFeaturesList] = useState<string[]>([]);
  const [newFeature, setNewFeature] = useState("");
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterTab, setFilterTab] = useState<"all" | "published" | "draft">("all");

  const openEdit = (srv?: ServiceItem) => {
    if (srv) {
      setEditingService(srv);
      try {
        setFeaturesList(JSON.parse(srv.features));
      } catch (e) {
        setFeaturesList([]);
      }
    } else {
      setEditingService({
        title: "",
        slug: "",
        shortDesc: "",
        fullDesc: "",
        imageUrl: "/media/gallery/town-baptist-youth-golden-jubilee.jpg",
        displayOrder: services.length + 1,
        isPublished: true,
      });
      setFeaturesList([
        "Dedicated Sound Reinforcement & Stage Monitor Mix",
        "Yamaha TF Series Digital Mixing Console",
        "Direct Multitrack Live Board Audio Capture",
      ]);
    }
  };

  const closeEdit = () => {
    setEditingService(null);
    setFeaturesList([]);
    setNewFeature("");
  };

  const addFeature = () => {
    if (newFeature.trim()) {
      setFeaturesList([...featuresList, newFeature.trim()]);
      setNewFeature("");
    }
  };

  const removeFeature = (idx: number) => {
    setFeaturesList(featuresList.filter((_, i) => i !== idx));
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("category", "services");

    try {
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (data.url) {
        setEditingService((prev) => (prev ? { ...prev, imageUrl: data.url } : null));
      }
    } catch (err) {
      console.error("Upload failed", err);
      alert("Image upload failed. You can paste an image path manually.");
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingService?.title) return;

    setSaving(true);
    const payload = {
      ...editingService,
      features: JSON.stringify(featuresList),
      slug:
        editingService.slug?.trim() ||
        editingService.title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    };

    try {
      const isNew = !editingService.id;
      const url = isNew ? "/api/admin/services" : `/api/admin/services/${editingService.id}`;
      const method = isNew ? "POST" : "PUT";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      const savedItem = data.service || data;

      if (isNew) {
        setServices([...services, savedItem]);
      } else {
        setServices(services.map((s) => (s.id === savedItem.id ? savedItem : s)));
      }

      closeEdit();
    } catch (err) {
      console.error("Save error", err);
      alert("Failed to save service. Check console for details.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to move this service to Trash?")) return;

    try {
      await fetch(`/api/admin/services/${id}`, { method: "DELETE" });
      setServices(services.filter((s) => s.id !== id));
      if (editingService?.id === id) closeEdit();
    } catch (err) {
      console.error("Delete failed", err);
    }
  };

  // Filtered services
  const filteredServices = services.filter((srv) => {
    const matchesSearch =
      srv.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      srv.shortDesc.toLowerCase().includes(searchQuery.toLowerCase());
    if (filterTab === "published") return matchesSearch && srv.isPublished;
    if (filterTab === "draft") return matchesSearch && !srv.isPublished;
    return matchesSearch;
  });

  return (
    <div className="space-y-4 text-[#c3c4c7] text-xs">
      {/* ============================================================== */}
      {/* 1. WORDPRESS HEADER WITH "ADD NEW" BUTTON                      */}
      {/* ============================================================== */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-[#2c3338]">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-bold text-white tracking-tight">Audio Services</h1>
          {!editingService && (
            <button
              onClick={() => openEdit()}
              className="px-2.5 py-1 rounded border border-[#2271b1] bg-[#1d2327] hover:bg-[#2271b1] text-[#72aee6] hover:text-white font-semibold text-xs transition-colors shadow-sm"
            >
              Add New Service
            </button>
          )}
        </div>

        {/* WordPress Search Box */}
        {!editingService && (
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <div className="relative w-full sm:w-auto">
              <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-zinc-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Services..."
                className="pl-8 pr-3 py-1.5 sm:py-1 bg-[#101520] border border-[#2c3338] rounded text-white text-xs focus:border-[#2271b1] focus:outline-none w-full sm:w-60"
              />
            </div>
          </div>
        )}
      </div>

      {/* ============================================================== */}
      {/* 2. IF EDITING: WORDPRESS 2-COLUMN POST EDITOR                  */}
      {/* ============================================================== */}
      {editingService ? (
        <form onSubmit={handleSave} className="space-y-6 pt-2">
          {/* Breadcrumb back to list */}
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={closeEdit}
              className="text-xs text-[#72aee6] hover:underline"
            >
              &larr; Back to All Services
            </button>
            <span className="text-xs text-zinc-400 font-mono">
              {editingService.id ? `Editing Post #${editingService.id.slice(0, 8)}` : "Draft New Service"}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* LEFT 70% COLUMN: MAIN POST CONTENT */}
            <div className="lg:col-span-8 space-y-4">
              {/* Title Input (Classic Big WP Title) */}
              <div>
                <input
                  type="text"
                  required
                  value={editingService.title || ""}
                  onChange={(e) =>
                    setEditingService({ ...editingService, title: e.target.value })
                  }
                  placeholder="Add title"
                  className="w-full px-4 py-3 bg-[#1d2327] border border-[#2c3338] rounded text-xl font-bold text-white placeholder-zinc-500 focus:border-[#2271b1] focus:outline-none shadow-sm"
                />
              </div>

              {/* Permalink / Slug preview */}
              <div className="text-[11px] text-[#8c8f94] flex items-center gap-1.5 px-1 font-mono">
                <span>Permalink:</span>
                <span className="text-zinc-400">https://udsounds.in/services#</span>
                <input
                  type="text"
                  value={editingService.slug || ""}
                  onChange={(e) =>
                    setEditingService({ ...editingService, slug: e.target.value })
                  }
                  placeholder="auto-generated-slug"
                  className="px-2 py-0.5 bg-[#101520] border border-[#2c3338] rounded text-amber-400 text-[11px] focus:outline-none"
                />
              </div>

              {/* Short Description */}
              <div className="bg-[#1d2327] border border-[#2c3338] rounded p-4 shadow-sm">
                <label className="block text-xs font-bold text-white mb-1.5">
                  Service Excerpt / Summary
                </label>
                <textarea
                  rows={2}
                  required
                  value={editingService.shortDesc || ""}
                  onChange={(e) =>
                    setEditingService({ ...editingService, shortDesc: e.target.value })
                  }
                  placeholder="Brief 1-2 sentence overview shown on homepage cards..."
                  className="w-full px-3 py-2 bg-[#101520] border border-[#2c3338] rounded text-zinc-200 text-xs focus:border-[#2271b1] focus:outline-none"
                />
              </div>

              {/* Full Detailed Description */}
              <div className="bg-[#1d2327] border border-[#2c3338] rounded p-4 shadow-sm">
                <label className="block text-xs font-bold text-white mb-1.5">
                  Detailed Service Description & Scope
                </label>
                <textarea
                  rows={6}
                  required
                  value={editingService.fullDesc || ""}
                  onChange={(e) =>
                    setEditingService({ ...editingService, fullDesc: e.target.value })
                  }
                  placeholder="Comprehensive technical breakdown of sound hardware, acoustic coverage, and crew deliverables..."
                  className="w-full px-3 py-2 bg-[#101520] border border-[#2c3338] rounded text-zinc-200 text-xs focus:border-[#2271b1] focus:outline-none"
                />
              </div>

              {/* Features / Deliverables Metabox */}
              <div className="bg-[#1d2327] border border-[#2c3338] rounded p-4 shadow-sm">
                <label className="block text-xs font-bold text-white mb-1">
                  Key Deliverables & Specifications
                </label>
                <p className="text-[11px] text-[#8c8f94] mb-3">
                  Checklist items displayed on the public services page and homepage cards.
                </p>

                <div className="space-y-2 mb-3">
                  {featuresList.map((feat, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between gap-2 p-2 rounded bg-[#101520] border border-[#2c3338]"
                    >
                      <span className="text-xs text-zinc-200 flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        {feat}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeFeature(idx)}
                        className="text-red-400 hover:text-red-300 p-1"
                        title="Remove deliverable"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newFeature}
                    onChange={(e) => setNewFeature(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addFeature())}
                    placeholder="Add deliverable (e.g. Yamaha TF3 console + 4 wedges)..."
                    className="flex-1 px-3 py-1.5 bg-[#101520] border border-[#2c3338] rounded text-zinc-200 text-xs focus:border-[#2271b1] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={addFeature}
                    className="px-3 py-1.5 bg-[#2c3338] hover:bg-[#3c434a] text-white rounded text-xs font-semibold"
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>

            {/* RIGHT 30% COLUMN: WORDPRESS METABOXES */}
            <div className="lg:col-span-4 space-y-4">
              {/* Metabox 1: Publish */}
              <div className="bg-[#1d2327] border border-[#2c3338] rounded shadow-sm">
                <div className="px-4 py-2.5 border-b border-[#2c3338] font-bold text-white text-xs">
                  Publish
                </div>
                <div className="p-4 space-y-3 text-xs">
                  <div className="flex items-center justify-between py-1 border-b border-[#2c3338]">
                    <span className="text-[#8c8f94]">Status:</span>
                    <label className="flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={editingService.isPublished ?? true}
                        onChange={(e) =>
                          setEditingService({ ...editingService, isPublished: e.target.checked })
                        }
                        className="accent-[#2271b1]"
                      />
                      <strong className="text-white">
                        {editingService.isPublished ? "Published" : "Draft"}
                      </strong>
                    </label>
                  </div>

                  <div className="flex items-center justify-between py-1 border-b border-[#2c3338]">
                    <span className="text-[#8c8f94]">Visibility:</span>
                    <strong className="text-white">Public</strong>
                  </div>

                  <div className="flex items-center justify-between py-1">
                    <span className="text-[#8c8f94]">Display Order:</span>
                    <input
                      type="number"
                      min={1}
                      max={99}
                      value={editingService.displayOrder || 1}
                      onChange={(e) =>
                        setEditingService({
                          ...editingService,
                          displayOrder: parseInt(e.target.value) || 1,
                        })
                      }
                      className="w-16 px-2 py-0.5 bg-[#101520] border border-[#2c3338] rounded text-white text-xs text-center"
                    />
                  </div>
                </div>

                <div className="px-4 py-3 bg-[#191e23] border-t border-[#2c3338] flex items-center justify-between">
                  {editingService.id ? (
                    <button
                      type="button"
                      onClick={() => handleDelete(editingService.id!)}
                      className="text-xs text-[#d63638] hover:underline"
                    >
                      Move to trash
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={closeEdit}
                      className="text-xs text-[#a7aaad] hover:underline"
                    >
                      Cancel
                    </button>
                  )}

                  <button
                    type="submit"
                    disabled={saving}
                    className="inline-flex items-center gap-2 px-4 py-1.5 rounded bg-[#2271b1] hover:bg-[#135e96] text-white font-bold text-xs shadow-sm transition-colors disabled:opacity-50"
                  >
                    {saving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                    <span>{editingService.id ? "Update" : "Publish"}</span>
                  </button>
                </div>
              </div>

              {/* Metabox 2: Featured Image */}
              <div className="bg-[#1d2327] border border-[#2c3338] rounded shadow-sm">
                <div className="px-4 py-2.5 border-b border-[#2c3338] font-bold text-white text-xs">
                  Featured Image
                </div>
                <div className="p-4 space-y-3 text-xs">
                  {editingService.imageUrl && (
                    <div className="relative aspect-video rounded overflow-hidden bg-black border border-[#2c3338]">
                      <Image
                        src={editingService.imageUrl}
                        alt="Service Image"
                        fill
                        className="object-cover"
                      />
                    </div>
                  )}

                  <div className="space-y-2">
                    <label className="block text-[11px] text-[#8c8f94]">
                      Image URL or Upload from Computer:
                    </label>
                    <input
                      type="text"
                      value={editingService.imageUrl || ""}
                      onChange={(e) =>
                        setEditingService({ ...editingService, imageUrl: e.target.value })
                      }
                      placeholder="/media/gallery/..."
                      className="w-full px-2.5 py-1.5 bg-[#101520] border border-[#2c3338] rounded text-white text-xs font-mono"
                    />

                    <div className="flex items-center gap-2 pt-1">
                      <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1 bg-[#2c3338] hover:bg-[#3c434a] text-white rounded text-xs font-semibold">
                        <UploadCloud className="w-3.5 h-3.5" />
                        <span>{uploading ? "Uploading..." : "Upload New File"}</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="hidden"
                          disabled={uploading}
                        />
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </form>
      ) : (
        /* ============================================================== */
        /* 3. WORDPRESS TABLE LIST VIEW (wp-admin/edit.php)               */
        /* ============================================================== */
        <div className="space-y-3">
          {/* Status Tabs: All | Published | Draft */}
          <div className="flex items-center gap-2 text-xs border-b border-[#2c3338] pb-2 text-[#8c8f94]">
            <button
              onClick={() => setFilterTab("all")}
              className={`hover:text-[#72aee6] ${filterTab === "all" ? "text-white font-bold" : ""}`}
            >
              All <span className="opacity-60">({services.length})</span>
            </button>
            <span>|</span>
            <button
              onClick={() => setFilterTab("published")}
              className={`hover:text-[#72aee6] ${filterTab === "published" ? "text-white font-bold" : ""}`}
            >
              Published{" "}
              <span className="opacity-60">
                ({services.filter((s) => s.isPublished).length})
              </span>
            </button>
            <span>|</span>
            <button
              onClick={() => setFilterTab("draft")}
              className={`hover:text-[#72aee6] ${filterTab === "draft" ? "text-white font-bold" : ""}`}
            >
              Drafts{" "}
              <span className="opacity-60">
                ({services.filter((s) => !s.isPublished).length})
              </span>
            </button>
          </div>

          {/* WordPress Table Container */}
          <div className="bg-[#1d2327] border border-[#2c3338] rounded shadow-sm overflow-x-auto">
            <table className="w-full min-w-[620px] text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-[#2c3338] bg-[#161a1d] text-[#c3c4c7] font-bold">
                  <th className="py-2.5 px-3 w-8">
                    <input type="checkbox" className="accent-[#2271b1]" />
                  </th>
                  <th className="py-2.5 px-3">Title</th>
                  <th className="py-2.5 px-3 hidden sm:table-cell">Slug / Anchor</th>
                  <th className="py-2.5 px-3 hidden md:table-cell">Deliverables</th>
                  <th className="py-2.5 px-3 text-center w-20">Order</th>
                  <th className="py-2.5 px-3 text-center w-24">Status</th>
                  <th className="py-2.5 px-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2c3338]">
                {filteredServices.map((service) => {
                  let featCount = 0;
                  try {
                    featCount = JSON.parse(service.features).length;
                  } catch (e) {
                    featCount = 0;
                  }

                  return (
                    <tr
                      key={service.id}
                      className="group hover:bg-[#161c28] transition-colors"
                    >
                      <td className="py-3 px-3">
                        <input type="checkbox" className="accent-[#2271b1]" />
                      </td>

                      <td className="py-3 px-3">
                        <div className="flex items-center gap-2.5">
                          <div className="relative w-10 h-8 rounded overflow-hidden bg-black shrink-0 border border-[#2c3338]">
                            <Image
                              src={service.imageUrl}
                              alt={service.title}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div>
                            <button
                              onClick={() => openEdit(service)}
                              className="font-bold text-white hover:text-[#72aee6] text-left leading-tight"
                            >
                              {service.title}
                            </button>

                            {/* WP-style hover action links */}
                            <div className="flex items-center gap-2 text-[10px] text-[#8c8f94] mt-1 opacity-80 group-hover:opacity-100">
                              <button
                                onClick={() => openEdit(service)}
                                className="text-[#72aee6] hover:underline"
                              >
                                Edit
                              </button>
                              <span>|</span>
                              <button
                                onClick={() => handleDelete(service.id)}
                                className="text-[#d63638] hover:underline"
                              >
                                Trash
                              </button>
                              <span>|</span>
                              <Link
                                href={`/services#${service.slug}`}
                                target="_blank"
                                className="text-[#72aee6] hover:underline"
                              >
                                View
                              </Link>
                            </div>
                          </div>
                        </div>
                      </td>

                      <td className="py-3 px-3 hidden sm:table-cell font-mono text-[11px] text-zinc-400">
                        #{service.slug}
                      </td>

                      <td className="py-3 px-3 hidden md:table-cell text-zinc-300">
                        <span className="px-2 py-0.5 rounded bg-[#101520] border border-[#2c3338] text-[11px]">
                          {featCount} specs
                        </span>
                      </td>

                      <td className="py-3 px-3 text-center font-mono text-zinc-300">
                        {service.displayOrder}
                      </td>

                      <td className="py-3 px-3 text-center">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            service.isPublished
                              ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                              : "bg-zinc-800 text-zinc-400 border border-zinc-700"
                          }`}
                        >
                          {service.isPublished ? "Published" : "Draft"}
                        </span>
                      </td>

                      <td className="py-3 px-3 text-right">
                        <button
                          onClick={() => openEdit(service)}
                          className="px-2.5 py-1 rounded bg-[#2c3338] hover:bg-[#3c434a] text-white text-xs font-semibold transition-colors"
                        >
                          Edit
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between text-[11px] text-[#8c8f94] pt-2">
            <span>Showing {filteredServices.length} items</span>
            <div className="flex items-center gap-1">
              <span className="px-2 py-0.5 rounded bg-[#1d2327] border border-[#2c3338] text-white">
                1
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
