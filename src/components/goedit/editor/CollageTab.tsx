"use client";

import React, { useState } from "react";
import { Canvas, Rect, Textbox } from "fabric";

interface CollageTabProps {
  canvas: Canvas | null;
  docWidth: number;
  docHeight: number;
  onDone: () => void;
}

interface CollageLayout {
  id: string;
  name: string;
  count: number;
  cols: number;
  rows: number;
  theme?: string;
}

const COLLAGE_LAYOUTS: CollageLayout[] = [
  { id: "c-2", name: "2-Photo Split", count: 2, cols: 2, rows: 1 },
  { id: "c-3", name: "3-Photo Row", count: 3, cols: 3, rows: 1 },
  { id: "c-4", name: "4-Photo Grid", count: 4, cols: 2, rows: 2 },
  { id: "c-6", name: "6-Photo Conference", count: 6, cols: 3, rows: 2, theme: "Church Conference Highlights" },
  { id: "c-9", name: "9-Photo Youth Grid", count: 9, cols: 3, rows: 3, theme: "Youth Fellowship Moments" },
  { id: "c-12", name: "12-Photo Memorial", count: 12, cols: 4, rows: 3, theme: "Celebration of Life Memories" },
];

const EVENT_PRESETS = [
  { id: "p-church", label: "Church Conference", count: 6, cols: 3, rows: 2, title: "CONFERENCE HIGHLIGHTS" },
  { id: "p-youth", label: "Youth Meeting", count: 4, cols: 2, rows: 2, title: "YOUTH FELLOWSHIP" },
  { id: "p-pastor", label: "Pastors' Conference", count: 3, cols: 3, rows: 1, title: "PASTORS' SUMMIT" },
  { id: "p-wedding", label: "Wedding Celebration", count: 4, cols: 2, rows: 2, title: "OUR WEDDING STORY" },
  { id: "p-birthday", label: "Birthday Collage", count: 6, cols: 2, rows: 3, title: "HAPPY BIRTHDAY" },
  { id: "p-memorial", label: "Memorial Programme", count: 9, cols: 3, rows: 3, title: "IN LOVING MEMORY" },
];

export function CollageTab({
  canvas,
  docWidth,
  docHeight,
  onDone,
}: CollageTabProps) {
  const [gap, setGap] = useState(20);
  const [radius, setRadius] = useState(16);
  const [borderColor, setBorderColor] = useState("#D4AF37");

  function insertCollage(cols: number, rows: number, heading?: string) {
    if (!canvas) return;
    const padX = Math.round(docWidth * 0.08);
    const topStart = heading ? Math.round(docHeight * 0.16) : Math.round(docHeight * 0.08);
    const availW = docWidth - padX * 2;
    const availH = docHeight - topStart - Math.round(docHeight * 0.08);

    if (heading) {
      const title = new Textbox(heading, {
        left: padX,
        top: Math.round(docHeight * 0.06),
        width: availW,
        fontSize: Math.round(docWidth * 0.048),
        fontFamily: "Playfair Display, Georgia, serif",
        fontWeight: "bold",
        fill: "#14181F",
        textAlign: "center",
      });
      canvas.add(title);
    }

    const cellW = (availW - gap * (cols - 1)) / cols;
    const cellH = (availH - gap * (rows - 1)) / rows;

    let idx = 1;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = padX + c * (cellW + gap);
        const y = topStart + r * (cellH + gap);
        const frame = new Rect({
          left: x,
          top: y,
          width: cellW,
          height: cellH,
          rx: radius,
          ry: radius,
          fill: "#E2E8F0",
          stroke: borderColor,
          strokeWidth: 3,
        });
        (frame as Rect & { name?: string }).name = `Collage Frame ${idx}`;
        canvas.add(frame);

        const hint = new Textbox(`Photo ${idx}`, {
          left: x + 8,
          top: y + cellH / 2 - 14,
          width: Math.max(40, cellW - 16),
          fontSize: Math.max(16, Math.round(cellW * 0.09)),
          fontFamily: "Plus Jakarta Sans, sans-serif",
          fill: "#64748B",
          textAlign: "center",
        });
        (hint as Textbox & { name?: string }).name = `Photo ${idx} Label`;
        canvas.add(hint);
        idx++;
      }
    }

    canvas.requestRenderAll();
    onDone();
  }

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-go-border bg-go-bg p-3 space-y-3">
        <h3 className="text-[11px] font-bold uppercase tracking-wider text-go-muted">
          Frame Settings
        </h3>
        <div>
          <div className="flex justify-between text-[11px] mb-1">
            <span className="font-semibold">Spacing</span>
            <span>{gap} px</span>
          </div>
          <input
            type="range"
            min={4}
            max={48}
            value={gap}
            onChange={(e) => setGap(Number(e.target.value))}
            className="w-full accent-go-lime"
          />
        </div>
        <div>
          <div className="flex justify-between text-[11px] mb-1">
            <span className="font-semibold">Corner Radius</span>
            <span>{radius} px</span>
          </div>
          <input
            type="range"
            min={0}
            max={60}
            value={radius}
            onChange={(e) => setRadius(Number(e.target.value))}
            className="w-full accent-go-lime"
          />
        </div>
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-semibold">Frame Border</span>
          <input
            type="color"
            value={borderColor}
            onChange={(e) => setBorderColor(e.target.value)}
            className="h-7 w-14 rounded border border-go-border cursor-pointer"
          />
        </div>
      </div>

      <div>
        <h3 className="text-[11px] font-bold uppercase tracking-wider text-go-muted mb-2">
          Grid Layouts (2–12 Photos)
        </h3>
        <div className="grid grid-cols-2 gap-2">
          {COLLAGE_LAYOUTS.map((layout) => (
            <button
              key={layout.id}
              type="button"
              onClick={() => insertCollage(layout.cols, layout.rows, layout.theme)}
              className="rounded-xl border border-go-border bg-white p-2.5 text-left hover:border-go-lime transition"
            >
              <div
                className="grid gap-1 h-14 bg-go-bg p-1 rounded-lg mb-1.5"
                style={{
                  gridTemplateColumns: `repeat(${layout.cols}, minmax(0, 1fr))`,
                  gridTemplateRows: `repeat(${layout.rows}, minmax(0, 1fr))`,
                }}
              >
                {Array.from({ length: layout.count }).map((_, i) => (
                  <div key={i} className="bg-slate-300 rounded-[2px]" />
                ))}
              </div>
              <p className="text-[11px] font-semibold text-go-charcoal">
                {layout.name}
              </p>
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-[11px] font-bold uppercase tracking-wider text-go-muted mb-2">
          Event Collage Presets
        </h3>
        <div className="space-y-1.5">
          {EVENT_PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => insertCollage(p.cols, p.rows, p.title)}
              className="w-full flex items-center justify-between rounded-xl border border-go-border bg-white px-3 py-2 text-xs font-semibold text-go-charcoal hover:border-go-lime transition"
            >
              <span>{p.label}</span>
              <span className="text-[10px] text-go-muted">{p.count} Photos</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
