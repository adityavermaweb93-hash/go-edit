"use client";

import { useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { SDS_GALLERY } from "@/lib/sdsData";

const CATEGORIES = ["All", "Cranes", "JCB", "Projects", "Fabrication"] as const;

export default function SdsGallerySection({ limit }: { limit?: number }) {
  const [filter, setFilter] = useState<string>("All");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filtered =
    filter === "All"
      ? SDS_GALLERY
      : SDS_GALLERY.filter((item) => item.category === filter);
  const visible = limit ? filtered.slice(0, limit) : filtered;

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowLeft") {
        setLightboxIdx((i) => (i === null ? null : (i - 1 + visible.length) % visible.length));
      }
      if (e.key === "ArrowRight") {
        setLightboxIdx((i) => (i === null ? null : (i + 1) % visible.length));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx, visible.length]);

  const activeItem = lightboxIdx !== null ? visible[lightboxIdx] : null;

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-8" role="tablist" aria-label="Gallery Categories">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => {
              setFilter(cat);
              setLightboxIdx(null);
            }}
            className={`px-4 py-2 rounded-sm text-xs font-bold uppercase tracking-wider border transition-colors ${
              filter === cat
                ? "bg-sds-yellow text-sds-black border-sds-yellow"
                : "bg-sds-charcoal text-sds-light border-sds-border hover:border-sds-yellow/60"
            }`}
          >
            {cat === "All" ? "All Projects" : cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {visible.map((item, idx) => (
          <figure
            key={item.id}
            className="sds-reveal rounded-sm overflow-hidden bg-sds-charcoal border border-sds-border hover:border-sds-yellow transition-colors group"
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className="relative block w-full aspect-[4/3] overflow-hidden text-left"
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, transparent 40%, rgba(7,9,12,0.92) 100%)",
                }}
              />
              <span className="absolute top-3 right-3 w-8 h-8 rounded-sm bg-sds-black/75 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-4 h-4 text-sds-yellow" />
              </span>
              <figcaption className="absolute inset-x-0 bottom-0 p-4 text-white">
                <span className="block text-[11px] text-sds-yellow font-bold uppercase tracking-wider mb-0.5">
                  {item.category}
                </span>
                <span className="block font-bold text-sm">{item.title}</span>
              </figcaption>
            </button>
          </figure>
        ))}
      </div>

      {/* Full-Screen Lightbox */}
      {activeItem && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Image Preview"
          onClick={() => setLightboxIdx(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            className="absolute top-5 right-5 w-11 h-11 rounded-sm bg-sds-charcoal border border-sds-border text-white flex items-center justify-center hover:border-sds-yellow"
            aria-label="Close preview"
          >
            <X className="w-6 h-6" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((i) =>
                i === null ? null : (i - 1 + visible.length) % visible.length
              );
            }}
            className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-sm bg-sds-charcoal border border-sds-border text-white flex items-center justify-center hover:border-sds-yellow"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div
            className="max-w-4xl max-h-[85vh] text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activeItem.image}
              alt={activeItem.title}
              className="max-w-full max-h-[75vh] object-contain mx-auto border border-sds-border"
            />
            <p className="text-white font-bold mt-3 text-sm sm:text-base">
              {activeItem.title}
            </p>
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((i) => (i === null ? null : (i + 1) % visible.length));
            }}
            className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-sm bg-sds-charcoal border border-sds-border text-white flex items-center justify-center hover:border-sds-yellow"
            aria-label="Next image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </div>
  );
}
