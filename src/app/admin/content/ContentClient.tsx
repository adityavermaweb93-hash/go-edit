"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  FileEdit,
  Save,
  Loader2,
  Sparkles,
  ExternalLink,
  CheckCircle2,
  Home,
  Layers,
  Phone,
} from "lucide-react";
import { PageContentItem } from "@/lib/contentStore";

interface ContentClientProps {
  initialHomeHero: PageContentItem | null;
  initialAboutContent: PageContentItem | null;
}

export default function ContentClient({
  initialHomeHero,
  initialAboutContent,
}: ContentClientProps) {
  const [activeTab, setActiveTab] = useState<"HERO" | "ABOUT">("HERO");

  const [heroForm, setHeroForm] = useState({
    headline: initialHomeHero?.headline || "Professional Sound. Powerful Experiences.",
    subheadline:
      initialHomeHero?.subheadline ||
      "Live audio engineering, tour-grade line arrays, custom flight cases, and church sound workshops in Nagaland.",
    ctaText: initialHomeHero?.ctaText || "Rent Your Sound Now",
    ctaLink: initialHomeHero?.ctaLink || "#rent-sound",
    mediaUrl: initialHomeHero?.mediaUrl || "/media/hero/ud-sounds-hero.jpg",
  });

  const [aboutForm, setAboutForm] = useState({
    headline: initialAboutContent?.headline || "Setting the Standard for Pro Audio in Nagaland",
    subheadline:
      initialAboutContent?.subheadline ||
      "Founded in Medziphema, UD Sounds delivers tour-level clarity, Yamaha digital consoles, and technical empowerment.",
    bodyText:
      initialAboutContent?.bodyText ||
      "From high-energy music festivals across Dimapur and Kohima to sacred worship acoustics in local churches, UD Sounds brings unmatched sonic precision, world-class equipment, and passion to every event.",
    mediaUrl: initialAboutContent?.mediaUrl || "/media/gallery/foh-mixing-board.jpg",
  });

  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);

  const handleSaveHero = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSuccess(null);

    try {
      const res = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pageKey: "home_hero",
          ...heroForm,
        }),
      });

      if (!res.ok) throw new Error("Failed to save hero content");
      setSuccess("Homepage Hero content saved successfully! Live changes are now active.");
    } catch (err: any) {
      alert(err.message || "Save failed");
    } finally {
      setSaving(false);
    }
  };

  const handleSaveAbout = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSuccess(null);

    try {
      const res = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pageKey: "about_story",
          ...aboutForm,
        }),
      });

      if (!res.ok) throw new Error("Failed to save about content");
      setSuccess("About section content saved successfully! Live changes are now active.");
    } catch (err: any) {
      alert(err.message || "Save failed");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-5 text-[#c3c4c7] text-xs">
      {/* Tab Selectors */}
      <div className="flex items-center gap-2 border-b border-[#2c3338] pb-2">
        <button
          onClick={() => {
            setActiveTab("HERO");
            setSuccess(null);
          }}
          className={`px-3 py-1.5 rounded text-xs font-bold transition-colors flex items-center gap-1.5 ${
            activeTab === "HERO"
              ? "bg-[#2271b1] text-white"
              : "text-[#c3c4c7] hover:text-white hover:bg-[#2c3338]"
          }`}
        >
          <Home className="w-3.5 h-3.5" />
          <span>Homepage Hero Section</span>
        </button>

        <button
          onClick={() => {
            setActiveTab("ABOUT");
            setSuccess(null);
          }}
          className={`px-3 py-1.5 rounded text-xs font-bold transition-colors flex items-center gap-1.5 ${
            activeTab === "ABOUT"
              ? "bg-[#2271b1] text-white"
              : "text-[#c3c4c7] hover:text-white hover:bg-[#2c3338]"
          }`}
        >
          <FileEdit className="w-3.5 h-3.5" />
          <span>About UD Sounds Story</span>
        </button>
      </div>

      {success && (
        <div className="p-3 bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 rounded flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{success}</span>
        </div>
      )}

      {/* Editor Content */}
      {activeTab === "HERO" ? (
        <form onSubmit={handleSaveHero} className="bg-[#1d2327] border border-[#2c3338] rounded p-5 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#2c3338]">
            <div>
              <h3 className="text-sm font-bold text-white">Homepage Hero Banner Content</h3>
              <p className="text-[11px] text-[#8c8f94]">
                Edit the primary headline, description, call-to-action button, and background media.
              </p>
            </div>
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-[#72aee6] hover:underline flex items-center gap-1"
            >
              <span>Preview Live Site</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-white mb-1.5">
              Main Headline
            </label>
            <input
              type="text"
              required
              value={heroForm.headline}
              onChange={(e) => setHeroForm({ ...heroForm, headline: e.target.value })}
              className="w-full px-3 py-2 bg-[#101520] border border-[#2c3338] rounded text-white text-xs font-semibold focus:border-[#2271b1] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-white mb-1.5">
              Hero Subheadline & Description
            </label>
            <textarea
              rows={3}
              required
              value={heroForm.subheadline}
              onChange={(e) => setHeroForm({ ...heroForm, subheadline: e.target.value })}
              className="w-full px-3 py-2 bg-[#101520] border border-[#2c3338] rounded text-white text-xs focus:border-[#2271b1] focus:outline-none leading-relaxed"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-bold text-white mb-1.5">
                Primary Call-to-Action Button Text
              </label>
              <input
                type="text"
                value={heroForm.ctaText}
                onChange={(e) => setHeroForm({ ...heroForm, ctaText: e.target.value })}
                className="w-full px-3 py-2 bg-[#101520] border border-[#2c3338] rounded text-white text-xs focus:border-[#2271b1] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-white mb-1.5">
                Primary CTA Link
              </label>
              <input
                type="text"
                value={heroForm.ctaLink}
                onChange={(e) => setHeroForm({ ...heroForm, ctaLink: e.target.value })}
                className="w-full px-3 py-2 bg-[#101520] border border-[#2c3338] rounded text-white text-xs focus:border-[#2271b1] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-white mb-1.5">
              Hero Background Image URL
            </label>
            <input
              type="text"
              value={heroForm.mediaUrl}
              onChange={(e) => setHeroForm({ ...heroForm, mediaUrl: e.target.value })}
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
              <span>Save & Publish Live</span>
            </button>
          </div>
        </form>
      ) : (
        <form onSubmit={handleSaveAbout} className="bg-[#1d2327] border border-[#2c3338] rounded p-5 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#2c3338]">
            <div>
              <h3 className="text-sm font-bold text-white">About Page Mission & Story</h3>
              <p className="text-[11px] text-[#8c8f94]">
                Manage the company bio, founder ethos, and technical background.
              </p>
            </div>
            <a
              href="/about"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-[#72aee6] hover:underline flex items-center gap-1"
            >
              <span>Preview About Page</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-white mb-1.5">
              Section Headline
            </label>
            <input
              type="text"
              required
              value={aboutForm.headline}
              onChange={(e) => setAboutForm({ ...aboutForm, headline: e.target.value })}
              className="w-full px-3 py-2 bg-[#101520] border border-[#2c3338] rounded text-white text-xs font-semibold focus:border-[#2271b1] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-white mb-1.5">
              Subheadline / Mission Statement
            </label>
            <input
              type="text"
              value={aboutForm.subheadline}
              onChange={(e) => setAboutForm({ ...aboutForm, subheadline: e.target.value })}
              className="w-full px-3 py-2 bg-[#101520] border border-[#2c3338] rounded text-white text-xs focus:border-[#2271b1] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-white mb-1.5">
              Detailed Story & Background
            </label>
            <textarea
              rows={5}
              required
              value={aboutForm.bodyText}
              onChange={(e) => setAboutForm({ ...aboutForm, bodyText: e.target.value })}
              className="w-full px-3 py-2 bg-[#101520] border border-[#2c3338] rounded text-white text-xs focus:border-[#2271b1] focus:outline-none leading-relaxed"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-white mb-1.5">
              Featured Section Image URL
            </label>
            <input
              type="text"
              value={aboutForm.mediaUrl}
              onChange={(e) => setAboutForm({ ...aboutForm, mediaUrl: e.target.value })}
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
              <span>Save & Publish Live</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}