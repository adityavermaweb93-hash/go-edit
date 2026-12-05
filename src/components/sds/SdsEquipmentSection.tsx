"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SDS_EQUIPMENT } from "@/lib/sdsData";
import { openBookNowModal } from "./SdsBookNowModal";

export default function SdsEquipmentSection() {
  const [filter, setFilter] = useState("All");
  const categories = ["All", ...Array.from(new Set(SDS_EQUIPMENT.map((e) => e.type)))];
  const visible =
    filter === "All"
      ? SDS_EQUIPMENT
      : SDS_EQUIPMENT.filter((item) => item.type === filter);

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-8" role="tablist" aria-label="Equipment Categories">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 rounded-sm text-xs font-bold uppercase tracking-wider border transition-colors ${
              filter === cat
                ? "bg-sds-yellow text-sds-black border-sds-yellow"
                : "bg-sds-charcoal text-sds-light border-sds-border hover:border-sds-yellow/60"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {visible.map((item) => (
          <article
            key={item.id}
            className="sds-reveal relative min-h-[260px] sm:min-h-[340px] bg-sds-charcoal border border-sds-border hover:border-sds-yellow border-l-4 border-l-sds-yellow rounded-sm overflow-hidden group flex flex-col justify-end transition-colors"
          >
            <img
              src={item.image}
              alt={item.name}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(7,9,12,0.18) 0%, rgba(7,9,12,0.68) 45%, rgba(7,9,12,0.95) 100%)",
              }}
            />

            <div className="relative z-10 p-6 sm:p-7">
              <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-sds-yellow mb-2">
                {item.type}
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-2">
                {item.name}
              </h3>
              <p className="hidden sm:block text-sm text-sds-light/80 mb-4 max-w-lg leading-relaxed">
                {item.specs}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/equipment"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-sm bg-sds-yellow hover:bg-sds-yellowHover text-sds-black font-extrabold text-xs uppercase tracking-wider transition-colors"
                >
                  <span>View Equipment</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => openBookNowModal({ equipment: item.name })}
                  className="px-4 py-2.5 rounded-sm border border-white/40 text-white hover:border-sds-yellow hover:text-sds-yellow font-bold text-xs uppercase tracking-wider transition-colors"
                >
                  Request Quote
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
