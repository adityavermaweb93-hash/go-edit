import React from "react";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { fallbackSettings } from "@/lib/fallbackData";
import EnquiryForm from "@/components/EnquiryForm";
import {
  MessageSquare,
  Instagram,
  MapPin,
  CheckCircle2,
  Clock,
  PhoneCall,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Book Sound Systems & Request Quotations in Nagaland",
  description:
    "Request a free quotation for concert sound system rental, 2-day church sound workshops, or custom flight cases in Dimapur, Medziphema & Kohima, Nagaland.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Book Sound System & Audio Services | UD Sounds Nagaland",
    description:
      "Get a customized quote for event sound rentals and church audio workshops across Nagaland.",
    url: "/contact",
  },
};

export const revalidate = 60;

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;

  let settings: any = fallbackSettings;
  try {
    const dbSettings = await prisma.siteSetting.findUnique({
      where: { id: "default" },
    });
    if (dbSettings) {
      settings = dbSettings;
    }
  } catch (e) {
    // Graceful fallback to verified fallbackSettings
  }

  return (
    <div className="pt-28 pb-24 bg-white text-zinc-900 min-h-screen">
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-12 text-left">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-100 border border-zinc-200 text-xs font-semibold text-zinc-800 mb-4 shadow-xs">
          <MessageSquare className="w-3.5 h-3.5 text-amber-500" />
          <span>Official Event Enquiries & Quotes</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-black text-zinc-950 tracking-tight">
          Request a Quote & Book Sound Services
        </h1>
        <p className="text-zinc-600 text-base sm:text-lg mt-3 max-w-3xl leading-relaxed">
          Whether you need a full concert sound system, a 2-day church sound system management workshop, or custom road cases, submit your requirements below for a customized quotation.
        </p>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Booking Form */}
          <div className="lg:col-span-8">
            <EnquiryForm
              initialService={service || ""}
              whatsappNumber={settings?.whatsappNumber}
            />
          </div>

          {/* Right Column: Direct Info & Guidelines */}
          <div className="lg:col-span-4 flex flex-col gap-6 text-left">
            {/* Quick Contact Card */}
            <div className="p-6 rounded-3xl bg-white border border-zinc-200 shadow-sm flex flex-col gap-5">
              <h3 className="text-lg font-bold text-zinc-950">Direct Connect</h3>
              <p className="text-xs text-zinc-600 leading-relaxed">
                Prefer direct messaging? Reach out through our official Instagram profile or direct channel.
              </p>

              <div className="flex flex-col gap-3">
                <a
                  href="https://www.instagram.com/ud_sounds/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-pink-50 hover:bg-pink-100 border border-pink-200 transition-all text-pink-700 group"
                >
                  <div className="flex items-center gap-3">
                    <Instagram className="w-5 h-5 text-pink-600" />
                    <div>
                      <p className="text-xs font-bold text-zinc-950 group-hover:text-pink-700 transition-colors">
                        @ud_sounds on Instagram
                      </p>
                      <p className="text-[11px] text-pink-700/80">Direct Message & Post Updates</p>
                    </div>
                  </div>
                  <span className="text-xs font-mono">&rarr;</span>
                </a>

                {settings?.whatsappNumber && settings.whatsappNumber !== "+91 98620 00000" && (
                  <a
                    href={`https://wa.me/${settings.whatsappNumber.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
                      "Hello UD Sounds! I would like to inquire about booking a sound system rental / workshop."
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3.5 rounded-2xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-all text-emerald-800 group"
                  >
                    <div className="flex items-center gap-3">
                      <PhoneCall className="w-5 h-5 text-emerald-600" />
                      <div>
                        <p className="text-xs font-bold text-zinc-950 group-hover:text-emerald-800 transition-colors">
                          WhatsApp Booking
                        </p>
                        <p className="text-[11px] text-emerald-700">{settings.whatsappNumber}</p>
                      </div>
                    </div>
                    <span className="text-xs font-mono">&rarr;</span>
                  </a>
                )}
              </div>
            </div>

            {/* Operating Area Card */}
            <div className="p-6 rounded-3xl bg-white border border-zinc-200 shadow-sm flex flex-col gap-4">
              <div className="flex items-center gap-2 text-zinc-900">
                <MapPin className="w-5 h-5 text-amber-500" />
                <h3 className="text-sm font-bold text-zinc-950 uppercase tracking-wider">Service Coverage</h3>
              </div>
              <ul className="space-y-2 text-xs text-zinc-700 leading-relaxed">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span><strong>Dimapur & Chümoukedima:</strong> Full concert & event setups</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span><strong>Medziphema:</strong> Regional workshops & sound clinics</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span><strong>Kohima:</strong> Church jubilees & outdoor festivals</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span><strong>Other Districts:</strong> Available upon advance schedule</span>
                </li>
              </ul>
            </div>

            {/* Booking Notice */}
            <div className="p-6 rounded-3xl bg-zinc-50 border border-zinc-200 text-xs text-zinc-600 space-y-2">
              <div className="flex items-center gap-2 text-amber-600 font-semibold">
                <Clock className="w-4 h-4" />
                <span>Advance Notice Recommended</span>
              </div>
              <p className="leading-relaxed">
                For major events and church workshops, please submit your enquiry at least 2–3 weeks in advance to allow for gear preparation and schedule allocation.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}