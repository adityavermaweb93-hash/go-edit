"use client";

import React, { useState } from "react";
import {
  Globe,
  Save,
  Loader2,
  CheckCircle2,
  ExternalLink,
  Search,
  Sparkles,
} from "lucide-react";

interface SeoRecord {
  id: string;
  pageKey: string;
  metaTitle: string;
  metaDescription: string;
  ogImage?: string | null;
  canonicalUrl?: string | null;
  keywords?: string | null;
}

const defaultRoutes = [
  {
    path: "/",
    title: "UD Sounds | Live Sound Rental, Church Audio Workshops & Flight Cases | Nagaland",
    desc: "Tour-grade sound system rental, line arrays, Yamaha digital consoles, FOH audio engineering, and custom flight cases based in Medziphema/Dimapur, Nagaland.",
  },
  {
    path: "/services/sound-system-rental",
    title: "Sound System Rental in Dimapur & Kohima | UD Sounds Nagaland",
    desc: "Professional sound system rental for concerts, festivals, church crusades, and private weddings across Nagaland. High-impact line arrays & subwoofers.",
  },
  {
    path: "/services/church-audio-workshops",
    title: "Church Sound System Management Workshop | UD Sounds",
    desc: "Empowering church audio teams across Northeast India. Hands-on training in gain staging, microphone placement, feedback control & digital mixer operations.",
  },
  {
    path: "/services/custom-flight-cases",
    title: "Custom Flight Cases & Road Ready Touring Racks | UD Sounds",
    desc: "Military-grade custom flight cases hand-built in Medziphema, Nagaland. Baltic birch plywood, Penn Elcom hardware, and CNC precision EVA foam.",
  },
  {
    path: "/services/foh-audio-engineering",
    title: "FOH Live Audio Engineering & Concert Mixing | UD Sounds",
    desc: "Expert live sound engineering, multitrack board recording, and crystal-clear acoustic tuning for live festivals and Christian conferences.",
  },
  {
    path: "/equipment",
    title: "Pro Audio Equipment Catalogue & Inventory | UD Sounds",
    desc: "Explore UD Sounds tour-grade inventory: Yamaha TF3 digital mixers, JBL VRX line arrays, powered subwoofers, and Shure wireless microphones.",
  },
];

export default function SeoClient({ initialSeoList }: { initialSeoList: SeoRecord[] }) {
  const [selectedPath, setSelectedPath] = useState(defaultRoutes[0].path);

  const activeExisting = initialSeoList.find((s) => s.pageKey === selectedPath);
  const activeDefault = defaultRoutes.find((d) => d.path === selectedPath);

  const [form, setForm] = useState({
    metaTitle: activeExisting?.metaTitle || activeDefault?.title || "",
    metaDescription: activeExisting?.metaDescription || activeDefault?.desc || "",
    ogImage: activeExisting?.ogImage || "https://sdscraneservices.in/wp-content/uploads/sites/7/2022/08/cropped-sds-logo-modified.png",
  });

  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);

  const handleSelectRoute = (path: string) => {
    setSelectedPath(path);
    setSuccess(null);
    const existing = initialSeoList.find((s) => s.pageKey === path);
    const def = defaultRoutes.find((d) => d.path === path);

    setForm({
      metaTitle: existing?.metaTitle || def?.title || "",
      metaDescription: existing?.metaDescription || def?.desc || "",
      ogImage: existing?.ogImage || "/media/logo/ud-sounds-logo.jpg",
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSuccess(null);

    try {
      const res = await fetch("/api/admin/seo", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pageKey: selectedPath,
          ...form,
        }),
      });

      if (!res.ok) throw new Error("Failed to save SEO metadata");
      setSuccess(`SEO metadata saved for ${selectedPath}! Search engines will index these attributes.`);
    } catch (err: any) {
      alert(err.message || "Failed to save SEO");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-5 text-[#c3c4c7] text-xs">
      {/* Route Selector Pills */}
      <div className="flex flex-wrap items-center gap-1.5 border-b border-[#2c3338] pb-2">
        {defaultRoutes.map((r) => (
          <button
            key={r.path}
            onClick={() => handleSelectRoute(r.path)}
            className={`px-3 py-1.5 rounded text-xs font-bold transition-colors ${
              selectedPath === r.path
                ? "bg-[#2271b1] text-white"
                : "text-[#c3c4c7] hover:text-white hover:bg-[#2c3338]"
            }`}
          >
            {r.path === "/" ? "Home Page (/)" : r.path}
          </button>
        ))}
      </div>

      {success && (
        <div className="p-3 bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 rounded flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{success}</span>
        </div>
      )}

      {/* Editor & SERP Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Form Inputs */}
        <form onSubmit={handleSave} className="lg:col-span-7 bg-[#1d2327] border border-[#2c3338] rounded p-5 space-y-4">
          <div className="pb-3 border-b border-[#2c3338]">
            <h3 className="font-bold text-white text-sm">Editing SEO Meta for: {selectedPath}</h3>
            <span className="text-[11px] text-[#8c8f94]">
              Optimize page titles and descriptions to boost Google search ranking in Nagaland & Northeast India.
            </span>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-white mb-1">
              Meta Title (Browser Tab & Search Headline) *
            </label>
            <input
              type="text"
              required
              value={form.metaTitle}
              onChange={(e) => setForm({ ...form, metaTitle: e.target.value })}
              className="w-full px-3 py-2 bg-[#101520] border border-[#2c3338] rounded text-white text-xs font-semibold focus:border-[#2271b1] focus:outline-none"
            />
            <span className="text-[10px] text-[#8c8f94] block mt-1">
              Recommended: 50-60 characters (Current: {form.metaTitle.length})
            </span>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-white mb-1">
              Meta Description (Search Snippet) *
            </label>
            <textarea
              rows={4}
              required
              value={form.metaDescription}
              onChange={(e) => setForm({ ...form, metaDescription: e.target.value })}
              className="w-full px-3 py-2 bg-[#101520] border border-[#2c3338] rounded text-white text-xs focus:border-[#2271b1] focus:outline-none leading-relaxed"
            />
            <span className="text-[10px] text-[#8c8f94] block mt-1">
              Recommended: 120-160 characters (Current: {form.metaDescription.length})
            </span>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-white mb-1">
              OpenGraph Preview Image URL
            </label>
            <input
              type="text"
              value={form.ogImage}
              onChange={(e) => setForm({ ...form, ogImage: e.target.value })}
              className="w-full px-3 py-2 bg-[#101520] border border-[#2c3338] rounded text-white text-xs focus:border-[#2271b1] focus:outline-none"
            />
          </div>

          <div className="pt-3 border-t border-[#2c3338] flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2 rounded bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-xs flex items-center gap-2"
            >
              {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
              <span>Save SEO Metadata</span>
            </button>
          </div>
        </form>

        {/* Live Google Search Snippet Simulation */}
        <div className="lg:col-span-5 bg-[#1d2327] border border-[#2c3338] rounded p-5 space-y-4">
          <div className="pb-3 border-b border-[#2c3338]">
            <h4 className="font-bold text-white text-sm flex items-center gap-2">
              <Search className="w-4 h-4 text-sky-400" />
              <span>Google SERP Live Preview</span>
            </h4>
            <span className="text-[11px] text-[#8c8f94]">
              Simulates how UD Sounds appears to people searching on Google.
            </span>
          </div>

          <div className="p-4 bg-white rounded-lg shadow-sm border border-zinc-200 text-left font-sans">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-4 h-4 rounded-full bg-zinc-900 text-[9px] font-bold text-white flex items-center justify-center">
                UD
              </div>
              <span className="text-xs text-zinc-800 font-medium">ud-sounds.vercel.app</span>
              <span className="text-zinc-400 text-xs">› {selectedPath.replace(/^\//, "") || "home"}</span>
            </div>
            <h5 className="text-[#1a0dab] hover:underline text-sm font-medium leading-snug cursor-pointer line-clamp-2">
              {form.metaTitle || "UD Sounds — Tour Grade Audio Rental in Nagaland"}
            </h5>
            <p className="text-xs text-[#4d5156] mt-1 line-clamp-3 leading-relaxed">
              {form.metaDescription || "Professional sound system rental, church audio management workshops, and custom road-ready flight cases."}
            </p>
          </div>

          <div className="p-3 bg-[#101520] rounded border border-[#2c3338] space-y-1">
            <span className="text-[10px] text-amber-400 font-bold uppercase block">
              Pro-Audio SEO Keywords Targeted:
            </span>
            <p className="text-[11px] text-[#8c8f94] leading-relaxed">
              Sound system rental Nagaland, church audio workshops Dimapur, custom flight cases Medziphema, FOH concert mixing Kohima, Yamaha TF3 rental.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}