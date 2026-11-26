"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  X,
  MapPin,
  Radio,
  Mic,
  Headphones,
  Users,
  Calendar,
  Phone,
  MessageCircle,
  Sparkles,
  Disc3,
  ArrowRight,
  Volume2,
} from "lucide-react";
import { openRentSoundModal } from "./RentSoundModal";

export function openJamRoomModal() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("open-jam-room-modal"));
  }
}

export default function JamRoomModal() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [dontShowAgain, setDontShowAgain] = useState(false);

  // Auto-open on initial visit & listen for trigger events
  useEffect(() => {
    const isDismissedSession =
      typeof window !== "undefined"
        ? sessionStorage.getItem("uds_jam_room_dismissed")
        : null;
    const isDismissedPermanent =
      typeof window !== "undefined"
        ? localStorage.getItem("uds_jam_room_dismissed_permanent")
        : null;

    if (!isDismissedSession && !isDismissedPermanent) {
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 1200);
      return () => clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    const handleOpen = () => {
      setIsOpen(true);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleClose();
      }
    };

    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest("a, button");
      if (!target) return;

      const href = target.getAttribute("href");
      const hasDataAttr = target.getAttribute("data-jam-room") === "true";

      if (href === "#jam-room" || href === "#the-jam-room" || hasDataAttr) {
        e.preventDefault();
        handleOpen();
      }
    };

    window.addEventListener("open-jam-room-modal", handleOpen);
    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("click", handleAnchorClick);

    return () => {
      window.removeEventListener("open-jam-room-modal", handleOpen);
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("click", handleAnchorClick);
    };
  }, [dontShowAgain]);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const handleClose = () => {
    setIsOpen(false);
    if (typeof window !== "undefined") {
      sessionStorage.setItem("uds_jam_room_dismissed", "true");
      if (dontShowAgain) {
        localStorage.setItem("uds_jam_room_dismissed_permanent", "true");
      }
    }
  };

  const handleBookOnline = () => {
    handleClose();
    openRentSoundModal({
      serviceType: "The Jam Room (Rehearse • Record • Perform)",
      venue: "The Courtyard, Kuda Village",
      city: "Dimapur",
      message:
        "Hi UD Sounds, I would like to book a rehearsal / recording session at The Jam Room (Kuda Village).",
    });
  };

  const whatsappMessage = encodeURIComponent(
    "Hi UD Sounds! I am interested in booking a session at THE JAM ROOM (The Courtyard, Kuda Village, Dimapur). Please let me know available slots and rates."
  );
  const whatsappUrl = `https://wa.me/919436012345?text=${whatsappMessage}`;

  const isAdminRoute = pathname?.startsWith("/admin");
  if (isAdminRoute) return null;

  return (
    <>
      {/* ============================================================== */}
      {/* FLOATING ACTION PILL: COMPACT "Jam Room"                        */}
      {/* ============================================================== */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Open The Jam Room announcement pop-up"
        className="fixed bottom-4 left-4 z-40 inline-flex items-center gap-2 px-3 py-2 rounded-full bg-zinc-950 text-white font-bold text-xs shadow-lg shadow-zinc-950/30 border border-amber-500/40 hover:border-amber-400 hover:scale-105 active:scale-95 transition-all group"
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500" />
        </span>
        <Disc3 className="w-3.5 h-3.5 text-amber-400 group-hover:rotate-180 transition-transform duration-500" />
        <span className="flex items-center gap-1">
          <span>Jam Room</span>
          <span className="px-1 py-0.2 rounded text-[9px] font-black uppercase tracking-wider bg-amber-500 text-zinc-950">
            NEW
          </span>
        </span>
      </button>

      {/* ============================================================== */}
      {/* JAM ROOM MODAL POP-UP DIALOG (COMPACT)                          */}
      {/* ============================================================== */}
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="jam-room-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 overflow-y-auto bg-black/80 backdrop-blur-sm transition-opacity duration-200"
        >
          {/* Backdrop Click Dismiss */}
          <div
            className="fixed inset-0 bg-transparent"
            onClick={handleClose}
            aria-hidden="true"
          />

          {/* Modal Container: Compact width max-w-lg */}
          <div className="relative w-full max-w-lg bg-zinc-950 text-white rounded-2xl border border-zinc-800 shadow-2xl overflow-hidden z-10 my-auto max-h-[90vh] flex flex-col transition-all duration-200">
            {/* Top Bar with Industrial Screws & Close Button */}
            <div className="flex items-center justify-between px-3.5 py-2.5 bg-zinc-900/90 border-b border-zinc-800 shrink-0">
              <div className="flex items-center gap-1.5">
                <span className="rack-screw" />
                <span className="rack-screw" />
                <div className="flex items-center gap-1.5 ml-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                  <span className="text-[10px] font-mono tracking-widest uppercase text-amber-400 font-bold">
                    UD Sounds • Official Launch
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleClose}
                className="p-1 rounded-full text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
                aria-label="Close dialog"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Scrollable Body */}
            <div className="overflow-y-auto p-4 sm:p-5 space-y-3.5 text-left">
              {/* Header Headline */}
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-[10px] font-semibold">
                  <Sparkles className="w-3 h-3" />
                  <span>Newly Launched Studio in Dimapur</span>
                </div>

                <div className="flex items-baseline justify-between gap-2">
                  <h2
                    id="jam-room-title"
                    className="text-lg sm:text-xl font-black tracking-tight text-white uppercase"
                  >
                    THE <span className="text-red-500">JAM ROOM</span>{" "}
                    <span className="text-zinc-400 font-light text-sm sm:text-base">
                      BY UD SOUNDS
                    </span>
                  </h2>
                  <span className="text-[11px] font-semibold text-amber-400 italic shrink-0">
                    Rehearse • Record • Perform
                  </span>
                </div>
              </div>

              {/* Poster Image: Compact Showcase Frame */}
              <div className="relative group rounded-xl overflow-hidden border border-zinc-800 bg-zinc-900 shadow-md">
                <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full max-h-56">
                  <Image
                    src="/media/jam-room/the-jam-room-poster.jpg"
                    alt="The Jam Room by UD Sounds Launch Poster - Rehearse, Record, Perform at Kuda Village Dimapur"
                    fill
                    className="object-cover group-hover:scale-[1.02] transition-transform duration-500"
                    priority
                    sizes="(max-width: 640px) 100vw, 512px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent opacity-60 pointer-events-none" />
                </div>

                <div className="px-3 py-1.5 bg-zinc-900/90 border-t border-zinc-800 flex items-center justify-between text-[10px] text-zinc-400">
                  <span className="flex items-center gap-1 font-mono">
                    <Volume2 className="w-3 h-3 text-amber-400" />
                    Acoustic Isolation Space
                  </span>
                  <span className="text-amber-400 font-semibold">
                    Pearl Drums & Yamaha Mixer
                  </span>
                </div>
              </div>

              {/* Compact 4 Features Grid */}
              <div className="grid grid-cols-2 gap-2 text-left">
                <div className="p-2 rounded-lg bg-zinc-900/70 border border-zinc-800/80 flex items-start gap-2">
                  <Radio className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-[11px] font-bold text-white leading-tight">
                      Premium Audio
                    </h4>
                    <p className="text-[10px] text-zinc-400 leading-tight mt-0.5">
                      Calibrated PA & Yamaha digital mixer
                    </p>
                  </div>
                </div>

                <div className="p-2 rounded-lg bg-zinc-900/70 border border-zinc-800/80 flex items-start gap-2">
                  <Mic className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-[11px] font-bold text-white leading-tight">
                      Pro Mic Setup
                    </h4>
                    <p className="text-[10px] text-zinc-400 leading-tight mt-0.5">
                      Dynamic & condenser vocal mics
                    </p>
                  </div>
                </div>

                <div className="p-2 rounded-lg bg-zinc-900/70 border border-zinc-800/80 flex items-start gap-2">
                  <Headphones className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-[11px] font-bold text-white leading-tight">
                      Sound Room
                    </h4>
                    <p className="text-[10px] text-zinc-400 leading-tight mt-0.5">
                      Private, acoustically treated
                    </p>
                  </div>
                </div>

                <div className="p-2 rounded-lg bg-zinc-900/70 border border-zinc-800/80 flex items-start gap-2">
                  <Users className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-[11px] font-bold text-white leading-tight">
                      Bands & Choirs
                    </h4>
                    <p className="text-[10px] text-zinc-400 leading-tight mt-0.5">
                      Pearl drums, amps & monitors
                    </p>
                  </div>
                </div>
              </div>

              {/* Location Callout (Compact) */}
              <div className="px-3 py-2 rounded-lg bg-red-950/40 border border-red-500/30 flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-red-500 shrink-0" />
                <div className="min-w-0 flex-1 text-left">
                  <span className="text-[11px] font-bold text-white block truncate">
                    The Courtyard, Kuda Village
                  </span>
                  <span className="text-[10px] text-zinc-400 block truncate">
                    (Near Greenwood School), Dimapur, Nagaland
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2 pt-1">
                <div className="flex gap-2">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl font-bold text-xs bg-emerald-600 hover:bg-emerald-500 text-white shadow-md transition-all active:scale-95 text-center cursor-pointer"
                  >
                    <MessageCircle className="w-3.5 h-3.5 fill-white text-emerald-600" />
                    <span>Book via WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleBookOnline}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl font-bold text-xs bg-amber-500 hover:bg-amber-400 text-zinc-950 shadow-md transition-all active:scale-95 text-center cursor-pointer"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Book Slot Online</span>
                  </button>
                </div>

                <div className="flex items-center justify-between text-[11px] text-zinc-400 px-1">
                  <span className="flex items-center gap-1">
                    <Phone className="w-3 h-3 text-amber-400" />
                    <a
                      href="tel:+919436012345"
                      className="text-zinc-200 hover:text-amber-400 font-semibold"
                    >
                      +91 94360 12345
                    </a>
                  </span>
                  <span className="text-zinc-500 text-[10px]">Hourly & Block slots</span>
                </div>
              </div>
            </div>

            {/* Bottom Footer with Compact Checkbox */}
            <div className="px-3.5 py-2 bg-zinc-900 border-t border-zinc-800 flex items-center justify-between text-[10px] text-zinc-400 shrink-0">
              <label className="flex items-center gap-1.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={dontShowAgain}
                  onChange={(e) => setDontShowAgain(e.target.checked)}
                  className="rounded border-zinc-700 bg-zinc-800 text-amber-500 focus:ring-0 focus:ring-offset-0 w-3 h-3"
                />
                <span>Don&apos;t show again today</span>
              </label>

              <button
                type="button"
                onClick={handleClose}
                className="px-2.5 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-[10px] font-medium transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
