import React from "react";
import { prisma } from "@/lib/prisma";
import { fallbackSettings } from "@/lib/fallbackData";
import EnquiryForm from "@/components/EnquiryForm";
import {
  MessageSquare,
  Instagram,
  MapPin,
  Calendar,
  CheckCircle2,
  Clock,
  Radio,
  Sparkles,
  PhoneCall,
} from "lucide-react";

export const revalidate = 0;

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
    <div className="pt-28 pb-24 bg-[#08090d]">
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-14 text-left">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/20 text-xs font-semibold text-sky-400 mb-4">
          <MessageSquare className="w-3.5 h-3.5" />
          <span>Official Event Enquiries & Quotes</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight">
          Request a Quote & Book Sound Services
        </h1>
        <p className="text-zinc-300 text-base sm:text-lg mt-3 max-w-3xl leading-relaxed">
          Whether you need a full concert sound system, a 2-day church sound system management workshop, or custom road cases, submit your requirements below for a customized quotation.
        </p>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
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
            <div className="p-6 rounded-3xl bg-zinc-900/50 border border-white/10 flex flex-col gap-5">
              <h3 className="text-lg font-bold text-white">Direct Connect</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Prefer direct messaging? Reach out through our official Instagram profile or direct channel.
              </p>

              <div className="flex flex-col gap-3">
                <a
                  href="https://www.instagram.com/ud_sounds/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-pink-500/10 hover:bg-pink-500/20 border border-pink-500/20 transition-all text-pink-300 group"
                >
                  <div className="flex items-center gap-3">
                    <Instagram className="w-5 h-5" />
                    <div>
                      <p className="text-xs font-bold text-white group-hover:text-pink-300 transition-colors">
                        @ud_sounds on Instagram
                      </p>
                      <p className="text-[11px] text-pink-300/80">Direct Message & Post Updates</p>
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
                    className="flex items-center justify-between p-3.5 rounded-2xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/20 transition-all text-emerald-300 group"
                  >
                    <div className="flex items-center gap-3">
                      <PhoneCall className="w-5 h-5" />
                      <div>
                        <p className="text-xs font-bold text-white group-hover:text-emerald-300 transition-colors">
                          WhatsApp Booking
                        </p>
                        <p className="text-[11px] text-emerald-300/80">{settings.whatsappNumber}</p>
                      </div>
                    </div>
                    <span className="text-xs font-mono">&rarr;</span>
                  </a>
                )}
              </div>
            </div>

            {/* Operating Area Card */}
            <div className="p-6 rounded-3xl bg-zinc-900/50 border border-white/10 flex flex-col gap-4">
              <div className="flex items-center gap-2 text-sky-400">
                <MapPin className="w-5 h-5" />
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">Service Coverage</h3>
              </div>
              <ul className="space-y-2 text-xs text-zinc-300 leading-relaxed">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                  <span><strong>Dimapur & Chümoukedima:</strong> Full concert & event setups</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                  <span><strong>Medziphema:</strong> Regional workshops & sound clinics</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                  <span><strong>Kohima:</strong> Church jubilees & outdoor festivals</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                  <span><strong>Other Districts:</strong> Available upon advance schedule</span>
                </li>
              </ul>
            </div>

            {/* Booking Notice */}
            <div className="p-6 rounded-3xl bg-zinc-900/30 border border-white/5 text-xs text-zinc-400 space-y-2">
              <div className="flex items-center gap-2 text-amber-400 font-semibold">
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
