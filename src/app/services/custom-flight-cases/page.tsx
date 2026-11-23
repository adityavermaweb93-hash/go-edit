import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  Layers,
  CheckCircle2,
  ShieldCheck,
  ArrowRight,
  Calendar,
  ChevronRight,
  Hammer,
  Truck,
  Box,
} from "lucide-react";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: "Custom Flight Cases & Road Cases Fabrication in Nagaland",
  description:
    "Custom heavy-duty flight cases and touring road cases manufactured in Medziphema/Dimapur, Nagaland. Built for digital mixers, amplifier racks, microphones, and audio equipment.",
  alternates: {
    canonical: "/services/custom-flight-cases",
  },
};

export default function CustomFlightCasesPage() {
  const caseTypes = [
    {
      title: "Digital Mixer Road Cases",
      desc: "Tailored form-fit cases for Yamaha TF series, Behringer X32, Allen & Heath, and Soundcraft consoles with doghouse cable storage compartments and high-density foam cradle.",
      image: "/media/gallery/custom-flight-cases-gear.jpg",
    },
    {
      title: "19-Inch Amplifier & Processor Racks",
      desc: "Heavy-duty 4U, 8U, 12U, and 16U shock-mounted amplifier racks with front and rear removable lids, threaded steel rack rails, and caster base plates.",
      image: "/media/gallery/pro-audio-live-sound-rig.jpg",
    },
    {
      title: "Wireless Mic Vaults & Cable Trunks",
      desc: "Custom-partitioned multi-mic vaults, DI box road trunks, and multi-core snake cable trunks engineered to withstand rough Northeast road transport.",
      image: "/media/events/church-worship-live-band.png",
    },
  ];

  return (
    <div className="pt-28 pb-20 bg-white text-zinc-900 min-h-screen">
      {/* Breadcrumb Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-xs text-zinc-500">
            <li>
              <Link href="/" className="hover:text-zinc-900 transition-colors">
                Home
              </Link>
            </li>
            <ChevronRight className="w-3.5 h-3.5 text-zinc-400" />
            <li>
              <Link href="/services" className="hover:text-zinc-900 transition-colors">
                Services
              </Link>
            </li>
            <ChevronRight className="w-3.5 h-3.5 text-zinc-400" />
            <li className="font-semibold text-zinc-900" aria-current="page">
              Custom Flight Cases
            </li>
          </ol>
        </nav>
      </div>

      {/* Hero Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="relative rounded-3xl overflow-hidden border border-zinc-200 bg-zinc-950 text-white p-8 sm:p-12 lg:p-16 shadow-xl">
          <div className="absolute inset-0 z-0 opacity-40">
            <Image
              src="/media/gallery/custom-flight-cases-gear.jpg"
              alt="Custom touring flight cases fabricated by UD Sounds"
              fill
              className="object-cover"
              priority
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-transparent z-1" />

          <div className="relative z-10 max-w-2xl text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-400 text-xs font-mono uppercase tracking-wider mb-4">
              <Layers className="w-3.5 h-3.5" />
              <span>Touring Equipment Protection</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
              Custom Flight Cases & Road Cases
            </h1>
            <p className="mt-4 text-zinc-300 text-sm sm:text-base leading-relaxed">
              Industrial touring road cases engineered and manufactured directly in Nagaland. We fabricate heavy-duty custom enclosures for digital audio consoles, touring amplifier racks, delicate electronics, and instrument pedalboards designed to endure high vibration and rough transport.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold text-white bg-amber-600 hover:bg-amber-500 shadow-lg transition-all active:scale-95"
              >
                <Hammer className="w-4 h-4 text-white" />
                <span>Order a Custom Flight Case</span>
              </Link>
              <Link
                href="/equipment"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-zinc-200 bg-white/10 hover:bg-white/20 border border-white/20 transition-all"
              >
                <span>View Equipment Inventory</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Engineering Specs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20 text-left">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-7 rounded-2xl bg-zinc-50 border border-zinc-200">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center mb-4">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-zinc-950 mb-2">Industrial Hardware</h3>
            <p className="text-xs text-zinc-600 leading-relaxed mb-4">
              We exclusively use heavy-duty recessed steel butterfly latches, spring-loaded rubber-grip handles, and ball corner protectors riveted into aircraft-grade aluminum extrusions.
            </p>
            <ul className="space-y-1.5 text-xs text-zinc-700">
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>9mm / 12mm Baltic birch plywood</span>
              </li>
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Hexagonal scratch-resistant laminate</span>
              </li>
            </ul>
          </div>

          <div className="p-7 rounded-2xl bg-zinc-50 border border-zinc-200">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center mb-4">
              <Box className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-zinc-950 mb-2">High-Density EVA Foam</h3>
            <p className="text-xs text-zinc-600 leading-relaxed mb-4">
              Precision CNC-cut and routed shock-absorbing closed-cell EVA foam cradles the exact contours of your mixers and delicate equipment, preventing internal shifting during transit.
            </p>
            <ul className="space-y-1.5 text-xs text-zinc-700">
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Moisture and dust resistant</span>
              </li>
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Internal doghouse cable bays</span>
              </li>
            </ul>
          </div>

          <div className="p-7 rounded-2xl bg-zinc-50 border border-zinc-200">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center mb-4">
              <Truck className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-zinc-950 mb-2">Touring Mobility</h3>
            <p className="text-xs text-zinc-600 leading-relaxed mb-4">
              Equipped with industrial 3-inch and 4-inch blue rubber swivel casters (including dual-locking brakes) capable of rolling smoothly over gravel, cables, and uneven stage ramps.
            </p>
            <ul className="space-y-1.5 text-xs text-zinc-700">
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>350 kg+ load bearing rating</span>
              </li>
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Stacking caster dish recesses on top lid</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Case Models */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20 text-left">
        <h2 className="text-2xl sm:text-3xl font-black text-zinc-950 mb-8">
          Fabrication Categories & Types
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {caseTypes.map((c, i) => (
            <div
              key={i}
              className="rounded-2xl bg-zinc-50 border border-zinc-200 overflow-hidden shadow-xs hover:border-zinc-300 transition-all flex flex-col"
            >
              <div className="relative aspect-[16/10] w-full bg-zinc-900">
                <Image src={c.image} alt={c.title} fill className="object-cover" />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-bold text-zinc-950">{c.title}</h3>
                  <p className="text-xs text-zinc-600 mt-2 leading-relaxed">{c.desc}</p>
                </div>
                <div className="pt-4 mt-4 border-t border-zinc-200">
                  <Link
                    href="/contact"
                    className="text-xs font-semibold text-zinc-900 hover:text-amber-600 flex items-center gap-1"
                  >
                    <span>Request Dimensions & Quote</span>
                    <span>&rarr;</span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Custom Order Callout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-zinc-900 text-white border border-zinc-800 flex flex-col md:flex-row items-center justify-between gap-6 text-left">
          <div>
            <h3 className="text-xl sm:text-2xl font-black">Need a Custom Enclosure for Your Gear?</h3>
            <p className="text-xs sm:text-sm text-zinc-400 mt-1 max-w-xl">
              Send us the make and model or exact dimensions of your console, amplifier, or electronic hardware. We design and fabricate tailored cases built to last decades.
            </p>
          </div>
          <Link
            href="/contact"
            className="px-7 py-3 rounded-full text-xs font-bold text-white bg-amber-600 hover:bg-amber-500 shadow-md transition-all active:scale-95 shrink-0"
          >
            Get Custom Case Estimate
          </Link>
        </div>
      </section>
    </div>
  );
}
