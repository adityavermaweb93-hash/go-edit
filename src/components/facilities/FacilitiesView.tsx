"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { FacilitiesPageData } from "@/lib/facilities";

interface FacilitiesViewProps {
  initialData: FacilitiesPageData;
}

const HEADER_LOGO =
  "https://calvaryindia.com/wp-content/uploads/2024/08/CBBC-modified.png";
const FOOTER_EMBLEM =
  "https://calvaryindia.com/wp-content/uploads/2022/02/CALVARY-BAPTIST-BIBLE-COLLEGE-modified-1024x1024.png";

export function FacilitiesView({ initialData }: FacilitiesViewProps) {
  const [data, setData] = useState<FacilitiesPageData>(initialData);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  // Refresh from API on mount so admin edits are always reflected immediately
  useEffect(() => {
    let active = true;
    fetch("/api/facilities", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (active && json?.data) {
          setData(json.data);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const items = data.items;

  const closeLightbox = useCallback(() => setLightboxIdx(null), []);
  const prevLightbox = useCallback(() => {
    setLightboxIdx((prev) =>
      prev === null || items.length === 0
        ? null
        : (prev - 1 + items.length) % items.length
    );
  }, [items.length]);
  const nextLightbox = useCallback(() => {
    setLightboxIdx((prev) =>
      prev === null || items.length === 0 ? null : (prev + 1) % items.length
    );
  }, [items.length]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") prevLightbox();
      else if (e.key === "ArrowRight") nextLightbox();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIdx, closeLightbox, prevLightbox, nextLightbox]);

  const activeItem = lightboxIdx !== null ? items[lightboxIdx] : null;

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Header + Dark Navy Hero Banner */}
      <div className="bg-[#0C1219] text-[#B98E2B]">
        <header className="max-w-[1290px] mx-auto px-4 sm:px-6 min-h-[80px] sm:h-[100px] py-3 sm:py-0 flex items-center justify-between gap-3">
          <Link
            href="/facilities"
            className="flex items-center gap-2.5 sm:gap-3 group shrink-0"
          >
            <img
              src={HEADER_LOGO}
              alt="Calvary Baptist Bible College & Seminary"
              className="w-12 h-12 sm:w-[74px] sm:h-[74px] object-contain rounded-full transition-transform duration-300 group-hover:scale-105"
            />
            <span className="hidden sm:inline-block text-[13px] sm:text-[14px] font-bold tracking-[1.5px] uppercase leading-tight text-[#B98E2B] max-w-[200px]">
              Calvary Baptist Bible College
            </span>
          </Link>

          <nav className="flex items-center gap-3 sm:gap-7 text-[11px] sm:text-[13px] font-semibold tracking-[1px] sm:tracking-[1.2px] uppercase shrink-0">
            <Link
              href="/facilities"
              className="text-white border-b-2 border-[#B98E2B] pb-1"
            >
              Facilities
            </Link>
            <Link
              href="/"
              className="text-[#B98E2B] hover:text-white transition-colors"
            >
              Go-edit
            </Link>
            <Link
              href="/go-admin"
              className="px-3 py-1.5 sm:px-3.5 sm:py-2 border border-[#B98E2B] text-[#B98E2B] hover:bg-[#B98E2B] hover:text-[#0C1219] transition-colors rounded-sm"
            >
              Admin
            </Link>
          </nav>
        </header>

        <div className="max-w-[750px] mx-auto px-4 pt-[70px] pb-[56px] sm:pt-[90px] sm:pb-[64px] text-center">
          <h1
            className="text-[36px] sm:text-[42px] md:text-[48px] font-bold uppercase underline underline-offset-8 tracking-[4px] leading-none text-[#B98E2B]"
            style={{ fontFamily: "var(--font-palanquin), sans-serif" }}
          >
            {data.heroTitle}
          </h1>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 bg-white">
        <div className="max-w-[1290px] mx-auto px-4 sm:px-6 py-[50px] sm:py-[60px]">
          {/* Intro Row (40% / 60% asymmetric layout on desktop) */}
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[40%_60%] gap-6 items-center mb-[56px] lg:mb-[70px]">
            <div className="flex flex-col justify-center">
              <h2
                className="text-[32px] sm:text-[36px] lg:text-[40px] font-bold leading-[1.35] text-[#0a0500] m-0"
                style={{ fontFamily: "var(--font-stix), serif" }}
              >
                {data.introHeading}
              </h2>
              <div className="w-[50px] h-[3px] bg-[#0A538C] mt-3" />
            </div>

            <div>
              <p className="text-[17px] sm:text-[19px] font-normal leading-[1.65] text-[#B98E2B] m-0">
                {data.introDescription}
              </p>
            </div>
          </section>

          {/* Feature Highlight Cards Row (3 columns desktop/tablet, 1 column mobile) */}
          {data.highlights.length > 0 && (
            <section
              aria-label="Facility Highlights"
              className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-[26px] mb-[64px] lg:mb-[100px]"
            >
              {data.highlights.map((card) => (
                <article
                  key={card.id}
                  className="bg-white shadow-[0_5px_23px_0_rgba(188,207,219,0.35)] px-5 py-4 flex flex-row md:flex-col lg:flex-row items-center md:items-start lg:items-center gap-4 sm:gap-5 transition-transform duration-300 hover:-translate-y-1 overflow-hidden"
                >
                  <div className="bg-[#B98E2B] p-[10px] shrink-0 w-[96px] h-[96px] md:w-[88px] md:h-[88px] lg:w-[144px] lg:h-[144px] flex items-center justify-center">
                    <img
                      src={card.imageUrl}
                      alt={card.title}
                      className="w-full h-full object-contain"
                      loading="lazy"
                    />
                  </div>

                  <div className="min-w-0 flex-1 w-full">
                    <h3 className="text-[17px] lg:text-[20px] font-black uppercase leading-[1.35] text-[#B98E2B]">
                      {card.title}
                    </h3>
                    <div className="w-[30px] h-[3px] bg-[#0A538C] mt-2 mb-2" />
                    {card.description && (
                      <p className="text-[13px] leading-[1.5] text-[#4b5563] line-clamp-3 m-0">
                        {card.description}
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </section>
          )}

          {/* Square Photo Gallery Grid (5 cols desktop, 3 cols tablet, 2 cols mobile, 8px gap) */}
          <section aria-label="Campus Facilities Gallery">
            {items.length === 0 ? (
              <div className="text-center py-16 border border-[#edeff2] rounded-md bg-[#f9fafb]">
                <p className="text-[16px] text-[#072743] font-medium">
                  No facility items added yet.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-[8px]">
                {items.map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setLightboxIdx(index)}
                    className="aspect-square overflow-hidden relative group cursor-pointer bg-[#f9fafb] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A538C]"
                    aria-label={`View ${item.title}`}
                  >
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover scale-[1.005] group-hover:scale-110 transition-transform duration-500 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0C1219]/85 via-[#0C1219]/20 to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300 p-3 flex flex-col justify-end">
                      <span className="text-[13px] font-bold uppercase tracking-[0.8px] text-white leading-snug line-clamp-2">
                        {item.title}
                      </span>
                      {item.description && (
                        <span className="text-[11px] text-[#f3d488] mt-1 line-clamp-2 leading-tight">
                          {item.description}
                        </span>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>

      {/* Deep Navy Footer matching calvaryindia.com */}
      <footer className="bg-[#072743] text-white pt-12 pb-8 px-4 sm:px-6 mt-auto">
        <div className="max-w-[1290px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-center pb-8 border-b border-white/10">
          <div className="space-y-2 text-[14px]">
            <h4 className="text-[#B98E2B] font-bold uppercase tracking-[1.5px] text-[13px] mb-3">
              About Us
            </h4>
            <p className="text-white/80 leading-relaxed max-w-xs">
              Calvary Baptist Bible College &amp; Seminary — Shaped by Scripture.
              Sent to Serve.
            </p>
          </div>

          <div className="border-[3px] border-[#FFCD05] p-5 text-center">
            <p
              className="text-[15px] italic text-white/95 leading-relaxed mb-2"
              style={{ fontFamily: "var(--font-stix), serif" }}
            >
              “He himself bore our sins in his body on the tree, that we might
              die to sin and live to righteousness.”
            </p>
            <span className="text-[12px] font-bold uppercase tracking-[2px] text-[#FFCD05]">
              1 Peter 2:24
            </span>
          </div>

          <div className="md:text-right space-y-2 text-[14px]">
            <h4 className="text-[#B98E2B] font-bold uppercase tracking-[1.5px] text-[13px] mb-3">
              Quick Links
            </h4>
            <div className="flex flex-col md:items-end gap-1.5 text-white/80">
              <Link
                href="/facilities"
                className="hover:text-[#FFCD05] transition-colors"
              >
                Campus Facilities
              </Link>
              <Link
                href="/go-admin"
                className="hover:text-[#FFCD05] transition-colors"
              >
                Manage Facilities (Admin)
              </Link>
              <Link
                href="/"
                className="hover:text-[#FFCD05] transition-colors"
              >
                Go-edit Studio
              </Link>
            </div>
          </div>
        </div>

        <div className="max-w-[1290px] mx-auto pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-white/70">
          <div className="flex items-center gap-3">
            <img
              src={FOOTER_EMBLEM}
              alt="Calvary Baptist Bible College Emblem"
              className="w-[42px] h-[42px] object-contain"
              loading="lazy"
            />
            <span>Calvary Baptist Bible College &amp; Seminary</span>
          </div>
          <span>Facilities Showcase</span>
        </div>
      </footer>

      {/* Lightbox Modal (matches Spectra Lightbox backdrop & controls) */}
      {activeItem && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-[5px] flex items-center justify-center p-4 sm:p-8"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
        >
          <button
            type="button"
            onClick={closeLightbox}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 text-white hover:scale-125 transition-transform duration-500 p-2"
            aria-label="Close lightbox"
          >
            <X className="w-6 h-6" />
          </button>

          {items.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                prevLightbox();
              }}
              className="absolute left-2 sm:left-6 text-white/85 hover:text-white hover:scale-110 transition-all p-2 bg-black/30 rounded-full"
              aria-label="Previous photo"
            >
              <ChevronLeft className="w-7 h-7" />
            </button>
          )}

          <div
            className="max-w-4xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activeItem.fullImageUrl || activeItem.imageUrl}
              alt={activeItem.title}
              className="max-h-[75vh] w-auto max-w-full object-contain rounded-sm shadow-2xl"
            />
            <div className="mt-4 text-center max-w-2xl px-2">
              <h3 className="text-[18px] sm:text-[20px] font-bold uppercase tracking-[1.5px] text-[#B98E2B]">
                {activeItem.title}
              </h3>
              {activeItem.description && (
                <p className="text-[14px] sm:text-[15px] text-white/85 mt-1.5 leading-relaxed">
                  {activeItem.description}
                </p>
              )}
            </div>
          </div>

          {items.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                nextLightbox();
              }}
              className="absolute right-2 sm:right-6 text-white/85 hover:text-white hover:scale-110 transition-all p-2 bg-black/30 rounded-full"
              aria-label="Next photo"
            >
              <ChevronRight className="w-7 h-7" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
