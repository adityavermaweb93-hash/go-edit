"use client";

import React, { useState } from "react";
import {
  HelpCircle,
  Plus,
  Trash2,
  Edit,
  Save,
  Loader2,
  X,
  CheckCircle2,
  Eye,
  EyeOff,
} from "lucide-react";
import { FaqItem } from "@/lib/contentStore";

interface FaqsClientProps {
  initialFaqs: FaqItem[];
}

export default function FaqsClient({ initialFaqs }: FaqsClientProps) {
  const [faqs, setFaqs] = useState<FaqItem[]>(initialFaqs);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<FaqItem | null>(null);

  const [form, setForm] = useState({
    question: "",
    answer: "",
    category: "General",
    displayOrder: 0,
    isPublished: true,
  });

  const [saving, setSaving] = useState(false);

  const openCreate = () => {
    setEditingItem(null);
    setForm({
      question: "",
      answer: "",
      category: "General",
      displayOrder: faqs.length,
      isPublished: true,
    });
    setIsModalOpen(true);
  };

  const openEdit = (f: FaqItem) => {
    setEditingItem(f);
    setForm({
      question: f.question,
      answer: f.answer,
      category: f.category,
      displayOrder: f.displayOrder,
      isPublished: f.isPublished,
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      if (editingItem) {
        const res = await fetch(`/api/admin/faqs/${editingItem.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
        if (!res.ok) throw new Error("Failed to update FAQ");

        setFaqs(faqs.map((f) => (f.id === editingItem.id ? { ...f, ...form } : f)));
      } else {
        const res = await fetch("/api/admin/faqs", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Failed to create FAQ");

        setFaqs([...faqs, data.faq]);
      }

      setIsModalOpen(false);
    } catch (err: any) {
      alert(err.message || "Save failed");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this FAQ item?")) return;
    try {
      await fetch(`/api/admin/faqs/${id}`, { method: "DELETE" });
      setFaqs(faqs.filter((f) => f.id !== id));
    } catch (e) {
      console.error(e);
    }
  };

  const handleTogglePublish = async (f: FaqItem) => {
    const updated = !f.isPublished;
    try {
      await fetch(`/api/admin/faqs/${f.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isPublished: updated }),
      });
      setFaqs(faqs.map((item) => (item.id === f.id ? { ...item, isPublished: updated } : item)));
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="space-y-5 text-[#c3c4c7] text-xs">
      <div className="flex items-center justify-between pb-3 border-b border-[#2c3338]">
        <div>
          <span className="text-[11px] text-[#8c8f94]">
            Showing <strong>{faqs.length}</strong> frequently asked questions
          </span>
        </div>
        <button
          onClick={openCreate}
          className="px-3.5 py-1.5 rounded bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-xs flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4 text-zinc-950" />
          <span>Add FAQ</span>
        </button>
      </div>

      <div className="space-y-3">
        {faqs.map((f) => (
          <div
            key={f.id}
            className="p-4 bg-[#1d2327] border border-[#2c3338] rounded-lg flex items-start justify-between gap-4"
          >
            <div className="space-y-1.5 flex-1">
              <div className="flex items-center gap-2">
                <span className="px-1.5 py-0.5 rounded bg-[#101520] border border-[#2c3338] text-[10px] text-amber-400 font-bold">
                  {f.category}
                </span>
                <span
                  className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                    f.isPublished
                      ? "bg-emerald-500/15 text-emerald-400"
                      : "bg-zinc-800 text-zinc-400"
                  }`}
                >
                  {f.isPublished ? "Live" : "Draft"}
                </span>
              </div>

              <h4 className="font-bold text-white text-sm">{f.question}</h4>
              <p className="text-xs text-zinc-300 leading-relaxed whitespace-pre-wrap">{f.answer}</p>
            </div>

            <div className="flex items-center gap-1.5 shrink-0 pt-1">
              <button
                type="button"
                onClick={() => handleTogglePublish(f)}
                className="p-1 rounded text-zinc-400 hover:text-white"
                title={f.isPublished ? "Unpublish" : "Publish"}
              >
                {f.isPublished ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>

              <button
                type="button"
                onClick={() => openEdit(f)}
                className="px-2 py-1 rounded bg-[#2271b1] hover:bg-[#135e96] text-white text-[11px] font-semibold flex items-center gap-1"
              >
                <Edit className="w-3 h-3" />
                <span>Edit</span>
              </button>

              <button
                type="button"
                onClick={() => handleDelete(f.id)}
                className="p-1 rounded text-[#8c8f94] hover:text-red-400"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs">
          <div className="max-w-md w-full bg-[#1d2327] border border-[#2c3338] rounded-xl shadow-2xl p-5 text-xs">
            <div className="flex items-center justify-between pb-3 border-b border-[#2c3338]">
              <h3 className="font-bold text-white text-sm">
                {editingItem ? "Edit FAQ" : "Add FAQ"}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="p-1 text-[#8c8f94] hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 pt-4">
              <div>
                <label className="block text-[11px] font-bold text-white mb-1">Question *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. How far in advance do we need to book?"
                  value={form.question}
                  onChange={(e) => setForm({ ...form, question: e.target.value })}
                  className="w-full px-3 py-2 bg-[#101520] border border-[#2c3338] rounded text-white text-xs focus:border-[#2271b1] focus:outline-none font-semibold"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-white mb-1">Answer *</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Clear, authoritative answer regarding sound rentals, power requirements, or deposit terms..."
                  value={form.answer}
                  onChange={(e) => setForm({ ...form, answer: e.target.value })}
                  className="w-full px-3 py-2 bg-[#101520] border border-[#2c3338] rounded text-white text-xs focus:border-[#2271b1] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-white mb-1">Category</label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full px-3 py-2 bg-[#101520] border border-[#2c3338] rounded text-white text-xs"
                  >
                    <option value="General">General</option>
                    <option value="Rental">Rental & Logistics</option>
                    <option value="Workshops">Church Workshops</option>
                    <option value="Flight Cases">Flight Cases</option>
                    <option value="Engineering">Live Audio Mixing</option>
                  </select>
                </div>

                <div className="flex items-center gap-2 pt-5">
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.isPublished}
                      onChange={(e) => setForm({ ...form, isPublished: e.target.checked })}
                    />
                    <span className="text-white">Publish Live</span>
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
                  {saving ? "Saving..." : "Save FAQ"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}