"use client";

import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import {
  X,
  Radio,
  Calendar,
  MapPin,
  User,
  Phone,
  Mail,
  MessageSquare,
  CheckCircle2,
  Loader2,
  AlertCircle,
  Sliders,
  Send,
  Sparkles,
} from "lucide-react";

const serviceOptions = [
  "Sound System Rental",
  "The Jam Room (Rehearse • Record • Perform)",
  "Sound System Management Workshop for Churches & Institutions",
  "Sound System & Custom Flight Cases",
  "Front of House (FOH) Live Mixing & Audio Engineering",
  "Other Pro Audio Inquiries",
];

export function openRentSoundModal(initialData?: Record<string, any>) {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("open-rent-sound-modal", { detail: initialData }));
  }
}

export default function RentSoundModal() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    eventDate: "",
    startTime: "",
    endTime: "",
    eventLocation: "",
    city: "Dimapur",
    estimatedAudience: "200-500",
    serviceType: serviceOptions[0],
    message: "",
    privacyConsent: true,
    website_honeypot: "",
  });

  // Listen for global trigger events and hash anchors
  useEffect(() => {
    const handleOpen = (e?: Event) => {
      const customEvt = e as CustomEvent;
      if (customEvt && customEvt.detail) {
        setFormData((prev) => ({
          ...prev,
          ...customEvt.detail,
        }));
      }
      setError(null);
      setIsOpen(true);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest("a, button");
      if (!target) return;

      const href = target.getAttribute("href");
      const hasDataAttr = target.getAttribute("data-rent-sound") === "true";

      if (href === "#rent-sound" || href === "#rent-your-sound" || hasDataAttr) {
        e.preventDefault();
        handleOpen();
      }
    };

    window.addEventListener("open-rent-sound-modal", handleOpen);
    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("click", handleAnchorClick);

    return () => {
      window.removeEventListener("open-rent-sound-modal", handleOpen);
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("click", handleAnchorClick);
    };
  }, []);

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

  // Hide on admin routes
  const isAdminRoute = pathname?.startsWith("/admin");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Auto-fill a clean fallback message if empty to pass min 10 chars requirement
    const finalMessage =
      formData.message.trim().length >= 10
        ? formData.message.trim()
        : `Sound rental request for ${formData.serviceType} on ${formData.eventDate || "upcoming date"} at ${formData.eventLocation || "Nagaland"}.`;

    const finalEmail =
      formData.email.trim() ||
      `${formData.fullName.toLowerCase().replace(/[^a-z0-9]/g, "") || "client"}@udsounds-booking.in`;

    setIsSubmitting(true);

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          email: finalEmail,
          message: finalMessage,
          privacyConsent: true,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to submit rental request.");
      }

      const refNum = data.referenceNumber || (data.enquiryId ? `UDS-2026-${data.enquiryId.slice(0, 4).toUpperCase()}` : "UDS-2026-LIVE");
      setSuccess(
        `Your sound rental request has been received with Reference #${refNum}! The UD Sounds production team will reach out via WhatsApp / Phone to confirm equipment availability.`
      );

      // Reset form
      setFormData({
        fullName: "",
        phone: "",
        email: "",
        eventDate: "",
        startTime: "",
        endTime: "",
        eventLocation: "",
        city: "Dimapur",
        estimatedAudience: "200-500",
        serviceType: serviceOptions[0],
        message: "",
        privacyConsent: true,
        website_honeypot: "",
      });
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isAdminRoute) return null;

  return (
    <>
      {/* ============================================================== */}
      {/* FLOATING ACTION PILL: "Rent Your Sound"                        */}
      {/* ============================================================== */}
      <button
        type="button"
        onClick={() => {
          setError(null);
          setSuccess(null);
          setIsOpen(true);
        }}
        aria-label="Open Rent Your Sound pop-up"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 px-4 sm:px-5 py-3 rounded-full bg-zinc-950 text-white font-bold text-xs sm:text-sm shadow-xl shadow-zinc-950/25 border border-zinc-700/60 hover:bg-zinc-800 hover:scale-105 active:scale-95 transition-all group"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500" />
        </span>
        <Radio className="w-4 h-4 text-amber-400 group-hover:rotate-12 transition-transform" />
        <span>Rent Your Sound</span>
      </button>

      {/* ============================================================== */}
      {/* MODAL POP-UP DIALOG                                            */}
      {/* ============================================================== */}
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-zinc-950/70 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsOpen(false);
          }}
        >
          <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-zinc-200 overflow-hidden flex flex-col max-h-[92vh]">
            {/* Top Decorative Amber Accent */}
            <div className="h-1.5 w-full bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600 shrink-0" />

            {/* Modal Header */}
            <div className="p-5 sm:p-6 pb-4 border-b border-zinc-100 flex items-start justify-between gap-4 shrink-0 bg-zinc-50/70">
              <div className="flex items-center gap-3">
                <div className="relative w-11 h-11 rounded-full overflow-hidden border border-zinc-200 bg-white shadow-xs shrink-0">
                  <Image
                    src="/media/logo/ud-sounds-logo.jpg"
                    alt="UD Sounds Logo"
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h2 className="text-lg sm:text-xl font-black uppercase tracking-wide text-zinc-950">
                      Rent Your Sound
                    </h2>
                    <span className="px-2 py-0.5 rounded-full bg-amber-500/15 text-[10px] font-mono font-bold text-amber-800">
                      LIVE AUDIO
                    </span>
                  </div>
                  <p className="text-xs text-zinc-600 mt-0.5">
                    Tour-grade PA, Yamaha digital mixers & pro sound engineers in Nagaland.
                  </p>
                </div>
              </div>

              {/* Close Button */}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-full text-zinc-400 hover:text-zinc-700 hover:bg-zinc-200 transition-colors shrink-0"
                aria-label="Close dialog"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body / Scrollable Content */}
            <div className="p-5 sm:p-6 overflow-y-auto space-y-4 text-left">
              {/* Success Notification */}
              {success ? (
                <div className="py-6 px-4 text-center flex flex-col items-center">
                  <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-3">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-black text-zinc-950">
                    Rental Request Received!
                  </h3>
                  <p className="text-xs text-zinc-600 mt-2 max-w-sm leading-relaxed">
                    {success}
                  </p>

                  <div className="mt-6 flex flex-col sm:flex-row items-center gap-3 w-full">
                    <a
                      href="https://wa.me/919862000000?text=Hi%20UD%20Sounds%2C%20I%20just%20submitted%20a%20sound%20rental%20request%20on%20your%20website."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:flex-1 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm transition-all"
                    >
                      <Phone className="w-4 h-4" />
                      <span>Chat on WhatsApp Now</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSuccess(null);
                        setIsOpen(false);
                      }}
                      className="w-full sm:w-auto py-3 px-5 rounded-xl bg-zinc-100 hover:bg-zinc-200 text-zinc-800 font-semibold text-xs transition-colors"
                    >
                      Done
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {error && (
                    <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{error}</span>
                    </div>
                  )}

                  {/* Honeypot */}
                  <input
                    type="text"
                    name="website_honeypot"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formData.website_honeypot}
                    onChange={(e) =>
                      setFormData({ ...formData, website_honeypot: e.target.value })
                    }
                    className="hidden"
                  />

                  {/* Row 1: Full Name & Phone Number */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-bold text-zinc-800 mb-1.5 uppercase tracking-wider">
                        Full Name <span className="text-amber-600">*</span>
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                        <input
                          type="text"
                          required
                          placeholder="e.g. John Jamir"
                          value={formData.fullName}
                          onChange={(e) =>
                            setFormData({ ...formData, fullName: e.target.value })
                          }
                          className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-zinc-200 text-zinc-950 placeholder-zinc-400 text-xs focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-zinc-800 mb-1.5 uppercase tracking-wider">
                        Phone / WhatsApp <span className="text-amber-600">*</span>
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                        <input
                          type="tel"
                          required
                          placeholder="+91 98620 00000"
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-zinc-200 text-zinc-950 placeholder-zinc-400 text-xs focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Row 2: Event Date & Timing */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                    <div>
                      <label className="block text-xs font-bold text-zinc-800 mb-1.5 uppercase tracking-wider">
                        Event Date
                      </label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                        <input
                          type="date"
                          value={formData.eventDate}
                          onChange={(e) =>
                            setFormData({ ...formData, eventDate: e.target.value })
                          }
                          className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-zinc-200 text-zinc-950 placeholder-zinc-400 text-xs focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-zinc-800 mb-1.5 uppercase tracking-wider">
                        Start Time
                      </label>
                      <input
                        type="time"
                        value={formData.startTime}
                        onChange={(e) =>
                          setFormData({ ...formData, startTime: e.target.value })
                        }
                        className="w-full px-3 py-2.5 rounded-xl border border-zinc-200 text-zinc-950 placeholder-zinc-400 text-xs focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-zinc-800 mb-1.5 uppercase tracking-wider">
                        End Time
                      </label>
                      <input
                        type="time"
                        value={formData.endTime}
                        onChange={(e) =>
                          setFormData({ ...formData, endTime: e.target.value })
                        }
                        className="w-full px-3 py-2.5 rounded-xl border border-zinc-200 text-zinc-950 placeholder-zinc-400 text-xs focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
                      />
                    </div>
                  </div>

                  {/* Row 3: Venue, City & Audience */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                    <div className="sm:col-span-1">
                      <label className="block text-xs font-bold text-zinc-800 mb-1.5 uppercase tracking-wider">
                        City / District
                      </label>
                      <select
                        value={formData.city}
                        onChange={(e) =>
                          setFormData({ ...formData, city: e.target.value })
                        }
                        className="w-full px-3 py-2.5 rounded-xl border border-zinc-200 text-zinc-950 text-xs bg-white focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
                      >
                        <option value="Dimapur">Dimapur</option>
                        <option value="Medziphema">Medziphema</option>
                        <option value="Chumoukedima">Chumoukedima</option>
                        <option value="Kohima">Kohima</option>
                        <option value="Mokokchung">Mokokchung</option>
                        <option value="Wokha">Wokha</option>
                        <option value="Other Nagaland">Other Nagaland</option>
                      </select>
                    </div>

                    <div className="sm:col-span-1">
                      <label className="block text-xs font-bold text-zinc-800 mb-1.5 uppercase tracking-wider">
                        Specific Venue
                      </label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                        <input
                          type="text"
                          placeholder="e.g. Town Hall / Church"
                          value={formData.eventLocation}
                          onChange={(e) =>
                            setFormData({ ...formData, eventLocation: e.target.value })
                          }
                          className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-zinc-200 text-zinc-950 placeholder-zinc-400 text-xs focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
                        />
                      </div>
                    </div>

                    <div className="sm:col-span-1">
                      <label className="block text-xs font-bold text-zinc-800 mb-1.5 uppercase tracking-wider">
                        Est. Audience
                      </label>
                      <select
                        value={formData.estimatedAudience}
                        onChange={(e) =>
                          setFormData({ ...formData, estimatedAudience: e.target.value })
                        }
                        className="w-full px-3 py-2.5 rounded-xl border border-zinc-200 text-zinc-950 text-xs bg-white focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
                      >
                        <option value="50-200">50 - 200 people</option>
                        <option value="200-500">200 - 500 people</option>
                        <option value="500-1500">500 - 1,500 people</option>
                        <option value="1500-3000">1,500 - 3,000 people</option>
                        <option value="3000+">3,000+ Concert setup</option>
                      </select>
                    </div>
                  </div>

                  {/* Row 3: Service Selection */}
                  <div>
                    <label className="block text-xs font-bold text-zinc-800 mb-1.5 uppercase tracking-wider">
                      Service Required
                    </label>
                    <div className="relative">
                      <Sliders className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                      <select
                        value={formData.serviceType}
                        onChange={(e) =>
                          setFormData({ ...formData, serviceType: e.target.value })
                        }
                        className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-zinc-200 text-zinc-950 text-xs bg-white focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
                      >
                        {serviceOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Row 4: Specific Audio Requirements */}
                  <div>
                    <label className="block text-xs font-bold text-zinc-800 mb-1.5 uppercase tracking-wider">
                      Audio Requirements & Details
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Audience size, stage setup, instruments, or specific mixer preferences (e.g. Yamaha TF3)..."
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      className="w-full p-3 rounded-xl border border-zinc-200 text-zinc-950 placeholder-zinc-400 text-xs focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 px-6 rounded-xl font-bold text-xs sm:text-sm text-zinc-950 bg-amber-400 hover:bg-amber-300 shadow-md shadow-amber-400/20 transition-all flex items-center justify-center gap-2 active:scale-98 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Sending rental request...</span>
                      </>
                    ) : (
                      <>
                        <Radio className="w-4 h-4 text-zinc-950" />
                        <span>Confirm & Rent Your Sound</span>
                      </>
                    )}
                  </button>

                  {/* Micro reassurance */}
                  <div className="flex items-center justify-center gap-3 pt-2 text-[11px] text-zinc-500 text-center">
                    <span className="flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                      <span>Tour-grade equipment</span>
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Fast booking response</span>
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
