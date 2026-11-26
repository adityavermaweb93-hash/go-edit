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
  ArrowRight,
  Music,
  Disc3,
  Sliders,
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
    // 1. Check if user already dismissed permanently or in this session
    const isDismissedSession =
      typeof window !== "undefined"
        ? sessionStorage.getItem("uds_jam_room_dismissed")
        : null;
    const isDismissedPermanent =
      typeof window !== "undefined"
        ? localStorage.getItem("uds_jam_room_dismissed_permanent")
        : null;

    if (!isDismissedSession && !isDismissedPermanent) {
      // Gentle 1.2s delay for page to settle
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
    // Open the booking modal with Jam Room service pre-selected
    openRentSoundModal({
      serviceType: "The Jam Room (Rehearse • Record • Perform)",
      venue: "The Courtyard, Kuda Village",
      city: "Dimapur",
      message:
        "Hi UD Sounds, I would like to book a rehearsal / recording slot at The Jam Room (Kuda Village). Please confirm available timings.",
    });
  };

  const whatsappMessage = encodeURIComponent(
    "Hi UD Sounds! I am interested in booking a session at THE JAM ROOM (The Courtyard, Kuda Village, Dimapur). Please let me know available slots, rates, and equipment setup."
  );
  const whatsappUrl = `https://wa.me/919436012345?text=${whatsappMessage}`;

  const isAdminRoute = pathname?.startsWith("/admin");
  if (isAdminRoute) return null;

  return (
    <>
      {/* ============================================================== */}
      {/* FLOATING ACTION PILL: "The Jam Room (New)"                      */}
      {/* ============================================================== */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Open The Jam Room announcement pop-up"
        className="fixed bottom-5 left-5 z-40 inline-flex items-center gap-2.5 px-4 sm:px-5 py-3 rounded-full bg-gradient-to-r from-zinc-950 via-zinc-900 to-zinc-950 text-white font-bold text-xs sm:text-sm shadow-xl shadow-zinc-950/30 border border-amber-500/40 hover:border-amber-400 hover:scale-105 active:scale-95 transition-all group"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500" />
        </span>
        <Disc3 className="w-4 h-4 text-amber-400 group-hover:rotate-180 transition-transform duration-500" />
        <span className="flex items-center gap-1.5">
          <span>The Jam Room</span>
          <span className="px-1.5 py-0.5 rounded text-[10px] font-black uppercase tracking-wider bg-amber-500 text-zinc-950">
            NEW
          </span>
        </span>
      </button>

      {/* ============================================================== */}
      {/* JAM ROOM MODAL POP-UP DIALOG                                    */}
      {/* ============================================================== */}
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="jam-room-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-y-auto bg-black/85 backdrop-blur-md transition-opacity duration-200"
        >
          {/* Backdrop Click Dismiss */}
          <div
            className="fixed inset-0 bg-transparent"
            onClick={handleClose}
            aria-hidden="true"
          />

          {/* Modal Container */}
          <div className="relative w-full max-w-4xl bg-zinc-950 text-white rounded-2xl sm:rounded-3xl border border-zinc-800 shadow-2xl overflow-hidden z-10 my-auto max-h-[92vh] flex flex-col transition-all duration-200">
            {/* Top Bar with Industrial Screws & Close Button */}
            <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 bg-zinc-900/90 border-b border-zinc-800 shrink-0">
              <div className="flex items-center gap-2">
                <span className="rack-screw" />
                <span className="rack-screw" />
                <div className="flex items-center gap-2 ml-1">
                  <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                  <span className="text-[11px] font-mono tracking-widest uppercase text-amber-400 font-bold">
                    UD Sounds • Official Launch
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleClose}
                  className="p-1.5 rounded-full text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
                  aria-label="Close dialog"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Scrollable Body */}
            <div className="overflow-y-auto p-4 sm:p-6 md:p-8 space-y-6">
              {/* Header Headline */}
              <div className="text-left space-y-2 border-b border-zinc-800 pb-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Newly Launched Studio in Dimapur</span>
                </div>

                <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-2">
                  <h2
                    id="jam-room-title"
                    className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-white uppercase"
                  >
                    THE <span className="text-red-500">JAM ROOM</span>{" "}
                    <span className="text-zinc-400 text-lg sm:text-xl md:text-2xl font-light">
                      BY UD SOUNDS
                    </span>
                  </h2>
                  <span className="text-xs sm:text-sm font-semibold text-amber-400 italic">
                    Rehearse • Record • Perform
                  </span>
                </div>

                <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed">
                  Feel the Sound... Live the Experience. State-of-the-art acoustic rehearsal & recording facility engineered for live bands, worship teams, gospel choirs, and musical artists.
                </p>
              </div>

              {/* Main Content Grid: Poster on Left, Details on Right */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Poster Graphic Frame */}
                <div className="lg:col-span-6 relative group rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-900 shadow-xl">
                  <div className="relative aspect-[4/5] sm:aspect-square lg:aspect-[4/5] w-full">
                    <Image
                      src="/media/jam-room/the-jam-room-poster.jpg"
                      alt="The Jam Room by UD Sounds Official Launch Poster - Rehearse, Record, Perform at Kuda Village Dimapur"
                      fill
                      className="object-contain sm:object-cover group-hover:scale-[1.02] transition-transform duration-500"
                      priority
                      sizes="(max-width: 1024px) 100vw, 450px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent opacity-60 pointer-events-none" />
                  </div>

                  <div className="p-3 bg-zinc-900/90 border-t border-zinc-800 text-center flex items-center justify-between text-[11px] text-zinc-400">
                    <span className="flex items-center gap-1.5 font-mono">
                      <Volume2 className="w-3.5 h-3.5 text-amber-400" />
                      Studio Acoustic Treatment
                    </span>
                    <span className="text-amber-400 font-semibold">
                      Pearl Drums & Yamaha Mixer
                    </span>
                  </div>
                </div>

                {/* Details & Features List */}
                <div className="lg:col-span-6 space-y-5 text-left">
                  {/* Highlights Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="p-3.5 rounded-xl bg-zinc-900/80 border border-zinc-800/80 hover:border-amber-500/40 transition-colors">
                      <div className="flex items-center gap-2.5 text-amber-400 mb-1.5">
                        <Radio className="w-4 h-4 shrink-0" />
                        <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                          Premium Sound Equipment
                        </h4>
                      </div>
                      <p className="text-[11px] text-zinc-400 leading-snug">
                        Tour-grade calibrated PA speakers, subwoofers & multi-channel Yamaha digital mixing desk.
                      </p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-zinc-900/80 border border-zinc-800/80 hover:border-amber-500/40 transition-colors">
                      <div className="flex items-center gap-2.5 text-amber-400 mb-1.5">
                        <Mic className="w-4 h-4 shrink-0" />
                        <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                          Professional Mic Setup
                        </h4>
                      </div>
                      <p className="text-[11px] text-zinc-400 leading-snug">
                        High-headroom dynamic & studio condenser microphones for lead vocals, backings & acoustic instruments.
                      </p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-zinc-900/80 border border-zinc-800/80 hover:border-amber-500/40 transition-colors">
                      <div className="flex items-center gap-2.5 text-amber-400 mb-1.5">
                        <Headphones className="w-4 h-4 shrink-0" />
                        <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                          Sound Room (Private)
                        </h4>
                      </div>
                      <p className="text-[11px] text-zinc-400 leading-snug">
                        100% acoustically treated isolation space for loud, comfortable, echo-free tracking & rehearsals.
                      </p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-zinc-900/80 border border-zinc-800/80 hover:border-amber-500/40 transition-colors">
                      <div className="flex items-center gap-2.5 text-amber-400 mb-1.5">
                        <Users className="w-4 h-4 shrink-0" />
                        <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                          Bands, Choirs & Groups
                        </h4>
                      </div>
                      <p className="text-[11px] text-zinc-400 leading-snug">
                        Full Pearl acoustic drum kit, keyboard feeds, guitar/bass backline & stage wedge monitoring.
                      </p>
                    </div>
                  </div>

                  {/* Location Banner (as shown on the poster) */}
                  <div className="p-4 rounded-xl bg-gradient-to-r from-red-950/60 via-zinc-900 to-zinc-900 border border-red-500/30 flex items-start gap-3">
                    <div className="p-2.5 rounded-lg bg-red-600 text-white shrink-0 shadow-md">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono font-bold uppercase text-red-400 tracking-wider">
                        Studio Location
                      </span>
                      <h4 className="text-sm sm:text-base font-bold text-white leading-snug">
                        The Courtyard, Kuda Village
                      </h4>
                      <p className="text-xs text-zinc-300 mt-0.5">
                        (Near Greenwood School), Dimapur, Nagaland
                      </p>
                    </div>
                  </div>

                  {/* Call to Actions */}
                  <div className="space-y-3 pt-1">
                    <div className="flex flex-col sm:flex-row gap-3">
                      {/* WhatsApp Instant Booking Button */}
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-bold text-sm bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-950/40 transition-all active:scale-95 text-center cursor-pointer"
                      >
                        <MessageCircle className="w-4 h-4 fill-white text-emerald-600" />
                        <span>Book via WhatsApp</span>
                      </a>

                      {/* Online Slot Request Button */}
                      <button
                        type="button"
                        onClick={handleBookOnline}
                        className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-bold text-sm bg-amber-500 hover:bg-amber-400 text-zinc-950 shadow-lg shadow-amber-950/30 transition-all active:scale-95 text-center cursor-pointer"
                      >
                        <Calendar className="w-4 h-4" />
                        <span>Book Slot Online</span>
                      </button>
                    </div>

                    {/* Direct Contact Phone */}
                    <div className="flex items-center justify-between text-xs text-zinc-400 px-1 pt-1">
                      <span className="flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5 text-amber-400" />
                        <span>Call for slots:</span>
                        <a
                          href="tel:+919436012345"
                          className="text-white hover:text-amber-400 font-semibold underline underline-offset-2"
                        >
                          +91 94360 12345
                        </a>
                      </span>
                      <span className="text-zinc-500">Hourly & Package slots</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Footer Actions with "Don't show again" */}
            <div className="px-4 sm:px-6 py-3 bg-zinc-900 border-t border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-400 shrink-0">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={dontShowAgain}
                  onChange={(e) => setDontShowAgain(e.target.checked)}
                  className="rounded border-zinc-700 bg-zinc-800 text-amber-500 focus:ring-0 focus:ring-offset-0 w-3.5 h-3.5"
                />
                <span>Don&apos;t show this pop-up automatically again</span>
              </label>

              <button
                type="button"
                onClick={handleClose}
                className="px-4 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-medium transition-colors"
              >
                Close & Explore Site
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
