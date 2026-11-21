import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { prisma } from "@/lib/prisma";
import {
  fallbackSettings,
  fallbackServices,
  fallbackProjects,
} from "@/lib/fallbackData";
import EnquiryForm from "@/components/EnquiryForm";
import {
  Calendar,
  Layers,
  GraduationCap,
  ArrowRight,
  ShieldCheck,
  Instagram,
  Radio,
  Sliders,
  CheckCircle2,
  Clock,
  MapPin,
  Sparkles,
} from "lucide-react";

export const metadata: Metadata = {
  title: "UD Sounds | Professional Sound System Rental & Church Audio Workshops",
  description:
    "Official website for UD Sounds. Premier live sound reinforcement, concert audio rentals, custom flight cases, and specialized 2-Day Church Sound System Management Workshops across Dimapur, Medziphema, Kohima, and Nagaland.",
  alternates: {
    canonical: "/",
  },
};

export const revalidate = 0;

export default async function HomePage() {
  let settings: any = fallbackSettings;
  let services: any = fallbackServices;
  let projects: any = fallbackProjects;

  try {
    const [dbSettings, dbServices, dbProjects] = await Promise.all([
      prisma.siteSetting.findUnique({ where: { id: "default" } }),
      prisma.service.findMany({
        where: { isPublished: true },
        orderBy: { displayOrder: "asc" },
      }),
      prisma.project.findMany({
        where: { isPublished: true },
        orderBy: { displayOrder: "asc" },
        take: 3,
      }),
    ]);

    if (dbSettings) settings = dbSettings;
    if (dbServices && dbServices.length > 0) services = dbServices;
    if (dbProjects && dbProjects.length > 0) projects = dbProjects;
  } catch (err) {
    // Graceful fallback to verified seed data
  }

  return (
    <div className="relative bg-white text-zinc-900 overflow-hidden">
      {/* ============================================================== */}
      {/* 1. HERO SECTION (CLEAN, PRO-AUDIO, COMPACT)                    */}
      {/* ============================================================== */}
      <section className="relative pt-24 sm:pt-28 pb-14 sm:pb-20 px-4 sm:px-6 lg:px-8 bg-audio-grid border-b border-zinc-200">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Headlines & Actions */}
          <div className="lg:col-span-7 flex flex-col gap-5 sm:gap-6 text-left">
            {/* Live Audio Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-100 border border-zinc-200 w-fit shadow-xs">
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse shrink-0" />
              <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-zinc-800">
                Live Audio Production & Engineering
              </span>
            </div>

            {/* Main Headline */}
            <div>
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-zinc-950 leading-[1.12]">
                Professional Sound. <br />
                <span>Powerful Experiences.</span>
              </h1>
              <div className="w-14 h-1.5 bg-amber-500 rounded-full mt-3.5" />
            </div>

            {/* Short & Punchy Description */}
            <p className="text-zinc-600 text-sm sm:text-base lg:text-lg max-w-xl leading-relaxed">
              Premium live sound reinforcement, concert rentals, custom touring flight cases, and hands-on audio workshops for churches and events across Nagaland.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-1">
              <a
                href="#rent-sound"
                data-rent-sound="true"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full text-sm font-bold text-white bg-zinc-950 hover:bg-zinc-800 shadow-md transition-all duration-200 active:scale-95 text-center cursor-pointer"
              >
                <Calendar className="w-4 h-4 text-amber-400" />
                <span>Rent Your Sound Now</span>
              </a>

              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-zinc-800 bg-white hover:bg-zinc-100 border border-zinc-300 shadow-xs transition-all duration-200 text-center"
              >
                <span>Explore Services</span>
                <ArrowRight className="w-4 h-4 text-zinc-600" />
              </Link>
            </div>

            {/* Micro Trust Pills */}
            <div className="flex flex-wrap items-center gap-2 pt-2 text-[11px] font-medium text-zinc-600">
              <span className="px-3 py-1 rounded-full bg-zinc-50 border border-zinc-200 flex items-center gap-1.5">
                <Radio className="w-3.5 h-3.5 text-amber-500" />
                Concert Rentals
              </span>
              <span className="px-3 py-1 rounded-full bg-zinc-50 border border-zinc-200 flex items-center gap-1.5">
                <GraduationCap className="w-3.5 h-3.5 text-amber-500" />
                Church Workshops
              </span>
              <span className="px-3 py-1 rounded-full bg-zinc-50 border border-zinc-200 flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-amber-500" />
                Custom Flight Cases
              </span>
              <span className="px-3 py-1 rounded-full bg-zinc-50 border border-zinc-200 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-amber-500" />
                Nagaland
              </span>
            </div>
          </div>

          {/* Right Column: Hero Visual Frame */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto rounded-3xl border-2 border-zinc-300 p-2.5 bg-gradient-to-b from-zinc-100 via-white to-zinc-50 shadow-xl">
              <div className="relative flex flex-col gap-2 rounded-2xl overflow-hidden bg-zinc-950">
                {/* Concert Stage Image */}
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-xl bg-zinc-900">
                  <Image
                    src="/media/events/golden-jubilee-concert-stage.jpg"
                    alt="UD Sounds live stage audio production at Nagaland youth concert"
                    fill
                    className="object-cover"
                    priority
                    sizes="(max-width: 1024px) 100vw, 550px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-black/80 backdrop-blur-md text-[10px] font-mono text-white flex items-center gap-1.5 border border-white/10">
                    <Radio className="w-3 h-3 text-amber-400" />
                    <span>Concert Stage Deployment</span>
                  </span>
                </div>

                {/* Overlapping Callout Badge */}
                <div className="absolute right-3 top-[36%] z-20 bg-white/95 border border-zinc-200 rounded-xl p-3 shadow-xl border-l-4 border-l-amber-500 text-left max-w-[240px]">
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-zinc-950">
                    Ready for your event?
                  </h4>
                  <p className="text-[11px] text-zinc-600 mt-0.5 leading-snug">
                    Professional audio, from soundcheck to showtime.
                  </p>
                </div>

                {/* Mixing Console Image */}
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-b-xl bg-zinc-900">
                  <Image
                    src="/media/gallery/yamaha-tf3-live-mixing.jpg"
                    alt="Yamaha TF3 live audio digital mixing console with lit meters and faders"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 550px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-black/80 backdrop-blur-md text-[10px] font-mono text-white flex items-center gap-1.5 border border-white/10">
                    <Sliders className="w-3 h-3 text-amber-400" />
                    <span>Yamaha TF3 Live FOH Mixing</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 2. CORE SERVICES (4 SHORT, PUNCHY CARDS)                       */}
      {/* ============================================================== */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" id="services">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-14">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-amber-600 mb-2">
              <Sliders className="w-4 h-4" />
              <span>What We Do</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-zinc-950 tracking-tight">
              Core Audio Services
            </h2>
            <p className="text-zinc-600 text-xs sm:text-sm mt-1.5 max-w-xl">
              Professional audio equipment, certified church clinics, and precision stage engineering.
            </p>
          </div>

          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-950 hover:text-amber-600 transition-colors shrink-0"
          >
            <span>View All Detailed Specs</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* 4 Crisp Cards With Real Media */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card 1 */}
          <div className="rounded-2xl bg-zinc-50 border border-zinc-200/90 shadow-xs flex flex-col justify-between hover:border-zinc-300 hover:shadow-md transition-all overflow-hidden group">
            <div className="relative aspect-[16/10] w-full bg-zinc-900 overflow-hidden">
              <Image
                src="/media/gallery/pro-audio-live-sound-rig.jpg"
                alt="UD Sounds Live Sound System Rental"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
              <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full bg-black/75 backdrop-blur-md text-[10px] font-mono text-white border border-white/10">
                Live Rental
              </span>
            </div>
            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-base font-bold text-zinc-950">Sound System Rental</h3>
                <p className="text-xs text-zinc-600 mt-2 leading-relaxed">
                  Tour-grade line arrays, subwoofers, stage monitors, and wireless mic packages calibrated for concerts, jubilees, and festivals.
                </p>
              </div>
              <div className="pt-4 mt-4 border-t border-zinc-200">
                <Link
                  href="/services#sound-system-rental"
                  className="text-xs font-semibold text-zinc-950 hover:text-amber-600 flex items-center gap-1"
                >
                  <span>Rental Details</span>
                  <span>&rarr;</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="rounded-2xl bg-zinc-50 border border-zinc-200/90 shadow-xs flex flex-col justify-between hover:border-zinc-300 hover:shadow-md transition-all overflow-hidden group">
            <div className="relative aspect-[16/10] w-full bg-zinc-900 overflow-hidden">
              <Image
                src="/media/gallery/church-sound-workshop-banner.jpg"
                alt="Church Audio Workshops by UD Sounds"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
              <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full bg-black/75 backdrop-blur-md text-[10px] font-mono text-white border border-white/10">
                2-Day Clinic
              </span>
            </div>
            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-base font-bold text-zinc-950">Church Audio Workshops</h3>
                <p className="text-xs text-zinc-600 mt-2 leading-relaxed">
                  2-Day hands-on training for church sound crews covering gain staging, feedback elimination, and digital mixer operation (Yamaha TF).
                </p>
              </div>
              <div className="pt-4 mt-4 border-t border-zinc-200">
                <Link
                  href="/services#church-sound-system-management-workshop"
                  className="text-xs font-semibold text-zinc-950 hover:text-amber-600 flex items-center gap-1"
                >
                  <span>Curriculum Details</span>
                  <span>&rarr;</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="rounded-2xl bg-zinc-50 border border-zinc-200/90 shadow-xs flex flex-col justify-between hover:border-zinc-300 hover:shadow-md transition-all overflow-hidden group">
            <div className="relative aspect-[16/10] w-full bg-zinc-900 overflow-hidden">
              <Image
                src="/media/gallery/custom-flight-cases-gear.jpg"
                alt="Custom Flight Cases for Audio Gear"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
              <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full bg-black/75 backdrop-blur-md text-[10px] font-mono text-white border border-white/10">
                Road Cases
              </span>
            </div>
            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-base font-bold text-zinc-950">Custom Flight Cases</h3>
                <p className="text-xs text-zinc-600 mt-2 leading-relaxed">
                  Heavy-duty road cases with aluminum extrusions and high-density foam, custom fabricated for mixing consoles and rack equipment.
                </p>
              </div>
              <div className="pt-4 mt-4 border-t border-zinc-200">
                <Link
                  href="/services#sound-system-flight-cases-dealing"
                  className="text-xs font-semibold text-zinc-950 hover:text-amber-600 flex items-center gap-1"
                >
                  <span>Case Specifications</span>
                  <span>&rarr;</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Card 4 */}
          <div className="rounded-2xl bg-zinc-50 border border-zinc-200/90 shadow-xs flex flex-col justify-between hover:border-zinc-300 hover:shadow-md transition-all overflow-hidden group">
            <div className="relative aspect-[16/10] w-full bg-zinc-900 overflow-hidden">
              <Image
                src="/media/gallery/yamaha-tf3-live-mixing.jpg"
                alt="Front of House Live Audio Mixing"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
              <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full bg-black/75 backdrop-blur-md text-[10px] font-mono text-white border border-white/10">
                FOH Mixing
              </span>
            </div>
            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-base font-bold text-zinc-950">FOH Live Mixing</h3>
                <p className="text-xs text-zinc-600 mt-2 leading-relaxed">
                  Experienced front-of-house sound engineers providing crystal-clear vocal intelligibility, balanced acoustic mix, and disciplined stage monitoring.
                </p>
              </div>
              <div className="pt-4 mt-4 border-t border-zinc-200">
                <Link
                  href="/services#foh-live-mixing-audio-engineering"
                  className="text-xs font-semibold text-zinc-950 hover:text-amber-600 flex items-center gap-1"
                >
                  <span>Engineering Scope</span>
                  <span>&rarr;</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 3. VERIFIED WORK & RECENT DEPLOYMENTS                          */}
      {/* ============================================================== */}
      <section className="py-16 sm:py-20 bg-zinc-50 border-t border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-amber-600 mb-2">
                <ShieldCheck className="w-4 h-4" />
                <span>Field Proven</span>
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-zinc-950 tracking-tight">
                Recent Deployments
              </h2>
              <p className="text-zinc-600 text-xs sm:text-sm mt-1.5 max-w-xl">
                Authentic live concerts, church audio clinics, and mixing console setups across Nagaland.
              </p>
            </div>

            <Link
              href="/gallery"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-950 hover:text-amber-600 transition-colors shrink-0"
            >
              <span>View Full Photo Gallery</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* 6 Project Showcase Cards With Real Media & Brief Descriptions */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {/* Project 1 */}
            <div className="group rounded-2xl bg-white border border-zinc-200 overflow-hidden shadow-xs hover:shadow-md transition-all">
              <div className="relative aspect-[16/10] w-full bg-zinc-900 overflow-hidden">
                <Image
                  src="/media/gallery/town-baptist-youth-golden-jubilee.jpg"
                  alt="Town Baptist Church Youth Golden Jubilee Concert"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md text-[10px] font-mono text-white border border-white/10">
                  Concert Deployment
                </span>
              </div>
              <div className="p-5 text-left">
                <h3 className="text-sm font-bold text-zinc-950 line-clamp-1">
                  Town Baptist Church Youth Golden Jubilee
                </h3>
                <p className="text-xs text-zinc-600 mt-1.5 leading-relaxed">
                  Multi-thousand-watt live sound reinforcement, line array coverage, and digital FOH console engineering.
                </p>
                <div className="flex items-center gap-1 text-[11px] font-mono text-zinc-500 mt-3 pt-3 border-t border-zinc-100">
                  <MapPin className="w-3 h-3 text-amber-500" />
                  <span>Dimapur, Nagaland</span>
                </div>
              </div>
            </div>

            {/* Project 2 */}
            <div className="group rounded-2xl bg-white border border-zinc-200 overflow-hidden shadow-xs hover:shadow-md transition-all">
              <div className="relative aspect-[16/10] w-full bg-zinc-900 overflow-hidden">
                <Image
                  src="/media/gallery/medziphema-sound-workshop.jpg"
                  alt="Sound System Management Workshop at Mission Centre Medziphema"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md text-[10px] font-mono text-white border border-white/10">
                  Church Clinic
                </span>
              </div>
              <div className="p-5 text-left">
                <h3 className="text-sm font-bold text-zinc-950 line-clamp-1">
                  Church Sound Workshop Medziphema
                </h3>
                <p className="text-xs text-zinc-600 mt-1.5 leading-relaxed">
                  2-Day intensive training on digital mixers, gain staging, and feedback-free church acoustics.
                </p>
                <div className="flex items-center gap-1 text-[11px] font-mono text-zinc-500 mt-3 pt-3 border-t border-zinc-100">
                  <MapPin className="w-3 h-3 text-amber-500" />
                  <span>Medziphema, Nagaland</span>
                </div>
              </div>
            </div>

            {/* Project 3 */}
            <div className="group rounded-2xl bg-white border border-zinc-200 overflow-hidden shadow-xs hover:shadow-md transition-all">
              <div className="relative aspect-[16/10] w-full bg-zinc-900 overflow-hidden">
                <Image
                  src="/media/gallery/yamaha-tf3-live-mixing.jpg"
                  alt="Yamaha TF Series Digital Audio Mixing"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md text-[10px] font-mono text-white border border-white/10">
                  FOH Live Mixing
                </span>
              </div>
              <div className="p-5 text-left">
                <h3 className="text-sm font-bold text-zinc-950 line-clamp-1">
                  Yamaha TF3 Live Digital Mixing
                </h3>
                <p className="text-xs text-zinc-600 mt-1.5 leading-relaxed">
                  32-channel digital console operations with parametric EQ tuning and live stereo multitrack capture.
                </p>
                <div className="flex items-center gap-1 text-[11px] font-mono text-zinc-500 mt-3 pt-3 border-t border-zinc-100">
                  <MapPin className="w-3 h-3 text-amber-500" />
                  <span>Live Console Control</span>
                </div>
              </div>
            </div>

            {/* Project 4 */}
            <div className="group rounded-2xl bg-white border border-zinc-200 overflow-hidden shadow-xs hover:shadow-md transition-all">
              <div className="relative aspect-[16/10] w-full bg-zinc-900 overflow-hidden">
                <Image
                  src="/media/gallery/pro-audio-live-sound-rig.jpg"
                  alt="Tour-Grade Live Sound Rig & Stage Deployment"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md text-[10px] font-mono text-white border border-white/10">
                  Stage Reinforcement
                </span>
              </div>
              <div className="p-5 text-left">
                <h3 className="text-sm font-bold text-zinc-950 line-clamp-1">
                  Tour-Grade Speaker Rig & Subs
                </h3>
                <p className="text-xs text-zinc-600 mt-1.5 leading-relaxed">
                  High-headroom point-source clusters, stage monitors, and subwoofers engineered for live bands.
                </p>
                <div className="flex items-center gap-1 text-[11px] font-mono text-zinc-500 mt-3 pt-3 border-t border-zinc-100">
                  <MapPin className="w-3 h-3 text-amber-500" />
                  <span>Live Concert Rigs</span>
                </div>
              </div>
            </div>

            {/* Project 5 */}
            <div className="group rounded-2xl bg-white border border-zinc-200 overflow-hidden shadow-xs hover:shadow-md transition-all">
              <div className="relative aspect-[16/10] w-full bg-zinc-900 overflow-hidden">
                <Image
                  src="/media/gallery/custom-flight-cases-gear.jpg"
                  alt="Custom Aluminum Flight Cases for Audio Gear"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md text-[10px] font-mono text-white border border-white/10">
                  Custom Fabrication
                </span>
              </div>
              <div className="p-5 text-left">
                <h3 className="text-sm font-bold text-zinc-950 line-clamp-1">
                  Custom Heavy-Duty Road Cases
                </h3>
                <p className="text-xs text-zinc-600 mt-1.5 leading-relaxed">
                  Industrial aluminum extrusions, shockproof EVA foam, and steel latches tailored for audio consoles.
                </p>
                <div className="flex items-center gap-1 text-[11px] font-mono text-zinc-500 mt-3 pt-3 border-t border-zinc-100">
                  <MapPin className="w-3 h-3 text-amber-500" />
                  <span>Gear Protection</span>
                </div>
              </div>
            </div>

            {/* Project 6 */}
            <div className="group rounded-2xl bg-white border border-zinc-200 overflow-hidden shadow-xs hover:shadow-md transition-all">
              <div className="relative aspect-[16/10] w-full bg-zinc-900 overflow-hidden">
                <Image
                  src="/media/events/church-worship-live-band.png"
                  alt="Church Worship Band Live Sound Production"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md text-[10px] font-mono text-white border border-white/10">
                  Sanctuary Audio
                </span>
              </div>
              <div className="p-5 text-left">
                <h3 className="text-sm font-bold text-zinc-950 line-clamp-1">
                  Worship Band Stage Audio
                </h3>
                <p className="text-xs text-zinc-600 mt-1.5 leading-relaxed">
                  Balanced acoustic mixing, vocal intelligibility, and disciplined stage monitoring for worship teams.
                </p>
                <div className="flex items-center gap-1 text-[11px] font-mono text-zinc-500 mt-3 pt-3 border-t border-zinc-100">
                  <MapPin className="w-3 h-3 text-amber-500" />
                  <span>Church Ministries</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 4. EVENT BOOKING & QUOTE FORM                                  */}
      {/* ============================================================== */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" id="quote-form">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Direct Quote & Booking Form */}
          <div className="lg:col-span-7">
            <div className="mb-6 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-xs font-semibold text-amber-700 mb-2">
                <Calendar className="w-3.5 h-3.5 text-amber-600" />
                <span>Fast Event Booking</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-zinc-950 tracking-tight">
                Request a Quote & Book Sound
              </h2>
              <p className="text-zinc-600 text-xs sm:text-sm mt-1 leading-relaxed">
                Provide your event date, venue, and audio requirements. Our team will review and reply promptly.
              </p>
            </div>

            <EnquiryForm />
          </div>

          {/* Right Column: Direct Connect & Highlights */}
          <div className="lg:col-span-5 flex flex-col gap-6 text-left mt-2 lg:mt-12">
            {/* Quick Connect Card */}
            <div className="p-6 sm:p-7 rounded-2xl bg-zinc-50 border border-zinc-200">
              <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-950 mb-3">
                Direct Communication
              </h3>
              <p className="text-xs text-zinc-600 leading-relaxed mb-5">
                Prefer direct WhatsApp or Instagram DM? Contact the team directly for immediate scheduling questions.
              </p>

              <div className="space-y-3">
                <a
                  href="https://www.instagram.com/ud_sounds/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-pink-600 to-pink-500 hover:from-pink-500 hover:to-pink-400 shadow-sm transition-all"
                >
                  <Instagram className="w-4 h-4" />
                  <span>Connect with @ud_sounds on Instagram</span>
                </a>
              </div>

              <div className="mt-6 pt-5 border-t border-zinc-200 space-y-2.5 text-xs text-zinc-600">
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>Dimapur, Medziphema & Kohima, Nagaland</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Rapid response for upcoming event dates</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Inspected equipment & experienced audio engineers</span>
                </div>
              </div>
            </div>

            {/* 2-Day Workshop Callout */}
            <div className="p-6 rounded-2xl bg-white border border-amber-500/30 shadow-xs">
              <span className="text-[11px] font-mono font-bold uppercase text-amber-600 tracking-wider block mb-1">
                For Churches & Ministries
              </span>
              <h4 className="text-sm font-bold text-zinc-950">
                2-Day Basic Sound System Management Workshop
              </h4>
              <p className="text-xs text-zinc-600 mt-1 leading-relaxed">
                Empower your sanctuary audio volunteers with practical console training on your own mixers.
              </p>
              <Link
                href="/services#church-sound-system-management-workshop"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-600 hover:text-amber-700 mt-3"
              >
                <span>Read Workshop Syllabus</span>
                <span>&rarr;</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
