"use client";

import React, { useState } from "react";
import Image from "next/image";
import Lightbox, { LightboxItem } from "@/components/Lightbox";
import { Filter, ExternalLink, Instagram, ZoomIn } from "lucide-react";

interface GalleryClientProps {
  initialItems: LightboxItem[];
}

const categories = [
  { id: "all", label: "All Genuine Assets" },
  { id: "live-events", label: "Live Concerts & Events" },
  { id: "workshops", label: "Church Audio Workshops" },
  { id: "equipment", label: "Mixing Consoles & Audio Gear" },
  { id: "flight-cases", label: "Custom Flight Cases" },
];

export default function GalleryClient({ initialItems }: GalleryClientProps) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const filteredItems = initialItems.filter((item) => {
    if (selectedCategory === "all") return true;
    return item.category === selectedCategory;
  });

  const openLightbox = (index: number) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  return (
    <div>
      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2 mb-10 pb-4 border-b border-white/5">
        <div className="flex items-center gap-2 mr-2 text-zinc-500 text-xs font-mono">
          <Filter className="w-3.5 h-3.5" />
          <span>Filter:</span>
        </div>
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`text-xs font-semibold px-4 py-2 rounded-full transition-all duration-200 ${
              selectedCategory === cat.id
                ? "bg-sky-400 text-zinc-950 shadow-md shadow-sky-400/20"
                : "bg-zinc-900/80 text-zinc-300 hover:text-white hover:bg-zinc-800 border border-white/5"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Gallery Grid */}
      {filteredItems.length === 0 ? (
        <div className="py-20 text-center text-zinc-400">
          <p className="text-base">No media items in this category yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              className="group relative flex flex-col bg-zinc-900/50 border border-white/10 rounded-2xl overflow-hidden hover:border-sky-500/40 transition-all duration-300 hover:shadow-2xl hover:shadow-sky-500/5"
            >
              {/* Image Container with Zoom Overlay */}
              <div
                onClick={() => openLightbox(index)}
                className="relative aspect-[4/3] w-full bg-zinc-950 overflow-hidden cursor-pointer"
              >
                <Image
                  src={item.imageUrl}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-black/60 backdrop-blur-md border border-white/20 flex items-center justify-center text-white scale-90 group-hover:scale-100 transition-transform">
                    <ZoomIn className="w-5 h-5 text-sky-400" />
                  </div>
                </div>

                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md text-[10px] font-mono uppercase tracking-wider text-sky-400 border border-white/10">
                  {item.category.replace("-", " ")}
                </span>
              </div>

              {/* Caption & Post link */}
              <div className="p-5 flex flex-col justify-between flex-1 gap-3 text-left">
                <div>
                  <h3 className="text-base font-bold text-white group-hover:text-sky-400 transition-colors line-clamp-1">
                    {item.title}
                  </h3>
                  <p className="text-xs text-zinc-300 mt-1 line-clamp-2 leading-relaxed">
                    {item.caption}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/5 flex items-center justify-between">
                  <button
                    onClick={() => openLightbox(index)}
                    className="text-xs font-semibold text-sky-400 hover:text-sky-300 transition-colors"
                  >
                    View Fullscreen
                  </button>

                  {item.sourcePostUrl && (
                    <a
                      href={item.sourcePostUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-pink-400 hover:text-pink-300 transition-colors"
                    >
                      <Instagram className="w-3.5 h-3.5" />
                      <span>Original Post</span>
                      <ExternalLink className="w-3 h-3 opacity-60" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Lightbox Modal */}
      <Lightbox
        items={filteredItems}
        currentIndex={currentIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNavigate={(idx) => setCurrentIndex(idx)}
      />
    </div>
  );
}
