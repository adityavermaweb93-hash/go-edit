"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { EquipmentItem, EquipmentCategoryItem } from "@/lib/contentStore";
import { Search, SlidersHorizontal, CheckCircle2, ArrowRight, Sparkles, Radio } from "lucide-react";

interface EquipmentClientProps {
  initialCategories: EquipmentCategoryItem[];
  initialEquipment: EquipmentItem[];
}

export default function EquipmentClient({
  initialCategories,
  initialEquipment,
}: EquipmentClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filtered = initialEquipment.filter((item) => {
    const matchesCategory =
      selectedCategory === "ALL" ||
      item.categoryId === selectedCategory ||
      item.category?.slug === selectedCategory;

    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-10">
      {/* Search & Category Filter Toolbar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 p-4 rounded-2xl bg-zinc-50 border border-zinc-200">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search equipment by name, brand (Yamaha, Shure...), or model..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-zinc-300 text-xs sm:text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
          />
        </div>

        {/* Category Count Pill */}
        <div className="flex items-center gap-2 text-xs text-zinc-500 font-mono shrink-0 px-2">
          <SlidersHorizontal className="w-3.5 h-3.5 text-amber-600" />
          <span>Showing {filtered.length} of {initialEquipment.length} pro gear units</span>
        </div>
      </div>

      {/* Category Pills (Horizontal Scrollable) */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin">
        <button
          onClick={() => setSelectedCategory("ALL")}
          className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
            selectedCategory === "ALL"
              ? "bg-zinc-950 text-white shadow-xs"
              : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 hover:text-zinc-950"
          }`}
        >
          All Equipment
        </button>

        {initialCategories.map((cat) => {
          const isSelected = selectedCategory === cat.id || selectedCategory === cat.slug;
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.slug)}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                isSelected
                  ? "bg-amber-600 text-white shadow-xs"
                  : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 hover:text-zinc-950"
              }`}
            >
              <span>{cat.name}</span>
              {typeof cat.equipmentCount === "number" && cat.equipmentCount > 0 && (
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                    isSelected ? "bg-white/20 text-white" : "bg-zinc-200 text-zinc-600"
                  }`}
                >
                  {cat.equipmentCount}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Equipment Cards Grid */}
      {filtered.length === 0 ? (
        <div className="py-20 text-center rounded-3xl border border-dashed border-zinc-200 bg-zinc-50">
          <Radio className="w-8 h-8 text-zinc-400 mx-auto mb-3" />
          <h3 className="text-sm font-bold text-zinc-900">No equipment matching your filter</h3>
          <p className="text-xs text-zinc-500 mt-1">Try selecting another category or clearing your search term.</p>
          <button
            onClick={() => {
              setSelectedCategory("ALL");
              setSearchQuery("");
            }}
            className="mt-4 px-4 py-2 rounded-full text-xs font-semibold text-amber-700 bg-amber-50 hover:bg-amber-100 transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filtered.map((item) => {
            let specsList: string[] = [];
            try {
              specsList = JSON.parse(item.specifications);
            } catch (e) {
              specsList = [];
            }

            return (
              <div
                key={item.id}
                className="group rounded-3xl bg-white border border-zinc-200 hover:border-zinc-300 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Photo Frame */}
                  <div className="relative aspect-[16/10] w-full bg-zinc-950 overflow-hidden">
                    <Image
                      src={item.mainImage || "/media/gallery/yamaha-tf3-live-mixing.jpg"}
                      alt={item.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute top-3 left-3 flex items-center gap-1.5">
                      <span className="px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md text-[10px] font-mono font-semibold text-white border border-white/10 uppercase tracking-wider">
                        {item.brand}
                      </span>
                      {item.isFeatured && (
                        <span className="px-2 py-0.5 rounded-full bg-amber-500/90 text-white text-[10px] font-bold flex items-center gap-1">
                          <Sparkles className="w-2.5 h-2.5" />
                          Featured
                        </span>
                      )}
                    </div>

                    <div className="absolute bottom-3 right-3">
                      <span className="px-2.5 py-1 rounded-full bg-emerald-950/80 text-emerald-400 border border-emerald-500/30 text-[10px] font-mono font-bold flex items-center gap-1 backdrop-blur-xs">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        {item.availableQuantity > 0 ? "Available" : "On Tour"}
                      </span>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 text-left">
                    <span className="text-[11px] font-mono text-zinc-500 uppercase tracking-wider block mb-1">
                      {item.category?.name || "Pro Audio"}
                    </span>
                    <h3 className="text-base font-bold text-zinc-950 group-hover:text-amber-600 transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-xs text-zinc-600 mt-2 leading-relaxed line-clamp-2">
                      {item.description}
                    </p>

                    {/* Bullet Specs Preview */}
                    {specsList.length > 0 && (
                      <div className="mt-4 pt-3 border-t border-zinc-100 space-y-1.5">
                        {specsList.slice(0, 2).map((spec, sIdx) => (
                          <div key={sIdx} className="flex items-start gap-1.5 text-[11px] text-zinc-700">
                            <CheckCircle2 className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                            <span className="line-clamp-1">{spec}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Footer Action */}
                <div className="p-6 pt-0">
                  <div className="flex items-center justify-between gap-3 pt-4 border-t border-zinc-100">
                    <Link
                      href={`/equipment/${item.slug}`}
                      className="text-xs font-semibold text-zinc-900 hover:text-amber-600 flex items-center gap-1 transition-colors"
                    >
                      <span>Full Specifications</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>

                    <a
                      href={`#rent-sound`}
                      data-rent-sound="true"
                      className="px-3.5 py-1.5 rounded-full text-xs font-bold text-zinc-950 bg-zinc-100 hover:bg-zinc-200 transition-colors cursor-pointer"
                    >
                      Request Quote
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
