"use client";

import React, { useState } from "react";
import { X, Download, Share2, FileImage, FileText, Loader2 } from "lucide-react";
import { jsPDF } from "jspdf";

interface ExportModalProps {
  open: boolean;
  title: string;
  width: number;
  height: number;
  onClose: () => void;
  getExportDataUrl: (options: {
    format: "png" | "jpeg";
    multiplier: number;
    quality: number;
    transparent?: boolean;
  }) => string | null;
}

export function ExportModal({
  open,
  title,
  width,
  height,
  onClose,
  getExportDataUrl,
}: ExportModalProps) {
  const [format, setFormat] = useState<"png" | "jpeg" | "pdf">("png");
  const [scale, setScale] = useState<1 | 2 | 3>(2);
  const [quality, setQuality] = useState<number>(92);
  const [transparentBg, setTransparentBg] = useState(false);
  const [exporting, setExporting] = useState(false);

  if (!open) return null;

  const safeFileName =
    title
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9-_]+/g, "-")
      .replace(/^-|-$/g, "") || "go-edit-design";

  async function handleDownload() {
    setExporting(true);
    try {
      if (format === "pdf") {
        const dataUrl = getExportDataUrl({
          format: "jpeg",
          multiplier: scale,
          quality: 0.96,
        });
        if (!dataUrl) return;
        const orientation = width >= height ? "landscape" : "portrait";
        const pdf = new jsPDF({
          orientation,
          unit: "px",
          format: [width, height],
          hotfixes: ["px_scaling"],
        });
        pdf.addImage(dataUrl, "JPEG", 0, 0, width, height);
        pdf.save(`${safeFileName}.pdf`);
      } else {
        const dataUrl = getExportDataUrl({
          format,
          multiplier: scale,
          quality: quality / 100,
          transparent: format === "png" && transparentBg,
        });
        if (!dataUrl) return;
        const link = document.createElement("a");
        link.href = dataUrl;
        link.download = `${safeFileName}.${format === "jpeg" ? "jpg" : "png"}`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
    } finally {
      setExporting(false);
    }
  }

  async function handleMobileShare() {
    setExporting(true);
    try {
      const dataUrl = getExportDataUrl({
        format: format === "pdf" ? "png" : format,
        multiplier: scale,
        quality: quality / 100,
      });
      if (!dataUrl) return;
      const res = await fetch(dataUrl);
      const blob = await res.blob();
      const ext = format === "jpeg" ? "jpg" : "png";
      const file = new File([blob], `${safeFileName}.${ext}`, {
        type: blob.type,
      });
      if (navigator.share && navigator.canShare?.({ files: [file] })) {
        await navigator.share({
          title,
          text: "Created with Go-edit",
          files: [file],
        });
      } else {
        await handleDownload();
      }
    } catch {
      // User cancelled share
    } finally {
      setExporting(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-fade-up">
      <div className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl border border-go-border">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-lg p-2 text-go-muted hover:bg-go-surfaceAlt"
          aria-label="Close export modal"
        >
          <X className="w-5 h-5" />
        </button>

        <h2 className="text-xl font-bold text-go-charcoal">Export Design</h2>
        <p className="text-xs text-go-muted mt-1">
          Download a clean, high-resolution copy without editor controls.
        </p>

        <div className="mt-5 space-y-4">
          {/* Format */}
          <div>
            <label className="block text-xs font-semibold text-go-ink mb-2">
              File Format
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { id: "png", label: "PNG", desc: "Crisp & lossless", icon: FileImage },
                  { id: "jpeg", label: "JPG", desc: "Smaller file", icon: FileImage },
                  { id: "pdf", label: "PDF", desc: "Print-ready", icon: FileText },
                ] as const
              ).map((opt) => {
                const Icon = opt.icon;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setFormat(opt.id)}
                    className={`flex flex-col items-center rounded-xl border p-3 text-center transition ${
                      format === opt.id
                        ? "border-go-lime bg-go-limeSoft/60 text-go-charcoal"
                        : "border-go-border bg-white text-go-muted hover:text-go-charcoal"
                    }`}
                  >
                    <Icon className="w-4 h-4 mb-1" />
                    <span className="text-xs font-bold">{opt.label}</span>
                    <span className="text-[10px]">{opt.desc}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Resolution */}
          <div>
            <label className="block text-xs font-semibold text-go-ink mb-2">
              Resolution ({width * scale} × {height * scale} px)
            </label>
            <div className="grid grid-cols-3 gap-2">
              {([1, 2, 3] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setScale(s)}
                  className={`rounded-xl border py-2 text-xs font-semibold transition ${
                    scale === s
                      ? "border-go-charcoal bg-go-charcoal text-white"
                      : "border-go-border bg-go-bg text-go-ink"
                  }`}
                >
                  {s}x {s === 1 ? "Standard" : s === 2 ? "High" : "Ultra"}
                </button>
              ))}
            </div>
          </div>

          {/* Transparent Background for PNG */}
          {format === "png" && (
            <label className="flex items-center justify-between rounded-xl border border-go-border bg-go-bg px-3 py-2.5 text-xs font-semibold text-go-charcoal cursor-pointer">
              <span>Transparent Background (PNG)</span>
              <input
                type="checkbox"
                checked={transparentBg}
                onChange={(e) => setTransparentBg(e.target.checked)}
                className="h-4 w-4 accent-go-lime"
              />
            </label>
          )}

          {/* Quality for JPG */}
          {format === "jpeg" && (
            <div>
              <div className="flex justify-between text-xs font-semibold text-go-ink mb-1">
                <span>JPG Quality</span>
                <span>{quality}%</span>
              </div>
              <input
                type="range"
                min={50}
                max={100}
                value={quality}
                onChange={(e) => setQuality(Number(e.target.value))}
                className="w-full accent-go-lime"
              />
            </div>
          )}
        </div>

        <div className="mt-6 flex flex-col sm:flex-row gap-2.5">
          <button
            onClick={handleDownload}
            disabled={exporting}
            className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-go-charcoal px-4 py-3 text-sm font-semibold text-white hover:bg-black transition disabled:opacity-60"
          >
            {exporting ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Download className="w-4 h-4 text-go-limeBright" />
            )}
            Download {format.toUpperCase()}
          </button>
          <button
            onClick={handleMobileShare}
            disabled={exporting}
            className="flex items-center justify-center gap-2 rounded-xl border border-go-border bg-go-bg px-4 py-3 text-sm font-semibold text-go-charcoal hover:bg-go-surfaceAlt transition"
            title="Save to device gallery or share"
          >
            <Share2 className="w-4 h-4" />
            Share / Save
          </button>
        </div>
      </div>
    </div>
  );
}
