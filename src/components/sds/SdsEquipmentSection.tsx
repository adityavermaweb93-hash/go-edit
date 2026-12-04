"use client";

import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SDS_EQUIPMENT } from "@/lib/sdsData";
import { openBookNowModal } from "./SdsBookNowModal";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function SdsEquipmentSection() {
  const [filter, setFilter] = useState("All");
  const categories = ["All", ...Array.from(new Set(SDS_EQUIPMENT.map((e) => e.type)))];
  const visible =
    filter === "All"
      ? SDS_EQUIPMENT
      : SDS_EQUIPMENT.filter((item) => item.type === filter);

  return (
    <div>
      <div className="flex flex-wrap gap-2.5 mb-7" role="tablist" aria-label="Equipment Categories">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 rounded-full text-sm font-semibold border transition-colors ${
              filter === cat
                ? "bg-sds-navy text-sds-yellow border-sds-navy"
                : "bg-white text-sds-navy border-sds-border hover:border-sds-navy"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <Swiper
        key={filter}
        modules={[Navigation, Pagination]}
        spaceBetween={20}
        slidesPerView={1}
        pagination={{ el: ".sds-equip-pagination", clickable: true }}
        navigation={{ prevEl: ".sds-equip-prev", nextEl: ".sds-equip-next" }}
        breakpoints={{
          640: { slidesPerView: 2, spaceBetween: 20 },
          1024: { slidesPerView: 3, spaceBetween: 24 },
        }}
        className="!pb-2"
      >
        {visible.map((item) => (
          <SwiperSlide key={item.id} className="!h-auto flex">
            <article className="bg-white border border-sds-border rounded-xl overflow-hidden shadow-sm hover:shadow-lg hover:border-sds-yellow transition-all flex flex-col group w-full">
              <div className="relative aspect-[16/10] bg-sds-grey overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-3 left-3 bg-sds-navy text-sds-yellow text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded">
                  {item.type}
                </span>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-lg font-bold text-sds-navy mb-3">{item.name}</h3>
                <ul className="text-sm text-sds-charcoal space-y-1.5 mb-4">
                  <li className="border-b border-dashed border-sds-border pb-1.5">
                    <strong>Capacity:</strong> {item.capacity}
                  </li>
                  <li className="border-b border-dashed border-sds-border pb-1.5">
                    <strong>Boom / Reach:</strong> {item.boomLength}
                  </li>
                </ul>
                <p className="text-sm text-sds-muted leading-relaxed mb-5 flex-1">
                  {item.specs}
                </p>
                <button
                  type="button"
                  onClick={() => openBookNowModal({ equipment: item.name })}
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-md bg-sds-yellow hover:bg-sds-yellowHover text-sds-navy font-bold text-sm transition-colors self-start"
                >
                  Book Now
                </button>
              </div>
            </article>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="flex items-center justify-between mt-5 gap-4">
        <div className="sds-equip-pagination flex gap-1.5" />
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="sds-equip-prev w-10 h-10 rounded-full bg-white border border-sds-border flex items-center justify-center text-sds-navy hover:bg-sds-navy hover:text-sds-yellow transition-colors"
            aria-label="Previous equipment"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            className="sds-equip-next w-10 h-10 rounded-full bg-white border border-sds-border flex items-center justify-center text-sds-navy hover:bg-sds-navy hover:text-sds-yellow transition-colors"
            aria-label="Next equipment"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
