"use client";

import React, { useState } from "react";
import {
  Settings,
  Save,
  Loader2,
  CheckCircle2,
  Globe,
  Share2,
  Search,
  Instagram,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

interface SiteSetting {
  id: string;
  businessName: string;
  tagline: string;
  aboutShort: string;
  aboutStory: string;
  email: string;
  phone: string;
  whatsappNumber: string;
  address: string;
  city: string;
  state: string;
  country: string;
  instagramUrl: string;
  primaryColor: string;
  accentColor: string;
}

interface SeoItem {
  id: string;
  pageKey: string;
  metaTitle: string;
  metaDescription: string;
  canonicalUrl: string | null;
  ogImage: string | null;
  keywords: string | null;
}

export default function SettingsClient({
  initialSettings,
  initialSeo,
}: {
  initialSettings: SiteSetting | null;
  initialSeo: SeoItem[];
}) {
  const [settings, setSettings] = useState<SiteSetting>(
    initialSettings || {
      id: "default",
      businessName: "UD Sounds",
      tagline: "Professional Sound System Rental, Audio Engineering & Church Audio Workshops",
      aboutShort:
        "UD Sounds delivers high-fidelity sound reinforcement, custom equipment flight cases, and specialized sound system management workshops for churches, concerts, and institutions across Nagaland.",
      aboutStory:
        "UD Sounds is dedicated to elevating live sound reinforcement and church audio management throughout Dimapur, Medziphema, Kohima, and the broader Northeast region.",
      email: "contact@udsounds.in",
      phone: "+91 98620 00000",
      whatsappNumber: "+91 98620 00000",
      address: "Dimapur",
      city: "Dimapur",
      state: "Nagaland",
      country: "India",
      instagramUrl: "https://www.instagram.com/ud_sounds/",
      primaryColor: "#38bdf8",
      accentColor: "#f59e0b",
    }
  );

  const [seoList, setSeoList] = useState<SeoItem[]>(initialSeo);
  const [activeTab, setActiveTab] = useState<"general" | "seo">("general");
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSuccess(null);

    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ settings, seo: seoList }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to update settings");

      setSuccess("Settings and SEO metadata successfully updated! Changes are live immediately.");
      setTimeout(() => setSuccess(null), 4000);
    } catch (err: any) {
      alert("Error: " + err.message);
    } finally {
      setSaving(false);
    }
  };

  const updateSeoField = (index: number, field: keyof SeoItem, value: string) => {
    const updated = [...seoList];
    updated[index] = { ...updated[index], [field]: value };
    setSeoList(updated);
  };

  return (
    <div className="space-y-6">
      {/* Tabs */}
      <div className="flex items-center gap-3 border-b border-white/10 pb-4">
        <button
          onClick={() => setActiveTab("general")}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === "general"
              ? "bg-sky-400 text-zinc-950 shadow-md"
              : "bg-white/5 text-zinc-400 hover:text-white"
          }`}
        >
          <Settings className="w-3.5 h-3.5" />
          <span>General Business & Contact</span>
        </button>

        <button
          onClick={() => setActiveTab("seo")}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === "seo"
              ? "bg-sky-400 text-zinc-950 shadow-md"
              : "bg-white/5 text-zinc-400 hover:text-white"
          }`}
        >
          <Search className="w-3.5 h-3.5" />
          <span>SEO & Social OpenGraph Metadata</span>
        </button>
      </div>

      {success && (
        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs flex items-center gap-2.5">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{success}</span>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-8">
        {activeTab === "general" ? (
          <div className="space-y-6">
            {/* Business Identity */}
            <div className="p-6 sm:p-8 rounded-3xl bg-zinc-900/40 border border-white/10 space-y-5 text-xs">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider text-sky-400">
                Business Identity
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-zinc-300 font-semibold mb-1 uppercase">
                    Business Name
                  </label>
                  <input
                    type="text"
                    required
                    value={settings.businessName}
                    onChange={(e) => setSettings({ ...settings, businessName: e.target.value })}
                    className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-white"
                  />
                </div>

                <div>
                  <label className="block text-zinc-300 font-semibold mb-1 uppercase">
                    Official Instagram Profile URL
                  </label>
                  <div className="relative">
                    <input
                      type="url"
                      required
                      value={settings.instagramUrl}
                      onChange={(e) => setSettings({ ...settings, instagramUrl: e.target.value })}
                      className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-white font-mono"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-zinc-300 font-semibold mb-1 uppercase">Tagline</label>
                <input
                  type="text"
                  required
                  value={settings.tagline}
                  onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
                  className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-white"
                />
              </div>

              <div>
                <label className="block text-zinc-300 font-semibold mb-1 uppercase">
                  Short About Summary (Hero & Footer)
                </label>
                <textarea
                  rows={2}
                  required
                  value={settings.aboutShort}
                  onChange={(e) => setSettings({ ...settings, aboutShort: e.target.value })}
                  className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-white"
                />
              </div>

              <div>
                <label className="block text-zinc-300 font-semibold mb-1 uppercase">
                  Full Brand Story (About Page)
                </label>
                <textarea
                  rows={4}
                  required
                  value={settings.aboutStory}
                  onChange={(e) => setSettings({ ...settings, aboutStory: e.target.value })}
                  className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-white"
                />
              </div>
            </div>

            {/* Direct Contact & WhatsApp */}
            <div className="p-6 sm:p-8 rounded-3xl bg-zinc-900/40 border border-white/10 space-y-5 text-xs">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider text-amber-400">
                Contact & Booking Channels
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-zinc-300 font-semibold mb-1 uppercase">
                    Business Email
                  </label>
                  <input
                    type="email"
                    required
                    value={settings.email}
                    onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                    className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-white"
                  />
                </div>

                <div>
                  <label className="block text-zinc-300 font-semibold mb-1 uppercase">
                    Phone Number
                  </label>
                  <input
                    type="text"
                    required
                    value={settings.phone}
                    onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                    className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-white"
                  />
                </div>

                <div>
                  <label className="block text-zinc-300 font-semibold mb-1 uppercase">
                    WhatsApp Booking Number
                  </label>
                  <input
                    type="text"
                    required
                    value={settings.whatsappNumber}
                    onChange={(e) => setSettings({ ...settings, whatsappNumber: e.target.value })}
                    className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-white font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-zinc-300 font-semibold mb-1 uppercase">
                    Base Address / Operating HQ
                  </label>
                  <input
                    type="text"
                    required
                    value={settings.address}
                    onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                    className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-white"
                  />
                </div>
                <div>
                  <label className="block text-zinc-300 font-semibold mb-1 uppercase">City</label>
                  <input
                    type="text"
                    required
                    value={settings.city}
                    onChange={(e) => setSettings({ ...settings, city: e.target.value })}
                    className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-white"
                  />
                </div>
                <div>
                  <label className="block text-zinc-300 font-semibold mb-1 uppercase">State</label>
                  <input
                    type="text"
                    required
                    value={settings.state}
                    onChange={(e) => setSettings({ ...settings, state: e.target.value })}
                    className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-white"
                  />
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* SEO TAB */
          <div className="space-y-6">
            <div className="p-4 rounded-2xl bg-zinc-900/60 border border-white/10 text-xs text-zinc-400">
              Customize page titles, meta descriptions, and keywords for search engines and social share previews.
            </div>

            <div className="space-y-6">
              {seoList.map((seo, index) => (
                <div
                  key={seo.id || seo.pageKey}
                  className="p-6 rounded-3xl bg-zinc-900/40 border border-white/10 space-y-4 text-xs"
                >
                  <div className="flex items-center justify-between border-b border-white/5 pb-2">
                    <span className="font-mono uppercase font-bold text-sky-400">
                      Page: /{seo.pageKey === "home" ? "" : seo.pageKey}
                    </span>
                    <span className="text-[10px] text-zinc-500 font-mono">
                      Key: {seo.pageKey}
                    </span>
                  </div>

                  <div>
                    <label className="block text-zinc-300 font-semibold mb-1 uppercase">
                      Meta Title
                    </label>
                    <input
                      type="text"
                      value={seo.metaTitle}
                      onChange={(e) => updateSeoField(index, "metaTitle", e.target.value)}
                      className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-zinc-300 font-semibold mb-1 uppercase">
                      Meta Description
                    </label>
                    <textarea
                      rows={2}
                      value={seo.metaDescription}
                      onChange={(e) => updateSeoField(index, "metaDescription", e.target.value)}
                      className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-zinc-300 font-semibold mb-1 uppercase">
                      Keywords (Comma Separated)
                    </label>
                    <input
                      type="text"
                      value={seo.keywords || ""}
                      onChange={(e) => updateSeoField(index, "keywords", e.target.value)}
                      className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-white font-mono"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="pt-4 flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl text-xs font-bold text-zinc-950 bg-sky-400 hover:bg-sky-300 transition-all shadow-lg active:scale-95 disabled:opacity-50"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            <span>Save All Changes</span>
          </button>
        </div>
      </form>
    </div>
  );
}
