"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  ExternalLink,
  Loader2,
  Plus,
  Save,
  Trash2,
} from "lucide-react";
import type {
  FacilitiesPageData,
  FacilityHighlight,
  FacilityItem,
} from "@/lib/facilities";

interface FacilitiesAdminTabProps {
  onNotify: (msg: string) => void;
}

export function FacilitiesAdminTab({ onNotify }: FacilitiesAdminTabProps) {
  const [data, setData] = useState<FacilitiesPageData | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;
    fetch("/api/goedit/admin/facilities", { cache: "no-store" })
      .then((res) => res.json())
      .then((json) => {
        if (active && json?.data) {
          setData(json.data);
        }
      })
      .catch(() => onNotify("Failed to load facilities data"))
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [onNotify]);

  async function handleSave() {
    if (!data) return;
    setSaving(true);
    try {
      const res = await fetch("/api/goedit/admin/facilities", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          heroTitle: data.heroTitle,
          introHeading: data.introHeading,
          introDescription: data.introDescription,
          highlights: data.highlights.map((h, i) => ({ ...h, sortOrder: i })),
          items: data.items.map((it, i) => ({ ...it, sortOrder: i })),
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        onNotify(json.error || "Failed to save facilities");
        return;
      }
      setData(json.data);
      onNotify("Facilities saved & published to /facilities");
    } catch {
      onNotify("Network error while saving facilities");
    } finally {
      setSaving(false);
    }
  }

  function moveHighlight(index: number, delta: -1 | 1) {
    if (!data) return;
    const next = [...data.highlights];
    const target = index + delta;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    setData({
      ...data,
      highlights: next.map((h, i) => ({ ...h, sortOrder: i })),
    });
  }

  function updateHighlight(
    index: number,
    patch: Partial<FacilityHighlight>
  ) {
    if (!data) return;
    const next = data.highlights.map((h, i) =>
      i === index ? { ...h, ...patch } : h
    );
    setData({ ...data, highlights: next });
  }

  function addHighlight() {
    if (!data) return;
    const nextItem: FacilityHighlight = {
      id: `hl-${Date.now()}`,
      title: "New Highlight",
      description: "Describe this campus highlight.",
      imageUrl:
        "https://calvaryindia.com/wp-content/uploads/2021/07/icon_materials.png",
      sortOrder: data.highlights.length,
    };
    setData({ ...data, highlights: [...data.highlights, nextItem] });
  }

  function deleteHighlight(index: number) {
    if (!data) return;
    const next = data.highlights
      .filter((_, i) => i !== index)
      .map((h, i) => ({ ...h, sortOrder: i }));
    setData({ ...data, highlights: next });
  }

  function moveItem(index: number, delta: -1 | 1) {
    if (!data) return;
    const next = [...data.items];
    const target = index + delta;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    setData({
      ...data,
      items: next.map((it, i) => ({ ...it, sortOrder: i })),
    });
  }

  function updateItem(index: number, patch: Partial<FacilityItem>) {
    if (!data) return;
    const next = data.items.map((it, i) =>
      i === index ? { ...it, ...patch } : it
    );
    setData({ ...data, items: next });
  }

  function addItem() {
    if (!data) return;
    const nextItem: FacilityItem = {
      id: `fac-${Date.now()}`,
      title: "New Campus Facility",
      description: "Add a short description for this facility.",
      imageUrl:
        "https://calvaryindia.com/wp-content/uploads/2021/07/DSC_0386-Copy-scaled-1024x681.jpg",
      fullImageUrl:
        "https://calvaryindia.com/wp-content/uploads/2021/07/DSC_0386-Copy-scaled.jpg",
      sortOrder: data.items.length,
    };
    setData({ ...data, items: [nextItem, ...data.items].map((it, i) => ({ ...it, sortOrder: i })) });
  }

  function deleteItem(index: number) {
    if (!data) return;
    const next = data.items
      .filter((_, i) => i !== index)
      .map((it, i) => ({ ...it, sortOrder: i }));
    setData({ ...data, items: next });
  }

  if (loading || !data) {
    return (
      <div className="flex items-center justify-center py-20 text-slate-500">
        <Loader2 className="w-6 h-6 animate-spin mr-2" />
        Loading Facilities Manager...
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Facilities Page Manager
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Edit headings, highlight cards, and campus facility photos displayed
            at{" "}
            <code className="px-1.5 py-0.5 bg-slate-100 rounded text-xs">
              /facilities
            </code>
            .
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href="/facilities"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
          >
            <ExternalLink className="w-4 h-4" />
            View /facilities
          </a>
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold rounded-lg bg-[#84CC16] text-slate-900 hover:bg-[#a3e635] disabled:opacity-60"
          >
            {saving ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            Save Changes
          </button>
        </div>
      </div>

      {/* Section Header & Intro */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <h2 className="text-base font-bold text-slate-900">
          Hero &amp; Intro Section
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Hero Banner Title
            </label>
            <input
              type="text"
              value={data.heroTitle}
              onChange={(e) => setData({ ...data, heroTitle: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#84CC16]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Intro Heading
            </label>
            <input
              type="text"
              value={data.introHeading}
              onChange={(e) =>
                setData({ ...data, introHeading: e.target.value })
              }
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#84CC16]"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">
            Intro Description
          </label>
          <textarea
            rows={3}
            value={data.introDescription}
            onChange={(e) =>
              setData({ ...data, introDescription: e.target.value })
            }
            className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#84CC16]"
          />
        </div>
      </div>

      {/* Highlight Cards */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Highlight Cards ({data.highlights.length})
            </h2>
            <p className="text-xs text-slate-500">
              Three-column gold-framed feature cards shown above the photo grid.
            </p>
          </div>
          <button
            type="button"
            onClick={addHighlight}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Highlight
          </button>
        </div>

        <div className="space-y-3">
          {data.highlights.map((hl, idx) => (
            <div
              key={hl.id}
              className="border border-slate-200 rounded-lg p-3.5 flex flex-col sm:flex-row gap-3.5 items-start bg-slate-50/50"
            >
              <div className="w-16 h-16 shrink-0 bg-[#B98E2B] p-2 rounded flex items-center justify-center overflow-hidden">
                <img
                  src={hl.imageUrl}
                  alt={hl.title}
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-2.5 w-full">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 mb-0.5">
                    Title
                  </label>
                  <input
                    type="text"
                    value={hl.title}
                    onChange={(e) =>
                      updateHighlight(idx, { title: e.target.value })
                    }
                    className="w-full px-2.5 py-1.5 text-sm border border-slate-200 rounded bg-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 mb-0.5">
                    Icon / Image URL
                  </label>
                  <input
                    type="text"
                    value={hl.imageUrl}
                    onChange={(e) =>
                      updateHighlight(idx, { imageUrl: e.target.value })
                    }
                    className="w-full px-2.5 py-1.5 text-sm border border-slate-200 rounded bg-white"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-[11px] font-semibold text-slate-500 mb-0.5">
                    Description
                  </label>
                  <input
                    type="text"
                    value={hl.description}
                    onChange={(e) =>
                      updateHighlight(idx, { description: e.target.value })
                    }
                    className="w-full px-2.5 py-1.5 text-sm border border-slate-200 rounded bg-white"
                  />
                </div>
              </div>

              <div className="flex sm:flex-col items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => moveHighlight(idx, -1)}
                  disabled={idx === 0}
                  title="Move up"
                  className="p-1.5 rounded border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 disabled:opacity-35"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => moveHighlight(idx, 1)}
                  disabled={idx === data.highlights.length - 1}
                  title="Move down"
                  className="p-1.5 rounded border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 disabled:opacity-35"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => deleteHighlight(idx)}
                  title="Delete highlight"
                  className="p-1.5 rounded border border-red-200 bg-white text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Facility Gallery Items */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Facility Gallery Items ({data.items.length})
            </h2>
            <p className="text-xs text-slate-500">
              Add, edit, delete, or reorder facility photographs and captions.
            </p>
          </div>
          <button
            type="button"
            onClick={addItem}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Facility
          </button>
        </div>

        <div className="space-y-3">
          {data.items.map((item, idx) => (
            <div
              key={item.id}
              className="border border-slate-200 rounded-lg p-3.5 flex flex-col sm:flex-row gap-3.5 items-start bg-slate-50/50"
            >
              <div className="w-20 h-20 shrink-0 rounded overflow-hidden bg-slate-200 border border-slate-200">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-2.5 w-full">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 mb-0.5">
                    Title
                  </label>
                  <input
                    type="text"
                    value={item.title}
                    onChange={(e) => updateItem(idx, { title: e.target.value })}
                    className="w-full px-2.5 py-1.5 text-sm border border-slate-200 rounded bg-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 mb-0.5">
                    Thumbnail Image URL
                  </label>
                  <input
                    type="text"
                    value={item.imageUrl}
                    onChange={(e) =>
                      updateItem(idx, { imageUrl: e.target.value })
                    }
                    className="w-full px-2.5 py-1.5 text-sm border border-slate-200 rounded bg-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 mb-0.5">
                    Full-Resolution Lightbox URL (optional)
                  </label>
                  <input
                    type="text"
                    value={item.fullImageUrl || ""}
                    onChange={(e) =>
                      updateItem(idx, { fullImageUrl: e.target.value })
                    }
                    placeholder="Defaults to Thumbnail URL"
                    className="w-full px-2.5 py-1.5 text-sm border border-slate-200 rounded bg-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 mb-0.5">
                    Description
                  </label>
                  <input
                    type="text"
                    value={item.description}
                    onChange={(e) =>
                      updateItem(idx, { description: e.target.value })
                    }
                    className="w-full px-2.5 py-1.5 text-sm border border-slate-200 rounded bg-white"
                  />
                </div>
              </div>

              <div className="flex sm:flex-col items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => moveItem(idx, -1)}
                  disabled={idx === 0}
                  title="Move up"
                  className="p-1.5 rounded border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 disabled:opacity-35"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => moveItem(idx, 1)}
                  disabled={idx === data.items.length - 1}
                  title="Move down"
                  className="p-1.5 rounded border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 disabled:opacity-35"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => deleteItem(idx)}
                  title="Delete facility"
                  className="p-1.5 rounded border border-red-200 bg-white text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
