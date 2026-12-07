"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { X, Maximize2, ArrowRight, Sparkles } from "lucide-react";
import { DIMENSION_PRESETS } from "@/lib/goedit/types";

interface StartFromScratchModalProps {
  open: boolean;
  onClose: () => void;
}

export function StartFromScratchModal({
  open,
  onClose,
}: StartFromScratchModalProps) {
  const router = useRouter();
  const [title, setTitle] = useState("Untitled Church Design");
  const [customWidth, setCustomWidth] = useState(1080);
  const [customHeight, setCustomHeight] = useState(1080);

  if (!open) return null;

  function launchBlank(width: number, height: number, label: string) {
    const params = new URLSearchParams({
      new: "1",
      width: String(width),
      height: String(height),
      label,
      title: title.trim() || "Untitled Design",
    });
    onClose();
    router.push(`/editor?${params.toString()}`);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-fade-up">
      <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white p-6 sm:p-8 shadow-2xl border border-go-border">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-lg p-2 text-go-muted hover:bg-go-surfaceAlt hover:text-go-charcoal transition"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-go-lime mb-1">
          <Sparkles className="w-4 h-4" />
          Start from Scratch
        </div>
        <h2 className="text-2xl font-bold text-go-charcoal">
          Choose your canvas dimensions
        </h2>
        <p className="text-sm text-go-muted mt-1">
          Select a standard church print size, social media format, or enter custom pixel dimensions.
        </p>

        <div className="mt-5">
          <label className="block text-xs font-semibold text-go-ink mb-1.5">
            Design Name
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Sunday Morning Bulletin"
            className="w-full rounded-xl border border-go-border bg-go-bg px-3.5 py-2.5 text-sm focus:border-go-lime focus:bg-white focus:outline-none"
          />
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {DIMENSION_PRESETS.map((preset) => (
            <button
              key={preset.id}
              onClick={() =>
                launchBlank(preset.width, preset.height, preset.label)
              }
              className="group flex flex-col justify-between rounded-xl border border-go-border bg-white p-4 text-left hover:border-go-lime hover:shadow-card-hover transition"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-go-charcoal group-hover:text-black">
                    {preset.name}
                  </span>
                  <span className="rounded-md bg-go-surfaceAlt px-2 py-0.5 text-[11px] font-semibold text-go-muted">
                    {preset.orientation}
                  </span>
                </div>
                <p className="mt-1 text-xs text-go-muted">
                  {preset.description}
                </p>
              </div>
              <div className="mt-3 flex items-center justify-between pt-2 border-t border-go-border/60 text-xs font-semibold text-go-ink">
                <span>
                  {preset.width} × {preset.height} px
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-go-lime opacity-0 group-hover:opacity-100 transition" />
              </div>
            </button>
          ))}
        </div>

        {/* Custom Dimensions */}
        <div className="mt-6 rounded-xl border border-go-border bg-go-bg p-4">
          <div className="flex items-center gap-2 text-sm font-bold text-go-charcoal mb-3">
            <Maximize2 className="w-4 h-4 text-go-lime" />
            Custom Dimensions
          </div>
          <div className="flex flex-wrap items-end gap-3">
            <div className="flex-1 min-w-[120px]">
              <label className="block text-xs font-medium text-go-muted mb-1">
                Width (px)
              </label>
              <input
                type="number"
                min={200}
                max={4000}
                value={customWidth}
                onChange={(e) => setCustomWidth(Number(e.target.value) || 800)}
                className="w-full rounded-lg border border-go-border bg-white px-3 py-2 text-sm focus:border-go-lime focus:outline-none"
              />
            </div>
            <div className="flex-1 min-w-[120px]">
              <label className="block text-xs font-medium text-go-muted mb-1">
                Height (px)
              </label>
              <input
                type="number"
                min={200}
                max={4000}
                value={customHeight}
                onChange={(e) => setCustomHeight(Number(e.target.value) || 800)}
                className="w-full rounded-lg border border-go-border bg-white px-3 py-2 text-sm focus:border-go-lime focus:outline-none"
              />
            </div>
            <button
              onClick={() =>
                launchBlank(
                  Math.max(200, Math.min(4000, customWidth)),
                  Math.max(200, Math.min(4000, customHeight)),
                  `Custom (${customWidth} × ${customHeight})`
                )
              }
              className="rounded-xl bg-go-charcoal px-5 py-2.5 text-sm font-semibold text-white hover:bg-black transition"
            >
              Create Custom Canvas
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
