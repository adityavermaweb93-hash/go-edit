"use client";

import React, { useEffect, useState } from "react";
import { Canvas, FabricImage, Textbox } from "fabric";
import { Plus, Trash2 } from "lucide-react";
import { EDITOR_FONTS } from "@/lib/goedit/elements";

interface BrandKitData {
  colors: string[];
  fonts: string[];
  logos: { id: string; name: string; dataUrl: string }[];
}

const DEFAULT_BRAND_KIT: BrandKitData = {
  colors: ["#101C2C", "#D4AF37", "#A3E635", "#FFFFFF"],
  fonts: ["Playfair Display, Georgia, serif", "Plus Jakarta Sans, sans-serif"],
  logos: [],
};

interface BrandKitTabProps {
  canvas: Canvas | null;
  onApplyColor: (hex: string) => void;
  onApplyFont: (font: string) => void;
  onDone: () => void;
}

export function BrandKitTab({
  canvas,
  onApplyColor,
  onApplyFont,
  onDone,
}: BrandKitTabProps) {
  const [kit, setKit] = useState<BrandKitData>(DEFAULT_BRAND_KIT);
  const [newColor, setNewColor] = useState("#2563EB");

  useEffect(() => {
    try {
      const raw = localStorage.getItem("goedit_brand_kit");
      if (raw) {
        const parsed = JSON.parse(raw);
        setKit({ ...DEFAULT_BRAND_KIT, ...parsed });
      }
    } catch {
      // ignore
    }
  }, []);

  function saveKit(next: BrandKitData) {
    setKit(next);
    try {
      localStorage.setItem("goedit_brand_kit", JSON.stringify(next));
    } catch {
      // ignore
    }
  }

  function addBrandColor() {
    if (kit.colors.includes(newColor)) return;
    saveKit({ ...kit, colors: [...kit.colors, newColor] });
  }

  function removeColor(c: string) {
    saveKit({ ...kit, colors: kit.colors.filter((x) => x !== c) });
  }

  function toggleBrandFont(fontVal: string) {
    const exists = kit.fonts.includes(fontVal);
    saveKit({
      ...kit,
      fonts: exists
        ? kit.fonts.filter((f) => f !== fontVal)
        : [...kit.fonts, fontVal],
    });
  }

  function handleLogoUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result || "");
      if (!dataUrl) return;
      saveKit({
        ...kit,
        logos: [
          ...kit.logos,
          { id: `logo-${Date.now()}`, name: file.name, dataUrl },
        ],
      });
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  }

  async function addLogoToCanvas(dataUrl: string, name: string) {
    if (!canvas) return;
    const img = await FabricImage.fromURL(dataUrl, { crossOrigin: "anonymous" });
    img.scaleToWidth(220);
    img.set({ left: 100, top: 100 });
    (img as FabricImage & { name?: string }).name = name;
    canvas.add(img);
    canvas.setActiveObject(img);
    canvas.requestRenderAll();
    onDone();
  }

  function addBrandedHeading(fontFamily: string) {
    if (!canvas) return;
    const tb = new Textbox("Brand Heading", {
      left: 120,
      top: 160,
      width: 520,
      fontSize: 56,
      fontFamily,
      fontWeight: "bold",
      fill: kit.colors[0] || "#14181F",
    });
    canvas.add(tb);
    canvas.setActiveObject(tb);
    canvas.requestRenderAll();
    onDone();
  }

  return (
    <div className="space-y-5 text-xs">
      {/* Brand Colours */}
      <div>
        <h3 className="text-[11px] font-bold uppercase tracking-wider text-go-muted mb-2">
          Brand Colours
        </h3>
        <div className="flex flex-wrap gap-2 mb-2">
          {kit.colors.map((c) => (
            <div key={c} className="group relative">
              <button
                type="button"
                onClick={() => onApplyColor(c)}
                className="w-8 h-8 rounded-lg border border-go-border shadow-sm"
                style={{ backgroundColor: c }}
                title={`Apply ${c} to selected element`}
              />
              <button
                type="button"
                onClick={() => removeColor(c)}
                className="hidden group-hover:flex absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-red-600 text-white items-center justify-center text-[9px]"
                title="Remove colour"
              >
                ×
              </button>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <input
            type="color"
            value={newColor}
            onChange={(e) => setNewColor(e.target.value)}
            className="h-8 w-10 rounded border border-go-border cursor-pointer"
          />
          <button
            type="button"
            onClick={addBrandColor}
            className="flex-1 inline-flex items-center justify-center gap-1 rounded-lg border border-go-border bg-go-bg py-1.5 font-semibold hover:border-go-lime"
          >
            <Plus className="w-3.5 h-3.5" /> Save Colour
          </button>
        </div>
      </div>

      {/* Brand Logos */}
      <div>
        <h3 className="text-[11px] font-bold uppercase tracking-wider text-go-muted mb-2">
          Saved Brand Logos
        </h3>
        <label className="block w-full cursor-pointer rounded-xl border-2 border-dashed border-go-border bg-go-bg py-3 text-center font-semibold text-go-charcoal hover:border-go-lime mb-2">
          + Upload Church / Brand Logo
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleLogoUpload}
          />
        </label>
        {kit.logos.length > 0 && (
          <div className="grid grid-cols-2 gap-2">
            {kit.logos.map((logo) => (
              <div
                key={logo.id}
                className="relative rounded-xl border border-go-border bg-white p-2 flex flex-col items-center"
              >
                <button
                  type="button"
                  onClick={() => addLogoToCanvas(logo.dataUrl, logo.name)}
                  className="w-full h-14 flex items-center justify-center"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={logo.dataUrl}
                    alt={logo.name}
                    className="max-h-12 object-contain"
                  />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    saveKit({
                      ...kit,
                      logos: kit.logos.filter((l) => l.id !== logo.id),
                    })
                  }
                  className="mt-1 text-[10px] text-red-500 flex items-center gap-1"
                >
                  <Trash2 className="w-3 h-3" /> Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Preferred Fonts */}
      <div>
        <h3 className="text-[11px] font-bold uppercase tracking-wider text-go-muted mb-2">
          Preferred Fonts
        </h3>
        <div className="space-y-1.5">
          {EDITOR_FONTS.map((f) => {
            const active = kit.fonts.includes(f.value);
            return (
              <div
                key={f.value}
                className="flex items-center justify-between rounded-lg border border-go-border bg-white px-2.5 py-1.5"
              >
                <button
                  type="button"
                  onClick={() => {
                    onApplyFont(f.value);
                    addBrandedHeading(f.value);
                  }}
                  style={{ fontFamily: f.value }}
                  className="text-left text-xs font-semibold text-go-charcoal truncate flex-1"
                >
                  {f.label}
                </button>
                <button
                  type="button"
                  onClick={() => toggleBrandFont(f.value)}
                  className={`ml-2 rounded px-2 py-0.5 text-[10px] font-bold ${
                    active
                      ? "bg-go-limeSoft text-go-charcoal"
                      : "bg-go-bg text-go-muted"
                  }`}
                >
                  {active ? "Pinned" : "Pin"}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
