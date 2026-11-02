"use client";

import React, { useState } from "react";
import Image from "next/image";

export default function HeroMediaFrame() {
  const [activeStageIndex, setActiveStageIndex] = useState(0);

  const stageImages = [
    {
      src: "/media/hero/live-concert-foh-production.jpg",
      alt: "UD Sounds live concert arena audio production and Front of House engineering with pyro",
      label: "FOH Production",
    },
    {
      src: "/media/events/golden-jubilee-concert-stage.jpg",
      alt: "UD Sounds live stage audio production at Nagaland youth concert",
      label: "Concert Stage",
    },
  ];

  const currentImage = stageImages[activeStageIndex];

  return (
    <div className="relative mx-auto max-w-lg lg:max-w-none rounded-[24px] sm:rounded-[32px] border-2 border-sky-400/40 p-2 sm:p-2.5 bg-gradient-to-b from-sky-500/10 via-[#0a0f1d] to-[#060911] shadow-[0_0_40px_rgba(56,189,248,0.15)] backdrop-blur-xl">
      <div className="relative flex flex-col gap-2 rounded-xl sm:rounded-2xl overflow-hidden bg-zinc-950">
        {/* Top Image: User's New Uploaded FOH Production Image (Default) */}
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-lg sm:rounded-t-xl bg-zinc-900 group">
          <Image
            src={currentImage.src}
            alt={currentImage.alt}
            fill
            className="object-cover object-center transition-all duration-500"
            priority
            sizes="(max-width: 1024px) 100vw, 550px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 pointer-events-none" />

          {/* Quick toggle pill on top-left of the image */}
          <div className="absolute top-2.5 left-2.5 z-20 flex items-center gap-1 bg-black/70 backdrop-blur-md border border-white/15 rounded-full p-0.5">
            {stageImages.map((img, idx) => (
              <button
                key={img.label}
                type="button"
                onClick={() => setActiveStageIndex(idx)}
                className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono transition-all ${
                  activeStageIndex === idx
                    ? "bg-sky-400 text-zinc-950 font-bold shadow-sm"
                    : "text-zinc-300 hover:text-white"
                }`}
              >
                {img.label}
              </button>
            ))}
          </div>
        </div>

        {/* Floating Callout Card overlapping the stage */}
        <div className="absolute right-2 sm:right-4 top-[35%] sm:top-[38%] z-20 bg-[#090d18]/95 border border-white/15 rounded-lg sm:rounded-xl p-2.5 sm:p-3.5 backdrop-blur-md shadow-2xl border-l-4 border-l-amber-400 text-left max-w-[210px] sm:max-w-[280px]">
          <h4 className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-white">
            Ready for your next event?
          </h4>
          <p className="text-[9px] sm:text-[11px] text-zinc-300 mt-0.5 leading-snug">
            Professional audio, from setup to showtime.
          </p>
        </div>

        {/* Bottom Image: Live Digital Mixing Console */}
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-b-lg sm:rounded-b-xl bg-zinc-900">
          <Image
            src="/media/gallery/yamaha-tf3-live-mixing.jpg"
            alt="Yamaha TF3 live audio digital mixing console with lit meters and faders"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 550px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
        </div>
      </div>
    </div>
  );
}
