"use client";

import React, { useState } from "react";
import {
  MessageSquare,
  Plus,
  Trash2,
  Edit,
  Save,
  Loader2,
  X,
  Star,
  CheckCircle2,
  Eye,
  EyeOff,
} from "lucide-react";
import { TestimonialItem } from "@/lib/contentStore";

interface TestimonialsClientProps {
  initialTestimonials: TestimonialItem[];
}

export default function TestimonialsClient({ initialTestimonials }: TestimonialsClientProps) {
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>(initialTestimonials);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<TestimonialItem | null>(null);

  const [form, setForm] = useState({
    clientName: "",
    organization: "",
    role: "",
    content: "",
    rating: 5,
    isVerified: true,
    isPublished: true,
  });

  const [saving, setSaving] = useState(false);

  const openCreate = () => {
    setEditingItem(null);
    setForm({
      clientName: "",
      organization: "",
      role: "",
      content: "",
      rating: 5,
      isVerified: true,
      isPublished: true,
    });
    setIsModalOpen(true);
  };

  const openEdit = (t: TestimonialItem) => {
    setEditingItem(t);
    setForm({
      clientName: t.clientName,
      organization: t.organization || "",
      role: t.role || "",
      content: t.content,
      rating: t.rating,
      isVerified: t.isVerified,
      isPublished: t.isPublished,
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      if (editingItem) {
        const res = await fetch(`/api/admin/testimonials/${editingItem.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
        if (!res.ok) throw new Error("Failed to update review");

        setTestimonials(
          testimonials.map((t) => (t.id === editingItem.id ? { ...t, ...form } : t))
        );
      } else {
        const res = await fetch("/api/admin/testimonials", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Failed to create review");

        setTestimonials([...testimonials, data.testimonial]);
      }

      setIsModalOpen(false);
    } catch (err: any) {
      alert(err.message || "Save failed");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this client review?")) return;
    try {
      await fetch(`/api/admin/testimonials/${id}`, { method: "DELETE" });
      setTestimonials(testimonials.filter((t) => t.id !== id));
    } catch (e) {
      console.error(e);
    }
  };

  const handleTogglePublish = async (t: TestimonialItem) => {
    const updated = !t.isPublished;
    try {
      await fetch(`/api/admin/testimonials/${t.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isPublished: updated }),
      });
      setTestimonials(
        testimonials.map((item) => (item.id === t.id ? { ...item, isPublished: updated } : item))
      );
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="space-y-5 text-[#c3c4c7] text-xs">
      <div className="flex items-center justify-between pb-3 border-b border-[#2c3338]">
        <div>
          <span className="text-[11px] text-[#8c8f94]">
            Showing <strong>{testimonials.length}</strong> verified reviews
          </span>
        </div>
        <button
          onClick={openCreate}
          className="px-3.5 py-1.5 rounded bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-xs flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4 text-zinc-950" />
          <span>Add Testimonial</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {testimonials.map((t) => (
          <div
            key={t.id}
            className="p-4 bg-[#1d2327] border border-[#2c3338] rounded-lg flex flex-col justify-between space-y-3"
          >
            <div>
              <div className="flex items-start justify-between gap-2 mb-2">
                <div>
                  <h4 className="font-bold text-white text-sm">{t.clientName}</h4>
                  <span className="text-[11px] text-[#8c8f94] block">
                    {t.role ? `${t.role}, ` : ""}
                    {t.organization || "Private Client"}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <span
                    className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                      t.isPublished
                        ? "bg-emerald-500/15 text-emerald-400"
                        : "bg-zinc-800 text-zinc-400"
                    }`}
                  >
                    {t.isPublished ? "Live" : "Draft"}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1 mb-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-3.5 h-3.5 ${
                      i < t.rating
                        ? "text-amber-400 fill-amber-400"
                        : "text-zinc-600"
                    }`}
                  />
                ))}
                {t.isVerified && (
                  <span className="ml-2 text-[10px] text-emerald-400 flex items-center gap-0.5">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>Verified</span>
                  </span>
                )}
              </div>

              <p className="text-xs text-zinc-300 italic leading-relaxed whitespace-pre-wrap">
                "{t.content}"
              </p>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-[#2c3338]">
              <button
                type="button"
                onClick={() => handleTogglePublish(t)}
                className="text-[11px] text-zinc-400 hover:text-white flex items-center gap-1"
              >
                {t.isPublished ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                <span>{t.isPublished ? "Hide" : "Publish"}</span>
              </button>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => openEdit(t)}
                  className="px-2 py-1 rounded bg-[#2271b1] hover:bg-[#135e96] text-white text-[11px] font-semibold flex items-center gap-1"
                >
                  <Edit className="w-3 h-3" />
                  <span>Edit</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(t.id)}
                  className="p-1 rounded text-[#8c8f94] hover:text-red-400"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs">
          <div className="max-w-md w-full bg-[#1d2327] border border-[#2c3338] rounded-xl shadow-2xl p-5 text-xs">
            <div className="flex items-center justify-between pb-3 border-b border-[#2c3338]">
              <h3 className="font-bold text-white text-sm">
                {editingItem ? "Edit Testimonial" : "Add Verified Testimonial"}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="p-1 text-[#8c8f94] hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 pt-4">
              <div>
                <label className="block text-[11px] font-bold text-white mb-1">Client Name *</label>
                <input
                  type="text"
                  required
                  value={form.clientName}
                  onChange={(e) => setForm({ ...form, clientName: e.target.value })}
                  className="w-full px-3 py-2 bg-[#101520] border border-[#2c3338] rounded text-white text-xs focus:border-[#2271b1] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-white mb-1">Organization / Church</label>
                  <input
                    type="text"
                    value={form.organization}
                    onChange={(e) => setForm({ ...form, organization: e.target.value })}
                    className="w-full px-3 py-2 bg-[#101520] border border-[#2c3338] rounded text-white text-xs focus:border-[#2271b1] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-white mb-1">Designation / Role</label>
                  <input
                    type="text"
                    value={form.role}
                    onChange={(e) => setForm({ ...form, role: e.target.value })}
                    className="w-full px-3 py-2 bg-[#101520] border border-[#2c3338] rounded text-white text-xs focus:border-[#2271b1] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-white mb-1">Review Quote *</label>
                <textarea
                  rows={4}
                  required
                  value={form.content}
                  onChange={(e) => setForm({ ...form, content: e.target.value })}
                  className="w-full px-3 py-2 bg-[#101520] border border-[#2c3338] rounded text-white text-xs focus:border-[#2271b1] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-white mb-1">Rating</label>
                  <select
                    value={form.rating}
                    onChange={(e) => setForm({ ...form, rating: Number(e.target.value) })}
                    className="w-full px-3 py-2 bg-[#101520] border border-[#2c3338] rounded text-white text-xs"
                  >
                    <option value={5}>5 Stars ★★★★★</option>
                    <option value={4}>4 Stars ★★★★</option>
                    <option value={3}>3 Stars ★★★</option>
                  </select>
                </div>

                <div className="flex items-center gap-4 pt-5">
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.isVerified}
                      onChange={(e) => setForm({ ...form, isVerified: e.target.checked })}
                    />
                    <span className="text-white">Verified</span>
                  </label>

                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.isPublished}
                      onChange={(e) => setForm({ ...form, isPublished: e.target.checked })}
                    />
                    <span className="text-white">Live</span>
                  </label>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#2c3338]">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded bg-[#101520] hover:bg-[#191e23] text-[#c3c4c7] font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2 rounded bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-xs"
                >
                  {saving ? "Saving..." : "Save Testimonial"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}