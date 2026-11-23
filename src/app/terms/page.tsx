import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { getSiteSettings } from "@/lib/contentStore";
import { FileText, ChevronRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms and Conditions | UD Sounds Nagaland",
  description: "Rental terms, booking advance guidelines, and technical obligations for UD Sounds audio services.",
  alternates: {
    canonical: "/terms",
  },
};

export default async function TermsPage() {
  const settings = await getSiteSettings();

  return (
    <div className="pt-28 pb-20 bg-white text-zinc-900 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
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
              Terms & Conditions
            </li>
          </ol>
        </nav>

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-100 border border-zinc-200 text-xs font-semibold text-zinc-800 mb-4 shadow-xs">
          <FileText className="w-3.5 h-3.5 text-amber-500" />
          <span>Rental & Service Terms</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-black text-zinc-950 tracking-tight mb-4">
          Terms & Conditions
        </h1>
        <p className="text-xs font-mono text-zinc-500 mb-8">
          Effective for all live audio rentals, church workshops, flight case orders, and production services.
        </p>

        <div className="space-y-8 text-sm text-zinc-700 leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-zinc-950">1. Booking Confirmations & Advances</h2>
            <p>
              An inquiry submission does not automatically reserve gear. A booking is formally confirmed once an agreed quotation is accepted and the stipulated advance payment (typically 50%) is received. The remaining balance is payable upon soundcheck completion prior to showtime.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-zinc-950">2. Power Supply & Generator Obligations</h2>
            <p>
              The event organizer or venue management is responsible for providing clean, stable, and grounded AC power (or an adequate capacity diesel generator) at the stage / FOH location. Equipment failure or interruptions due to unstable neutral or fluctuating generator voltage are outside the control of the audio engineering team.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-zinc-950">3. Equipment Security & Rain Protection</h2>
            <p>
              For outdoor concerts, festivals, and multi-day church jubilees, organizers must provide adequate waterproof stage and FOH canopy coverage. Safe overnight security must be maintained on-site while equipment is rigged.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-zinc-950">4. Cancellations & Rescheduling</h2>
            <p>
              In the event of unforeseen weather interruptions or date changes by the organizers, prompt notification is required. We will make every practical effort to transfer your reserved equipment to an alternate available date.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
