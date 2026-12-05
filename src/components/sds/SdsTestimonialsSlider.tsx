"use client";

import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { SDS_TESTIMONIALS } from "@/lib/sdsData";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function SdsTestimonialsSlider() {
  const swiperRef = useRef<SwiperType | null>(null);
  const [paused, setPaused] = useState(false);

  function toggleAutoplay() {
    const sw = swiperRef.current;
    if (!sw || !sw.autoplay) return;
    if (paused) {
      sw.autoplay.start();
      setPaused(false);
    } else {
      sw.autoplay.stop();
      setPaused(true);
    }
  }

  return (
    <div>
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        onSwiper={(sw) => {
          swiperRef.current = sw;
        }}
        spaceBetween={20}
        slidesPerView={1}
        autoplay={{ delay: 4500, disableOnInteraction: false, pauseOnMouseEnter: true }}
        pagination={{ el: ".sds-test-pagination", clickable: true }}
        navigation={{ prevEl: ".sds-test-prev", nextEl: ".sds-test-next" }}
        breakpoints={{
          640: { slidesPerView: 2, spaceBetween: 20 },
          1024: { slidesPerView: 3, spaceBetween: 24 },
        }}
        className="!pb-2"
      >
        {SDS_TESTIMONIALS.map((rev) => (
          <SwiperSlide key={rev.name} className="!h-auto flex">
            <article className="bg-sds-charcoal border border-sds-border rounded-sm p-6 flex flex-col w-full">
              <div
                className="text-sds-yellow text-base mb-3"
                aria-label={`${rev.rating} out of 5 stars`}
              >
                {"★".repeat(rev.rating)}
              </div>
              <blockquote className="text-sds-light text-sm sm:text-base leading-relaxed mb-5 flex-1">
                “{rev.text}”
              </blockquote>
              <div className="text-sm border-t border-sds-border pt-3">
                <strong className="block text-white">{rev.name}</strong>
                <span className="text-xs text-sds-muted">{rev.source}</span>
              </div>
            </article>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="flex items-center justify-between mt-5 gap-4">
        <div className="sds-test-pagination flex gap-1.5" />
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleAutoplay}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-sds-charcoal border border-sds-border text-xs font-bold uppercase tracking-wider text-sds-light hover:border-sds-yellow"
            aria-pressed={paused}
          >
            {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            <span>{paused ? "Play" : "Pause"}</span>
          </button>
          <button
            type="button"
            className="sds-test-prev w-10 h-10 rounded-sm bg-sds-charcoal border border-sds-border flex items-center justify-center text-white hover:border-sds-yellow hover:text-sds-yellow transition-colors"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            className="sds-test-next w-10 h-10 rounded-sm bg-sds-charcoal border border-sds-border flex items-center justify-center text-white hover:border-sds-yellow hover:text-sds-yellow transition-colors"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
