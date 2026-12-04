"use client";

import { useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { SDS_GALLERY } from "@/lib/sdsData";

const CATEGORIES = ["All", "Cranes", "JCB", "Projects", "Fabrication"] as const;

export default function SdsGallerySection() {
  const [filter, setFilter] = useState<string>("All");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const visible =
    filter === "All"
      ? SDS_GALLERY
      : SDS_GALLERY.filter((item) => item.category === filter);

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
      <div className="flex flex-wrap gap-2.5 mb-7" role="tablist" aria-label="Gallery Categories">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => {
              setFilter(cat);
              setLightboxIdx(null);
            }}
            className={`px-4 py-2 rounded-full text-sm font-semibold border transition-colors ${
              filter === cat
                ? "bg-sds-navy text-sds-yellow border-sds-navy"
                : "bg-white text-sds-navy border-sds-border hover:border-sds-navy"
            }`}
          >
            {cat === "All" ? "All Photos" : cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {visible.map((item, idx) => (
          <figure
            key={item.id}
            className="rounded-xl overflow-hidden bg-sds-navy shadow-sm group"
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
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <figcaption className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-sds-navy/95 via-sds-navy/60 to-transparent text-white">
                <span className="block font-semibold text-sm">{item.title}</span>
                <span className="block text-xs text-sds-yellow font-semibold">
                  {item.category}
                </span>
              </figcaption>
            </button>
          </figure>
        ))}
      </div>

      {/* Lightbox */}
      {activeItem && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Image Preview"
          onClick={() => setLightboxIdx(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/15 text-white flex items-center justify-center hover:bg-white/25"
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
            className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/15 text-white flex items-center justify-center hover:bg-white/25"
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
              className="max-w-full max-h-[75vh] object-contain rounded-lg mx-auto"
            />
            <p className="text-white font-semibold mt-3 text-sm sm:text-base">
              {activeItem.title}
            </p>
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((i) => (i === null ? null : (i + 1) % visible.length));
            }}
            className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/15 text-white flex items-center justify-center hover:bg-white/25"
            aria-label="Next image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </div>
  );
}
