import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { getSiteSettings, getEquipmentList } from "@/lib/contentStore";
import EnquiryForm from "@/components/EnquiryForm";
import {
  Calendar,
  ChevronRight,
  ShieldCheck,
  Phone,
  Mail,
  MapPin,
  Clock,
  CheckCircle2,
  Sliders,
} from "lucide-react";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: "Request a Sound Rental Quote | UD Sounds Nagaland",
  description:
    "Get a fast, transparent sound system rental quote for your event, concert, or church conference in Nagaland. Direct WhatsApp and email scheduling.",
  alternates: {
    canonical: "/quote",
  },
};

export default async function QuotePage() {
  const settings = await getSiteSettings();

  return (
    <div className="pt-28 pb-20 bg-white text-zinc-900 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex items-center gap-2 text-xs text-zinc-500">
            <li>
              <Link href="/" className="hover:text-zinc-900 transition-colors">
                Home
              </Link>
            </li>
            <ChevronRight className="w-3.5 h-3.5 text-zinc-400" />
            <li className="font-semibold text-zinc-900" aria-current="page">
              Request a Quote
            </li>
          </ol>
        </nav>

        {/* Header */}
        <div className="mb-12 text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-xs font-semibold text-amber-700 mb-3 shadow-xs">
            <Calendar className="w-3.5 h-3.5 text-amber-600" />
            <span>Fast Turnaround & Transparent Estimates</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-zinc-950 tracking-tight">
            Request an Event Audio Quotation
          </h1>
          <p className="text-zinc-600 text-sm sm:text-base mt-3 max-w-2xl leading-relaxed">
            Provide your event date, venue, and sound requirements below. We will calculate the appropriate speaker array, monitor wedges, and console configurations and issue a detailed itemized estimate.
          </p>
        </div>

        {/* Main Grid: Form + Direct Contact Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start text-left">
          {/* Left: Interactive Quotation Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-10 rounded-3xl bg-zinc-50 border border-zinc-200 shadow-sm">
              <EnquiryForm />
            </div>
          </div>

          {/* Right: Direct Connect & Checklist */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Quick Contact Card */}
            <div className="p-6 sm:p-8 rounded-3xl bg-zinc-900 text-white border border-zinc-800 shadow-lg">
              <h3 className="text-base font-bold uppercase tracking-wider text-white mb-2">
                Need Immediate Availability?
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed mb-6">
                For events taking place within the next 48 to 72 hours, message our team directly on WhatsApp with your venue location.
              </p>

              <div className="space-y-4 text-xs font-mono">
                {settings.whatsappNumber && (
                  <a
                    href={`https://wa.me/${settings.whatsappNumber.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
                      "Hi UD Sounds! I am looking for urgent sound system rental availability."
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-bold text-white bg-emerald-600 hover:bg-emerald-500 shadow-md transition-all"
                  >
                    <span>Chat on WhatsApp ({settings.whatsappNumber})</span>
                  </a>
                )}

                <div className="flex items-center gap-3 pt-2 text-zinc-300">
                  <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                  <a href={`tel:${settings.phone.replace(/\s+/g, "")}`} className="hover:text-white">
                    {settings.phone}
                  </a>
                </div>

                <div className="flex items-center gap-3 text-zinc-300">
                  <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                  <a href={`mailto:${settings.email}`} className="hover:text-white truncate">
                    {settings.email}
                  </a>
                </div>

                <div className="flex items-center gap-3 text-zinc-300">
                  <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>
                    {settings.address}, {settings.city}, {settings.state}
                  </span>
                </div>
              </div>
            </div>

            {/* What Happens Next Checklist */}
            <div className="p-6 sm:p-8 rounded-3xl bg-zinc-50 border border-zinc-200">
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-950 mb-4 flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-600" />
                <span>Our Booking Workflow</span>
              </h3>

              <div className="space-y-3.5 text-xs text-zinc-700">
                <div className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-amber-100 text-amber-800 font-bold flex items-center justify-center shrink-0 text-[10px]">
                    1
                  </span>
                  <div>
                    <span className="font-bold text-zinc-900">Inquiry & Availability Check:</span> We verify equipment stock and technician schedules for your date.
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-amber-100 text-amber-800 font-bold flex items-center justify-center shrink-0 text-[10px]">
                    2
                  </span>
                  <div>
                    <span className="font-bold text-zinc-900">Detailed Quotation:</span> We share an itemized breakdown including gear, transport, and engineering.
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-amber-100 text-amber-800 font-bold flex items-center justify-center shrink-0 text-[10px]">
                    3
                  </span>
                  <div>
                    <span className="font-bold text-zinc-900">Advance & Gear Lock:</span> Your equipment is reserved and blocked from other inquiries.
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 font-bold flex items-center justify-center shrink-0 text-[10px]">
                    4
                  </span>
                  <div>
                    <span className="font-bold text-zinc-900">Showtime Delivery:</span> Punctual load-in, acoustic soundcheck, and live concert engineering.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
