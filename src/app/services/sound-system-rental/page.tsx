import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getSiteSettings, getEquipmentList } from "@/lib/contentStore";
import {
  Volume2,
  CheckCircle2,
  Sliders,
  ArrowRight,
  Calendar,
  ShieldCheck,
  MapPin,
  Radio,
  ChevronRight,
  Headphones,
} from "lucide-react";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: "Sound System Rental in Nagaland | Live Concert & Church PA Systems",
  description:
    "Tour-grade sound system rentals for live concerts, church jubilees, corporate conferences, and outdoor festivals in Dimapur, Medziphema & Kohima, Nagaland. Line arrays, digital mixers & subwoofers.",
  alternates: {
    canonical: "/services/sound-system-rental",
  },
};

export default async function SoundSystemRentalPage() {
  const settings = await getSiteSettings();
  const equipment = await getEquipmentList({ featuredOnly: true });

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
              Sound System Rental
            </li>
          </ol>
        </nav>
      </div>

      {/* Hero Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="relative rounded-3xl overflow-hidden border border-zinc-200 bg-zinc-950 text-white p-8 sm:p-12 lg:p-16 shadow-xl">
          <div className="absolute inset-0 z-0 opacity-40">
            <Image
              src="/media/events/golden-jubilee-concert-stage.jpg"
              alt="Live concert sound system deployment in Nagaland"
              fill
              className="object-cover"
              priority
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-transparent z-1" />

          <div className="relative z-10 max-w-2xl text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-400 text-xs font-mono uppercase tracking-wider mb-4">
              <Radio className="w-3.5 h-3.5" />
              <span>Tour-Grade PA Systems</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
              Sound System Rental
            </h1>
            <p className="mt-4 text-zinc-300 text-sm sm:text-base leading-relaxed">
              Full-scale live sound reinforcement tailored for high-stakes acoustic environments across Nagaland. Whether organizing a youth jubilee concert, church convention, or outdoor festival, UD Sounds delivers tour-grade line arrays, punchy subwoofers, and digital mixing consoles for crystal-clear fidelity.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#rent-sound"
                data-rent-sound="true"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold text-white bg-amber-600 hover:bg-amber-500 shadow-lg transition-all active:scale-95 cursor-pointer"
              >
                <Calendar className="w-4 h-4 text-white" />
                <span>Rent This System</span>
              </a>
              <Link
                href="/equipment"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-zinc-200 bg-white/10 hover:bg-white/20 border border-white/20 transition-all"
              >
                <span>Browse Inventory</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Specifications & Capabilities Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 text-left">
          <div className="p-8 rounded-2xl bg-zinc-50 border border-zinc-200 shadow-xs">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center mb-5">
              <Volume2 className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-zinc-950 mb-2">Concert Line Arrays & Subs</h3>
            <p className="text-xs text-zinc-600 leading-relaxed mb-4">
              Precision-tuned high-throw line array modules coupled with high-headroom dual 18-inch subwoofers for uniform acoustic dispersion across outdoor grounds and reverberant halls.
            </p>
            <ul className="space-y-2 text-xs text-zinc-700">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Uniform coverage up to 5,000+ audience capacity</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Clean low-frequency reproduction down to 30 Hz</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Flyable rigging frames & heavy-duty ground stacks</span>
              </li>
            </ul>
          </div>

          <div className="p-8 rounded-2xl bg-zinc-50 border border-zinc-200 shadow-xs">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center mb-5">
              <Sliders className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-zinc-950 mb-2">Digital FOH Consoles</h3>
            <p className="text-xs text-zinc-600 leading-relaxed mb-4">
              Touring digital mixing consoles with recallable scene presets, parametric EQ, multitrack board recording, and high-quality microphone preamps for complex band lineups.
            </p>
            <ul className="space-y-2 text-xs text-zinc-700">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Yamaha TF series digital consoles</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Multitrack USB recording of full event performances</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>iPad wireless remote mixing across audience seating</span>
              </li>
            </ul>
          </div>

          <div className="p-8 rounded-2xl bg-zinc-50 border border-zinc-200 shadow-xs">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center mb-5">
              <Headphones className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-zinc-950 mb-2">Stage Monitors & Mics</h3>
            <p className="text-xs text-zinc-600 leading-relaxed mb-4">
              Dedicated high-power stage wedges, wireless in-ear monitoring, and UHF multi-channel wireless microphones calibrated for zero feedback bleed.
            </p>
            <ul className="space-y-2 text-xs text-zinc-700">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Multi-channel UHF frequency-agile wireless systems</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Independent musician monitor aux mixes</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Full acoustic isolation direct boxes (DI) & snakes</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Featured Gear In This Service */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20 text-left">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-mono font-semibold text-amber-600 uppercase tracking-wider">
              Verified Hardware
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-zinc-950 mt-1">
              Primary System Components
            </h2>
          </div>
          <Link
            href="/equipment"
            className="text-xs font-bold text-zinc-900 hover:text-amber-600 flex items-center gap-1"
          >
            <span>View Complete Inventory</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {equipment.slice(0, 3).map((item) => (
            <Link
              key={item.id}
              href={`/equipment/${item.slug}`}
              className="group rounded-2xl bg-zinc-50 border border-zinc-200 overflow-hidden shadow-xs hover:shadow-md hover:border-zinc-300 transition-all flex flex-col"
            >
              <div className="relative aspect-[16/10] w-full bg-zinc-900 overflow-hidden">
                <Image
                  src={item.mainImage}
                  alt={item.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                    {item.brand}
                  </span>
                  <h3 className="text-sm font-bold text-zinc-950 mt-2 line-clamp-1">{item.name}</h3>
                  <p className="text-xs text-zinc-600 mt-1.5 line-clamp-2">{item.description}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-zinc-200 flex items-center justify-between text-xs font-semibold text-zinc-900 group-hover:text-amber-600">
                  <span>View Technical Specs</span>
                  <span>&rarr;</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Booking CTA Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-zinc-900 text-white border border-zinc-800 flex flex-col md:flex-row items-center justify-between gap-6 text-left">
          <div>
            <h3 className="text-xl sm:text-2xl font-black">Plan Your Event Audio With UD Sounds</h3>
            <p className="text-xs sm:text-sm text-zinc-400 mt-1 max-w-xl">
              Operating across Dimapur, Medziphema, Kohima, and surrounding districts of Nagaland. Early booking recommended for peak jubilee and wedding seasons.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#rent-sound"
              data-rent-sound="true"
              className="px-6 py-3 rounded-full text-xs font-bold text-white bg-amber-600 hover:bg-amber-500 shadow-md transition-all active:scale-95 cursor-pointer"
            >
              Request a Custom Quote
            </a>
            <Link
              href="/contact"
              className="px-6 py-3 rounded-full text-xs font-semibold text-zinc-300 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 transition-all"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
