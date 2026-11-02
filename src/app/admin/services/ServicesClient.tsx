"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Sliders,
  Plus,
  Edit2,
  Trash2,
  CheckCircle2,
  XCircle,
  X,
  Save,
  Loader2,
  UploadCloud,
  Check,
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
      setFeaturesList([]);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const fd = new FormData();
    fd.append("file", file);

    try {
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: fd,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");

      setEditingService((prev) => (prev ? { ...prev, imageUrl: data.url } : null));
    } catch (err: any) {
      alert("Upload failed: " + err.message);
    } finally {
      setUploading(false);
    }
  };

  const addFeature = () => {
    if (!newFeature.trim()) return;
    setFeaturesList([...featuresList, newFeature.trim()]);
    setNewFeature("");
  };

  const removeFeature = (idx: number) => {
    setFeaturesList(featuresList.filter((_, i) => i !== idx));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingService?.title || !editingService?.slug) {
      alert("Title and slug are required");
      return;
    }

    setSaving(true);
    const payload = {
      title: editingService.title,
      slug: editingService.slug,
      shortDesc: editingService.shortDesc || "",
      fullDesc: editingService.fullDesc || "",
      features: featuresList,
      imageUrl: editingService.imageUrl || "/media/gallery/town-baptist-youth-golden-jubilee.jpg",
      displayOrder: Number(editingService.displayOrder) || 0,
      isPublished: Boolean(editingService.isPublished),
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
      if (!res.ok) throw new Error(data.error || "Failed to save service");

      if (isNew) {
        setServices([...services, data.service]);
      } else {
        setServices(services.map((s) => (s.id === data.service.id ? data.service : s)));
      }
      setEditingService(null);
    } catch (err: any) {
      alert("Save failed: " + err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this service?")) return;
    try {
      const res = await fetch(`/api/admin/services/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Delete failed");
      setServices(services.filter((s) => s.id !== id));
    } catch (err: any) {
      alert(err.message);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-white">Live Services ({services.length})</h2>
          <p className="text-xs text-zinc-400">Add, edit, or publish audio services on the public website</p>
        </div>
        <button
          onClick={() => openEdit()}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-zinc-950 bg-sky-400 hover:bg-sky-300 transition-all shadow-md active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Service</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {services.map((service) => {
          let feats: string[] = [];
          try {
            feats = JSON.parse(service.features);
          } catch (e) {
            feats = [];
          }

          return (
            <div
              key={service.id}
              className="p-6 rounded-2xl bg-zinc-900/40 border border-white/10 flex flex-col justify-between gap-6"
            >
              <div className="flex gap-4">
                <div className="relative w-24 h-24 rounded-xl overflow-hidden bg-zinc-950 shrink-0 border border-white/10">
                  <Image
                    src={service.imageUrl}
                    alt={service.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold uppercase ${
                        service.isPublished
                          ? "bg-emerald-500/20 text-emerald-400"
                          : "bg-zinc-800 text-zinc-400"
                      }`}
                    >
                      {service.isPublished ? "PUBLISHED" : "DRAFT"}
                    </span>
                    <span className="text-[10px] text-zinc-500 font-mono">
                      Order: {service.displayOrder}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-white truncate">{service.title}</h3>
                  <p className="text-xs text-zinc-400 line-clamp-2 mt-1 leading-relaxed">
                    {service.shortDesc}
                  </p>
                </div>
              </div>

              {feats.length > 0 && (
                <div className="text-xs text-zinc-400">
                  <span className="font-semibold text-zinc-300">Deliverables: </span>
                  {feats.slice(0, 3).join(" • ")}
                </div>
              )}

              <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                <span className="text-[11px] font-mono text-zinc-500">/{service.slug}</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => openEdit(service)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-semibold text-zinc-300 hover:text-white transition-colors"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </button>
                  <button
                    onClick={() => handleDelete(service.id)}
                    className="p-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Edit / Create Modal */}
      {editingService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="relative w-full max-w-2xl bg-zinc-900 border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setEditingService(null)}
              className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h2 className="text-xl font-bold text-white mb-6">
              {editingService.id ? "Edit Service" : "Add New Audio Service"}
            </h2>

            <form onSubmit={handleSave} className="space-y-5 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-zinc-300 font-semibold mb-1 uppercase tracking-wider">
                    Service Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={editingService.title || ""}
                    onChange={(e) =>
                      setEditingService({
                        ...editingService,
                        title: e.target.value,
                        slug:
                          editingService.slug ||
                          e.target.value
                            .toLowerCase()
                            .replace(/[^a-z0-9]+/g, "-")
                            .replace(/(^-|-$)/g, ""),
                      })
                    }
                    className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-white"
                  />
                </div>

                <div>
                  <label className="block text-zinc-300 font-semibold mb-1 uppercase tracking-wider">
                    URL Slug *
                  </label>
                  <input
                    type="text"
                    required
                    value={editingService.slug || ""}
                    onChange={(e) => setEditingService({ ...editingService, slug: e.target.value })}
                    className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-white font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-zinc-300 font-semibold mb-1 uppercase tracking-wider">
                  Short Description *
                </label>
                <input
                  type="text"
                  required
                  value={editingService.shortDesc || ""}
                  onChange={(e) =>
                    setEditingService({ ...editingService, shortDesc: e.target.value })
                  }
                  className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-white"
                />
              </div>

              <div>
                <label className="block text-zinc-300 font-semibold mb-1 uppercase tracking-wider">
                  Full Detailed Description *
                </label>
                <textarea
                  rows={4}
                  required
                  value={editingService.fullDesc || ""}
                  onChange={(e) =>
                    setEditingService({ ...editingService, fullDesc: e.target.value })
                  }
                  className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-white"
                />
              </div>

              {/* Image URL & File Upload */}
              <div>
                <label className="block text-zinc-300 font-semibold mb-1 uppercase tracking-wider">
                  Service Photograph / Banner
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    required
                    value={editingService.imageUrl || ""}
                    onChange={(e) =>
                      setEditingService({ ...editingService, imageUrl: e.target.value })
                    }
                    className="flex-1 p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-white font-mono"
                  />
                  <label className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-zinc-200 cursor-pointer flex items-center gap-1.5 transition-colors">
                    <UploadCloud className="w-4 h-4" />
                    <span>{uploading ? "Uploading..." : "Upload File"}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              {/* Deliverables / Feature Tags */}
              <div>
                <label className="block text-zinc-300 font-semibold mb-1 uppercase tracking-wider">
                  Key Deliverables & Specifications
                </label>
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    placeholder="e.g. Tour-grade line array & subwoofer tuning"
                    value={newFeature}
                    onChange={(e) => setNewFeature(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addFeature();
                      }
                    }}
                    className="flex-1 p-2 rounded-xl bg-zinc-950 border border-white/10 text-white"
                  />
                  <button
                    type="button"
                    onClick={addFeature}
                    className="px-3 py-2 rounded-xl bg-sky-500/20 text-sky-400 font-bold hover:bg-sky-500/30"
                  >
                    Add
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {featuresList.map((f, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-zinc-950 text-zinc-300 border border-white/10 text-[11px]"
                    >
                      <span>{f}</span>
                      <button
                        type="button"
                        onClick={() => removeFeature(idx)}
                        className="text-zinc-500 hover:text-red-400"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="block text-zinc-300 font-semibold mb-1 uppercase tracking-wider">
                    Display Order
                  </label>
                  <input
                    type="number"
                    value={editingService.displayOrder ?? 0}
                    onChange={(e) =>
                      setEditingService({
                        ...editingService,
                        displayOrder: parseInt(e.target.value) || 0,
                      })
                    }
                    className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-white"
                  />
                </div>

                <div className="flex items-center gap-3 pt-5">
                  <input
                    type="checkbox"
                    id="isPublished"
                    checked={editingService.isPublished ?? true}
                    onChange={(e) =>
                      setEditingService({ ...editingService, isPublished: e.target.checked })
                    }
                    className="w-4 h-4 rounded border-zinc-700 bg-zinc-950 text-sky-400"
                  />
                  <label htmlFor="isPublished" className="text-zinc-300 font-semibold">
                    Published on Website
                  </label>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setEditingService(null)}
                  className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-zinc-950 bg-sky-400 hover:bg-sky-300 disabled:opacity-50"
                >
                  {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                  <span>Save Service</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
