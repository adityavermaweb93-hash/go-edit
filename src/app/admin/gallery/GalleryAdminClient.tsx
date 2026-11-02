"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Image as ImageIcon,
  Plus,
  Trash2,
  Edit2,
  ExternalLink,
  Instagram,
  UploadCloud,
  Save,
  Loader2,
  X,
  Star,
} from "lucide-react";

interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  imageUrl: string;
  thumbUrl: string | null;
  sourcePostUrl: string | null;
  displayOrder: number;
  isFeatured: boolean;
  isPublished: boolean;
}

const categories = [
  { id: "live-events", label: "Live Concerts & Events" },
  { id: "workshops", label: "Church Audio Workshops" },
  { id: "equipment", label: "Mixing Consoles & Audio Gear" },
  { id: "flight-cases", label: "Custom Flight Cases" },
];

export default function GalleryAdminClient({
  initialItems,
}: {
  initialItems: GalleryItem[];
}) {
  const [items, setItems] = useState<GalleryItem[]>(initialItems);
  const [editingItem, setEditingItem] = useState<Partial<GalleryItem> | null>(null);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  const openModal = (item?: GalleryItem) => {
    if (item) {
      setEditingItem(item);
    } else {
      setEditingItem({
        title: "",
        category: "live-events",
        caption: "",
        imageUrl: "",
        sourcePostUrl: "",
        displayOrder: items.length + 1,
        isFeatured: false,
        isPublished: true,
      });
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

      setEditingItem((prev) => (prev ? { ...prev, imageUrl: data.url } : null));
    } catch (err: any) {
      alert("Upload failed: " + err.message);
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem?.title || !editingItem?.imageUrl) {
      alert("Title and Image URL are required");
      return;
    }

    setSaving(true);
    const payload = {
      title: editingItem.title,
      category: editingItem.category || "live-events",
      caption: editingItem.caption || "",
      imageUrl: editingItem.imageUrl,
      thumbUrl: editingItem.imageUrl,
      sourcePostUrl: editingItem.sourcePostUrl || "",
      displayOrder: Number(editingItem.displayOrder) || 0,
      isFeatured: Boolean(editingItem.isFeatured),
      isPublished: Boolean(editingItem.isPublished),
    };

    try {
      const isNew = !editingItem.id;
      const url = isNew ? "/api/admin/gallery" : `/api/admin/gallery/${editingItem.id}`;
      const method = isNew ? "POST" : "PUT";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to save gallery item");

      if (isNew) {
        setItems([...items, data.item]);
      } else {
        setItems(items.map((it) => (it.id === data.item.id ? data.item : it)));
      }
      setEditingItem(null);
    } catch (err: any) {
      alert("Save failed: " + err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this gallery item?")) return;
    try {
      const res = await fetch(`/api/admin/gallery/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Delete failed");
      setItems(items.filter((i) => i.id !== id));
    } catch (err: any) {
      alert(err.message);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-white">Gallery Photographs ({items.length})</h2>
          <p className="text-xs text-zinc-400">Authentic event setups, mixers, and church workshop photos</p>
        </div>
        <button
          onClick={() => openModal()}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-zinc-950 bg-amber-400 hover:bg-amber-300 transition-all shadow-md active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>Upload / Add Media</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item) => (
          <div
            key={item.id}
            className="p-4 rounded-2xl bg-zinc-900/40 border border-white/10 flex flex-col justify-between gap-4"
          >
            <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-zinc-950 border border-white/5">
              <Image src={item.imageUrl} alt={item.title} fill className="object-cover" />
              <div className="absolute top-2 left-2 flex items-center gap-1.5">
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-black/70 backdrop-blur-md text-amber-400 border border-white/10">
                  {item.category.replace("-", " ")}
                </span>
                {item.isFeatured && (
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/20 text-amber-400 border border-amber-500/30 flex items-center gap-1">
                    <Star className="w-2.5 h-2.5 fill-current" />
                    <span>Featured</span>
                  </span>
                )}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold text-white line-clamp-1">{item.title}</h3>
              <p className="text-xs text-zinc-400 mt-1 line-clamp-2">{item.caption}</p>
            </div>

            <div className="pt-3 border-t border-white/5 flex items-center justify-between">
              {item.sourcePostUrl ? (
                <a
                  href={item.sourcePostUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] text-pink-400 hover:text-pink-300"
                >
                  <Instagram className="w-3 h-3" />
                  <span>View Post</span>
                </a>
              ) : (
                <span className="text-[11px] text-zinc-500">No IG link</span>
              )}

              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => openModal(item)}
                  className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white transition-colors"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="p-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {editingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="relative w-full max-w-xl bg-zinc-900 border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setEditingItem(null)}
              className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h2 className="text-xl font-bold text-white mb-6">
              {editingItem.id ? "Edit Gallery Photograph" : "Upload / Add Genuine Photo"}
            </h2>

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div>
                <label className="block text-zinc-300 font-semibold mb-1 uppercase tracking-wider">
                  Photo Title *
                </label>
                <input
                  type="text"
                  required
                  value={editingItem.title || ""}
                  onChange={(e) => setEditingItem({ ...editingItem, title: e.target.value })}
                  className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-white"
                />
              </div>

              <div>
                <label className="block text-zinc-300 font-semibold mb-1 uppercase tracking-wider">
                  Category *
                </label>
                <select
                  value={editingItem.category || "live-events"}
                  onChange={(e) => setEditingItem({ ...editingItem, category: e.target.value })}
                  className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-white"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Upload image */}
              <div>
                <label className="block text-zinc-300 font-semibold mb-1 uppercase tracking-wider">
                  Photograph Source *
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    required
                    placeholder="/media/gallery/... or /uploads/..."
                    value={editingItem.imageUrl || ""}
                    onChange={(e) => setEditingItem({ ...editingItem, imageUrl: e.target.value })}
                    className="flex-1 p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-white font-mono"
                  />
                  <label className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-zinc-200 cursor-pointer flex items-center gap-1.5 transition-colors shrink-0">
                    <UploadCloud className="w-4 h-4" />
                    <span>{uploading ? "Uploading..." : "Upload"}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-zinc-300 font-semibold mb-1 uppercase tracking-wider">
                  Caption & Setup Details
                </label>
                <textarea
                  rows={3}
                  value={editingItem.caption || ""}
                  onChange={(e) => setEditingItem({ ...editingItem, caption: e.target.value })}
                  className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-white"
                />
              </div>

              <div>
                <label className="block text-zinc-300 font-semibold mb-1 uppercase tracking-wider">
                  Original Instagram Post / Reel URL
                </label>
                <input
                  type="url"
                  placeholder="https://www.instagram.com/p/... or /reel/..."
                  value={editingItem.sourcePostUrl || ""}
                  onChange={(e) =>
                    setEditingItem({ ...editingItem, sourcePostUrl: e.target.value })
                  }
                  className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-white font-mono"
                />
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="isFeatured"
                    checked={editingItem.isFeatured ?? false}
                    onChange={(e) =>
                      setEditingItem({ ...editingItem, isFeatured: e.target.checked })
                    }
                    className="w-4 h-4 rounded border-zinc-700 bg-zinc-950 text-amber-400 focus:ring-amber-400"
                  />
                  <label htmlFor="isFeatured" className="text-zinc-300 font-semibold">
                    Feature on Homepage
                  </label>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="isPublished"
                    checked={editingItem.isPublished ?? true}
                    onChange={(e) =>
                      setEditingItem({ ...editingItem, isPublished: e.target.checked })
                    }
                    className="w-4 h-4 rounded border-zinc-700 bg-zinc-950 text-amber-400 focus:ring-amber-400"
                  />
                  <label htmlFor="isPublished" className="text-zinc-300 font-semibold">
                    Published
                  </label>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setEditingItem(null)}
                  className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-zinc-950 bg-amber-400 hover:bg-amber-300 disabled:opacity-50"
                >
                  {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                  <span>Save Item</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
