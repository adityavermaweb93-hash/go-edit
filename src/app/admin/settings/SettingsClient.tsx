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
        "Founded on a passion for pristine acoustic fidelity and reliable stage production, UD Sounds delivers professional sound system rentals, custom equipment flight cases, and specialized sound system management workshops for churches and institutions across Dimapur, Medziphema, Kohima, and the Northeast region.",
      email: "contact@udsounds.in",
      phone: "+91 98620 00000",
      whatsappNumber: "+91 98620 00000",
      address: "Dimapur",
      city: "Dimapur",
      state: "Nagaland",
      country: "India",
      instagramUrl: "https://www.instagram.com/ud_sounds/",
      primaryColor: "#08090d",
      accentColor: "#38bdf8",
    }
  );

  const [seoList, setSeoList] = useState<SeoItem[]>(initialSeo);
  const [activeTab, setActiveTab] = useState<"general" | "contact" | "seo">("general");
  const [saving, setSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSavedSuccess(false);

    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });

      if (res.ok) {
        setSavedSuccess(true);
        setTimeout(() => setSavedSuccess(false), 4000);
      }
    } catch (err) {
      console.error("Save error", err);
      alert("Failed to save settings.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 text-[#c3c4c7] text-xs">
      {/* ============================================================== */}
      {/* 1. WORDPRESS HEADER (options-general.php)                      */}
      {/* ============================================================== */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-[#2c3338]">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">General Settings</h1>
          <p className="text-[11px] text-[#8c8f94] mt-0.5">
            Configure core business identity, WhatsApp booking integration, and SEO metadata.
          </p>
        </div>

        {savedSuccess && (
          <div className="flex items-center gap-2 px-3 py-1.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-semibold animate-in fade-in">
            <CheckCircle2 className="w-4 h-4" />
            <span>Settings saved successfully.</span>
          </div>
        )}
      </div>

      {/* ============================================================== */}
      {/* 2. WORDPRESS NAV TABS (General | Contact | SEO)                */}
      {/* ============================================================== */}
      <div className="flex items-center gap-1 border-b border-[#2c3338] text-xs">
        <button
          onClick={() => setActiveTab("general")}
          className={`px-4 py-2 font-semibold transition-all border-b-2 -mb-px ${
            activeTab === "general"
              ? "text-white border-[#2271b1] bg-[#1d2327]"
              : "text-[#8c8f94] border-transparent hover:text-white"
          }`}
        >
          General
        </button>

        <button
          onClick={() => setActiveTab("contact")}
          className={`px-4 py-2 font-semibold transition-all border-b-2 -mb-px ${
            activeTab === "contact"
              ? "text-white border-[#2271b1] bg-[#1d2327]"
              : "text-[#8c8f94] border-transparent hover:text-white"
          }`}
        >
          Contact & Social Links
        </button>

        <button
          onClick={() => setActiveTab("seo")}
          className={`px-4 py-2 font-semibold transition-all border-b-2 -mb-px ${
            activeTab === "seo"
              ? "text-white border-[#2271b1] bg-[#1d2327]"
              : "text-[#8c8f94] border-transparent hover:text-white"
          }`}
        >
          SEO & Search Engines
        </button>
      </div>

      {/* ============================================================== */}
      {/* 3. WORDPRESS FORM-TABLE LAYOUT                                 */}
      {/* ============================================================== */}
      <form onSubmit={handleSaveSettings} className="space-y-6">
        {activeTab === "general" && (
          <div className="bg-[#1d2327] border border-[#2c3338] rounded p-4 sm:p-6 shadow-sm space-y-6">
            <table className="w-full text-left text-xs border-collapse">
              <tbody className="divide-y divide-[#2c3338]">
                {/* Site Title */}
                <tr className="block sm:table-row">
                  <th className="block sm:table-cell py-2 sm:py-4 pr-0 sm:pr-6 align-top font-bold text-white w-full sm:w-60">
                    Site Title
                  </th>
                  <td className="block sm:table-cell py-2 sm:py-4">
                    <input
                      type="text"
                      required
                      value={settings.businessName}
                      onChange={(e) =>
                        setSettings({ ...settings, businessName: e.target.value })
                      }
                      className="w-full max-w-lg px-3 py-1.5 bg-[#101520] border border-[#2c3338] rounded text-white text-xs focus:border-[#2271b1] focus:outline-none"
                    />
                    <p className="text-[11px] text-[#8c8f94] mt-1">
                      The official brand name displayed in headers, footers, and page titles.
                    </p>
                  </td>
                </tr>

                {/* Tagline */}
                <tr className="block sm:table-row">
                  <th className="block sm:table-cell py-2 sm:py-4 pr-0 sm:pr-6 align-top font-bold text-white w-full sm:w-60">
                    Tagline
                  </th>
                  <td className="block sm:table-cell py-2 sm:py-4">
                    <input
                      type="text"
                      required
                      value={settings.tagline}
                      onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
                      className="w-full max-w-xl px-3 py-1.5 bg-[#101520] border border-[#2c3338] rounded text-white text-xs focus:border-[#2271b1] focus:outline-none"
                    />
                    <p className="text-[11px] text-[#8c8f94] mt-1">
                      In a few words, explain what this audio company does.
                    </p>
                  </td>
                </tr>

                {/* Homepage Summary */}
                <tr className="block sm:table-row">
                  <th className="block sm:table-cell py-2 sm:py-4 pr-0 sm:pr-6 align-top font-bold text-white w-full sm:w-60">
                    Homepage Summary
                  </th>
                  <td className="block sm:table-cell py-2 sm:py-4">
                    <textarea
                      rows={3}
                      value={settings.aboutShort}
                      onChange={(e) =>
                        setSettings({ ...settings, aboutShort: e.target.value })
                      }
                      className="w-full max-w-xl px-3 py-2 bg-[#101520] border border-[#2c3338] rounded text-white text-xs focus:border-[#2271b1] focus:outline-none"
                    />
                    <p className="text-[11px] text-[#8c8f94] mt-1">
                      Hero introductory paragraph displayed below the main headline.
                    </p>
                  </td>
                </tr>

                {/* Full Brand Story */}
                <tr className="block sm:table-row">
                  <th className="block sm:table-cell py-2 sm:py-4 pr-0 sm:pr-6 align-top font-bold text-white w-full sm:w-60">
                    Company Story
                  </th>
                  <td className="block sm:table-cell py-2 sm:py-4">
                    <textarea
                      rows={5}
                      value={settings.aboutStory}
                      onChange={(e) =>
                        setSettings({ ...settings, aboutStory: e.target.value })
                      }
                      className="w-full max-w-xl px-3 py-2 bg-[#101520] border border-[#2c3338] rounded text-white text-xs focus:border-[#2271b1] focus:outline-none"
                    />
                    <p className="text-[11px] text-[#8c8f94] mt-1">
                      Rendered on the official About page detailing live concert and workshop experience.
                    </p>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "contact" && (
          <div className="bg-[#1d2327] border border-[#2c3338] rounded p-4 sm:p-6 shadow-sm space-y-6">
            <table className="w-full text-left text-xs border-collapse">
              <tbody className="divide-y divide-[#2c3338]">
                {/* Admin Email */}
                <tr className="block sm:table-row">
                  <th className="block sm:table-cell py-2 sm:py-4 pr-0 sm:pr-6 align-top font-bold text-white w-full sm:w-60">
                    Administration Email
                  </th>
                  <td className="block sm:table-cell py-2 sm:py-4">
                    <input
                      type="email"
                      required
                      value={settings.email}
                      onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                      className="w-full max-w-md px-3 py-1.5 bg-[#101520] border border-[#2c3338] rounded text-white text-xs focus:border-[#2271b1] focus:outline-none"
                    />
                    <p className="text-[11px] text-[#8c8f94] mt-1">
                      This address is used for admin notifications and client contact forms.
                    </p>
                  </td>
                </tr>

                {/* Phone & WhatsApp */}
                <tr className="block sm:table-row">
                  <th className="block sm:table-cell py-2 sm:py-4 pr-0 sm:pr-6 align-top font-bold text-white w-full sm:w-60">
                    WhatsApp Booking Number
                  </th>
                  <td className="block sm:table-cell py-2 sm:py-4">
                    <input
                      type="text"
                      value={settings.whatsappNumber}
                      onChange={(e) =>
                        setSettings({ ...settings, whatsappNumber: e.target.value })
                      }
                      placeholder="+91 98620 00000"
                      className="w-full max-w-md px-3 py-1.5 bg-[#101520] border border-[#2c3338] rounded text-white text-xs focus:border-[#2271b1] focus:outline-none"
                    />
                    <p className="text-[11px] text-[#8c8f94] mt-1">
                      The verified number used for direct WhatsApp quote buttons on the website.
                    </p>
                  </td>
                </tr>

                {/* Instagram URL */}
                <tr className="block sm:table-row">
                  <th className="block sm:table-cell py-2 sm:py-4 pr-0 sm:pr-6 align-top font-bold text-white w-full sm:w-60">
                    Instagram Profile URL
                  </th>
                  <td className="block sm:table-cell py-2 sm:py-4">
                    <input
                      type="url"
                      required
                      value={settings.instagramUrl}
                      onChange={(e) =>
                        setSettings({ ...settings, instagramUrl: e.target.value })
                      }
                      className="w-full max-w-md px-3 py-1.5 bg-[#101520] border border-[#2c3338] rounded text-white text-xs focus:border-[#2271b1] focus:outline-none"
                    />
                    <p className="text-[11px] text-[#8c8f94] mt-1">
                      Official account: https://www.instagram.com/ud_sounds/
                    </p>
                  </td>
                </tr>

                {/* City & State */}
                <tr className="block sm:table-row">
                  <th className="block sm:table-cell py-2 sm:py-4 pr-0 sm:pr-6 align-top font-bold text-white w-full sm:w-60">
                    Operating Region
                  </th>
                  <td className="block sm:table-cell py-2 sm:py-4">
                    <div className="flex gap-3 max-w-md">
                      <input
                        type="text"
                        value={settings.city}
                        onChange={(e) => setSettings({ ...settings, city: e.target.value })}
                        placeholder="Dimapur / Medziphema"
                        className="flex-1 px-3 py-1.5 bg-[#101520] border border-[#2c3338] rounded text-white text-xs focus:border-[#2271b1] focus:outline-none"
                      />
                      <input
                        type="text"
                        value={settings.state}
                        onChange={(e) => setSettings({ ...settings, state: e.target.value })}
                        placeholder="Nagaland"
                        className="w-32 px-3 py-1.5 bg-[#101520] border border-[#2c3338] rounded text-white text-xs focus:border-[#2271b1] focus:outline-none"
                      />
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "seo" && (
          <div className="bg-[#1d2327] border border-[#2c3338] rounded p-4 sm:p-6 shadow-sm space-y-6">
            <h3 className="font-bold text-white text-sm">Search Engine Optimization (Yoast/RankMath style)</h3>
            <p className="text-[11px] text-[#8c8f94]">
              Configure meta titles and descriptions for search results (Google, Bing, DuckDuckGo).
            </p>

            <table className="w-full text-left text-xs border-collapse">
              <tbody className="divide-y divide-[#2c3338]">
                <tr className="block sm:table-row">
                  <th className="block sm:table-cell py-2 sm:py-4 pr-0 sm:pr-6 align-top font-bold text-white w-full sm:w-60">
                    SEO Meta Title
                  </th>
                  <td className="block sm:table-cell py-2 sm:py-4">
                    <input
                      type="text"
                      defaultValue="UD Sounds | Professional Sound System Rental & Church Audio Workshops"
                      className="w-full max-w-xl px-3 py-1.5 bg-[#101520] border border-[#2c3338] rounded text-white text-xs focus:border-[#2271b1] focus:outline-none"
                    />
                  </td>
                </tr>

                <tr className="block sm:table-row">
                  <th className="block sm:table-cell py-2 sm:py-4 pr-0 sm:pr-6 align-top font-bold text-white w-full sm:w-60">
                    Meta Description
                  </th>
                  <td className="block sm:table-cell py-2 sm:py-4">
                    <textarea
                      rows={3}
                      defaultValue="Official website for UD Sounds. Premier live sound rentals, custom flight cases, live audio engineering, and 2-Day Church Sound System Management Workshops across Nagaland."
                      className="w-full max-w-xl px-3 py-2 bg-[#101520] border border-[#2c3338] rounded text-white text-xs focus:border-[#2271b1] focus:outline-none"
                    />
                  </td>
                </tr>

                <tr className="block sm:table-row">
                  <th className="block sm:table-cell py-2 sm:py-4 pr-0 sm:pr-6 align-top font-bold text-white w-full sm:w-60">
                    Target Keywords
                  </th>
                  <td className="block sm:table-cell py-2 sm:py-4">
                    <input
                      type="text"
                      defaultValue="UD Sounds, sound system rental Nagaland, church sound workshop, Dimapur live audio, Yamaha TF3"
                      className="w-full max-w-xl px-3 py-1.5 bg-[#101520] border border-[#2c3338] rounded text-white text-xs focus:border-[#2271b1] focus:outline-none"
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {/* Save Changes Button (Classic WordPress button-primary) */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-5 py-2 rounded bg-[#2271b1] hover:bg-[#135e96] text-white font-bold text-xs shadow-sm transition-colors disabled:opacity-50"
          >
            {saving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
            <span>Save Changes</span>
          </button>
        </div>
      </form>
    </div>
  );
}
