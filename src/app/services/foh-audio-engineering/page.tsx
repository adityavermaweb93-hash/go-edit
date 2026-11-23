import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  Sliders,
  CheckCircle2,
  ShieldCheck,
  ArrowRight,
  Calendar,
  ChevronRight,
  Headphones,
  Radio,
  Sparkles,
} from "lucide-react";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: "FOH Live Audio Engineering & Concert Mixing in Nagaland",
  description:
    "Certified Front-of-House (FOH) live sound engineers and stage technicians for live concerts, choir jubilees, conventions, and festivals across Dimapur, Medziphema & Kohima.",
  alternates: {
    canonical: "/services/foh-audio-engineering",
  },
};

export default function FOHAudioEngineeringPage() {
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
              FOH Audio Engineering
            </li>
          </ol>
        </nav>
      </div>

      {/* Hero Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="relative rounded-3xl overflow-hidden border border-zinc-200 bg-zinc-950 text-white p-8 sm:p-12 lg:p-16 shadow-xl">
          <div className="absolute inset-0 z-0 opacity-40">
            <Image
              src="/media/gallery/yamaha-tf3-live-mixing.jpg"
              alt="Live Front of House digital mixing in Nagaland"
              fill
              className="object-cover"
              priority
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-transparent z-1" />

          <div className="relative z-10 max-w-2xl text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-400 text-xs font-mono uppercase tracking-wider mb-4">
              <Sliders className="w-3.5 h-3.5" />
              <span>Concert Sound Engineers</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
              FOH Live Audio Engineering
            </h1>
            <p className="mt-4 text-zinc-300 text-sm sm:text-base leading-relaxed">
              Great audio isn't just about renting speakers — it demands a skilled ear behind the console. UD Sounds provides experienced Front-of-House (FOH) mixing engineers and certified stage audio technicians for touring bands, large church jubilees, gospel rallies, and outdoor civic ceremonies across Nagaland.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#rent-sound"
                data-rent-sound="true"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold text-white bg-amber-600 hover:bg-amber-500 shadow-lg transition-all active:scale-95 cursor-pointer"
              >
                <Calendar className="w-4 h-4 text-white" />
                <span>Book Sound Engineers</span>
              </a>
              <Link
                href="/gallery"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-zinc-200 bg-white/10 hover:bg-white/20 border border-white/20 transition-all"
              >
                <span>View Event Deployments</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Core Engineering Disciplines */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20 text-left">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-7 rounded-2xl bg-zinc-50 border border-zinc-200">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center mb-4">
              <Headphones className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-zinc-950 mb-2">Live FOH Balance</h3>
            <p className="text-xs text-zinc-600 leading-relaxed mb-4">
              Dynamic real-time acoustic management. We balance lead vocals, backing choir harmonies, acoustic guitars, synths, and heavy drums into a cohesive, non-fatiguing sonic mix.
            </p>
            <ul className="space-y-1.5 text-xs text-zinc-700">
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Feedback suppression & gain staging</span>
              </li>
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Precise parametric EQ frequency carving</span>
              </li>
            </ul>
          </div>

          <div className="p-7 rounded-2xl bg-zinc-50 border border-zinc-200">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center mb-4">
              <Radio className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-zinc-950 mb-2">Stage Monitoring & IEMs</h3>
            <p className="text-xs text-zinc-600 leading-relaxed mb-4">
              Musicians perform at their best when they hear themselves clearly. We dial in custom independent monitor aux mixes and in-ear monitor (IEM) channels tailored to each artist.
            </p>
            <ul className="space-y-1.5 text-xs text-zinc-700">
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Zero feedback bleed into sanctuary mics</span>
              </li>
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Multi-aux stage monitor mixes</span>
              </li>
            </ul>
          </div>

          <div className="p-7 rounded-2xl bg-zinc-50 border border-zinc-200">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center mb-4">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-zinc-950 mb-2">Multitrack Recording</h3>
            <p className="text-xs text-zinc-600 leading-relaxed mb-4">
              Capture every channel independently straight from the digital console board for post-event album releases, jubilee archival DVDs, YouTube videos, and live broadcast streaming.
            </p>
            <ul className="space-y-1.5 text-xs text-zinc-700">
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Up to 32 isolated multitrack board channels</span>
              </li>
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>24-bit / 48kHz studio-grade stems</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-zinc-900 text-white border border-zinc-800 flex flex-col md:flex-row items-center justify-between gap-6 text-left">
          <div>
            <h3 className="text-xl sm:text-2xl font-black">Hire Sound Engineers for Your Event</h3>
            <p className="text-xs sm:text-sm text-zinc-400 mt-1 max-w-xl">
              Available with full equipment rental packages or as standalone sound engineering for your church or venue’s existing sound system.
            </p>
          </div>
          <a
            href="#rent-sound"
            data-rent-sound="true"
            className="px-7 py-3 rounded-full text-xs font-bold text-white bg-amber-600 hover:bg-amber-500 shadow-md transition-all active:scale-95 shrink-0 cursor-pointer"
          >
            Inquire About Engineering Rates
          </a>
        </div>
      </section>
    </div>
  );
}
