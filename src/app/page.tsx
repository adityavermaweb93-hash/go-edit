import React from "react";
import Link from "next/link";
import Image from "next/image";
import { prisma } from "@/lib/prisma";
import {
  fallbackSettings,
  fallbackServices,
  fallbackProjects,
  fallbackVideos,
} from "@/lib/fallbackData";
import EnquiryForm from "@/components/EnquiryForm";
import {
  Calendar,
  Layers,
  GraduationCap,
  ArrowRight,
  ShieldCheck,
  Instagram,
  Music2,
  Radio,
  Sliders,
  CheckCircle2,
  Cpu,
  Building2,
  Church,
  Briefcase,
  Award,
  PhoneCall,
  Clock,
  MapPin,
} from "lucide-react";

export const revalidate = 0; // Dynamic server-rendered from database

export default async function HomePage() {
  let settings: any = fallbackSettings;
  let services: any = fallbackServices;
  let projects: any = fallbackProjects;
  let videos: any = fallbackVideos;

  try {
    const [dbSettings, dbServices, dbProjects, dbVideos] = await Promise.all([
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
      prisma.video.findMany({
        where: { isPublished: true },
        orderBy: { displayOrder: "asc" },
        take: 3,
      }),
    ]);

    if (dbSettings) settings = dbSettings;
    if (dbServices && dbServices.length > 0) services = dbServices;
    if (dbProjects && dbProjects.length > 0) projects = dbProjects;
    if (dbVideos && dbVideos.length > 0) videos = dbVideos;
  } catch (err) {
    // Graceful fallback to verified seed data
  }

  return (
    <div className="relative bg-[#060911] text-zinc-100 overflow-hidden">
      {/* ============================================================== */}
      {/* 1. HERO SECTION (MATCHING EXACT USER DESIGN)                   */}
      {/* ============================================================== */}
      <section className="relative min-h-[90vh] flex flex-col justify-between pt-24 sm:pt-28 pb-10 sm:pb-12 px-4 sm:px-6 lg:px-8 bg-audio-grid overflow-hidden border-b border-white/10">
        {/* Subtle Ambient Radial Glows */}
        <div className="absolute top-1/3 left-10 w-96 h-96 bg-sky-500/10 blur-[130px] rounded-full pointer-events-none" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-sky-600/10 blur-[140px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center relative z-10 my-auto">
          {/* Left Column: Headlines & Action Buttons */}
          <div className="lg:col-span-7 flex flex-col gap-5 sm:gap-6 text-left">
            {/* Live Audio Badge Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-[#0a1224]/80 border border-sky-500/40 w-fit backdrop-blur-md shadow-sm">
              <span className="w-2 h-2 rounded-full bg-sky-400 shrink-0" />
              <span className="text-[10px] sm:text-[11px] font-mono font-semibold uppercase tracking-wider text-sky-300">
                Live Audio Production & Engineering
              </span>
            </div>

            {/* Main Headline */}
            <div className="relative">
              <h1 className="text-3xl sm:text-5xl lg:text-[68px] font-black tracking-tight text-white leading-[1.12] sm:leading-[1.08] break-words">
                Professional Sound. <br />
                <span className="text-[#38bdf8]">Powerful Experiences.</span>
              </h1>
              {/* Short Amber Accent Bar under 'Professional Sound' */}
              <div className="w-12 sm:w-14 h-1.5 bg-amber-400 rounded-full mt-3 sm:mt-4" />
            </div>

            {/* Description Paragraph */}
            <p className="text-zinc-300 text-sm sm:text-base lg:text-lg max-w-xl leading-relaxed">
              Premium sound reinforcement, live sound rentals, custom flight cases, and hands-on audio workshops for churches, concerts, and institutions across Nagaland.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-1">
              <Link
                href="/contact"
                className="relative inline-flex items-center justify-center gap-2.5 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full text-sm sm:text-base font-bold text-zinc-950 bg-[#38bdf8] hover:bg-sky-300 shadow-[0_0_25px_rgba(56,189,248,0.35)] transition-all duration-200 active:scale-95 text-center"
              >
                <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-zinc-950" />
                <span>Rent Your Sound Now</span>
              </Link>

              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 sm:py-4 rounded-full text-sm sm:text-base font-semibold text-white bg-zinc-900/80 hover:bg-white/10 border border-white/20 backdrop-blur-md transition-all duration-200 text-center"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* 4 Feature Pills Row */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 pt-1 sm:pt-2">
              <span className="px-3 py-1.5 rounded-full bg-[#0d1424]/90 border border-white/10 text-[11px] sm:text-xs text-zinc-200 flex items-center gap-1.5 sm:gap-2 backdrop-blur-md font-medium">
                <Radio className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <span>Live Sound Rentals</span>
              </span>

              <span className="px-3 py-1.5 rounded-full bg-[#0d1424]/90 border border-white/10 text-[11px] sm:text-xs text-zinc-200 flex items-center gap-1.5 sm:gap-2 backdrop-blur-md font-medium">
                <Church className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <span>Church & Event Audio</span>
              </span>

              <span className="px-3 py-1.5 rounded-full bg-[#0d1424]/90 border border-white/10 text-[11px] sm:text-xs text-zinc-200 flex items-center gap-1.5 sm:gap-2 backdrop-blur-md font-medium">
                <Layers className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <span>Custom Flight Cases</span>
              </span>

              <span className="px-3 py-1.5 rounded-full bg-[#0d1424]/90 border border-white/10 text-[11px] sm:text-xs text-zinc-200 flex items-center gap-1.5 sm:gap-2 backdrop-blur-md font-medium">
                <GraduationCap className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <span>Audio Workshops</span>
              </span>
            </div>
          </div>

          {/* Right Column: Hero Media Showcase (Stage + Console + Callout Badge) */}
          <div className="lg:col-span-5 relative mt-4 lg:mt-0">
            <div className="relative mx-auto max-w-lg lg:max-w-none rounded-[24px] sm:rounded-[32px] border-2 border-sky-400/40 p-2 sm:p-2.5 bg-gradient-to-b from-sky-500/10 via-[#0a0f1d] to-[#060911] shadow-[0_0_40px_rgba(56,189,248,0.15)] backdrop-blur-xl">
              <div className="relative flex flex-col gap-2 rounded-xl sm:rounded-2xl overflow-hidden bg-zinc-950">
                {/* Top Image: Live Concert FOH Production with Pyrotechnics */}
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-lg sm:rounded-t-xl bg-zinc-900">
                  <Image
                    src="/media/hero/foh-concert-pyro-engineer.jpg"
                    alt="UD Sounds live concert FOH audio production and stage pyrotechnics"
                    fill
                    className="object-cover"
                    priority
                    sizes="(max-width: 1024px) 100vw, 550px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

                  {/* Badges in the top left corner */}
                  <div className="absolute top-3 left-3 z-20 flex items-center gap-1.5">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#38bdf8] text-zinc-950 text-[10px] sm:text-[11px] font-bold tracking-tight shadow-sm">
                      FOH Production
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-black/60 backdrop-blur-md text-zinc-300 text-[10px] sm:text-[11px] font-medium border border-white/10">
                      Concert Stage
                    </span>
                  </div>
                </div>

                {/* Floating Callout Card overlapping the stage */}
                <div className="absolute right-2 sm:right-4 top-[35%] sm:top-[38%] z-20 bg-[#090d18]/95 border border-white/15 rounded-lg sm:rounded-xl p-2.5 sm:p-3.5 backdrop-blur-md shadow-2xl border-l-4 border-l-amber-400 text-left max-w-[210px] sm:max-w-[280px]">
                  <h4 className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-white">
                    Ready for your next event?
                  </h4>
                  <p className="text-[9px] sm:text-[11px] text-zinc-300 mt-0.5 leading-snug">
                    Professional audio, from setup to showtime.
                  </p>
                </div>

                {/* Bottom Image: Live Church Worship Band */}
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-b-lg sm:rounded-b-xl bg-zinc-900">
                  <Image
                    src="/media/events/church-worship-live-band.png"
                    alt="UD Sounds church live worship and event sound production"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 550px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* BOTTOM TRUST / VALUE PROPOSITION BAR                           */}
        {/* ============================================================== */}
        <div className="w-full max-w-5xl mx-auto mt-8 sm:mt-12 pt-6 border-t border-white/10 relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-3 items-center gap-3 sm:gap-6 text-center">
            {/* Pillar 1: Crystal-clear audio */}
            <div className="flex items-center justify-center gap-2.5 sm:gap-3 py-1.5 sm:py-0 border-b border-white/5 sm:border-b-0">
              <div className="text-sky-400">
                <svg
                  className="w-5 h-5 sm:w-6 sm:h-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                >
                  <line x1="4" y1="9" x2="4" y2="15" />
                  <line x1="8" y1="6" x2="8" y2="18" />
                  <line x1="12" y1="3" x2="12" y2="21" />
                  <line x1="16" y1="6" x2="16" y2="18" />
                  <line x1="20" y1="9" x2="20" y2="15" />
                </svg>
              </div>
              <span className="text-white font-semibold text-sm sm:text-base">Crystal-clear audio</span>
            </div>

            {/* Pillar 2: Reliable event setup */}
            <div className="flex items-center justify-center gap-2.5 sm:gap-3 sm:border-x sm:border-white/15 px-4 py-1.5 sm:py-0 border-b border-white/5 sm:border-b-0">
              <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6 text-sky-400" />
              <span className="text-white font-semibold text-sm sm:text-base">Reliable event setup</span>
            </div>

            {/* Pillar 3: Churches & concerts */}
            <div className="flex items-center justify-center gap-2.5 sm:gap-3 py-1.5 sm:py-0">
              <Church className="w-5 h-5 sm:w-6 sm:h-6 text-sky-400" />
              <span className="text-white font-semibold text-sm sm:text-base">Churches & concerts</span>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 2. CORE COMMERCIAL SERVICES                                    */}
      {/* ============================================================== */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" id="services">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-10 sm:mb-16">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-sky-400 mb-2">
              <Sliders className="w-4 h-4" />
              <span>Commercial Divisions</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tight">
              Enterprise Audio Services & Solutions
            </h2>
            <p className="text-zinc-400 text-xs sm:text-sm mt-2 max-w-xl">
              Professional audio equipment, certified training, and precision engineering for event organizers, churches, and venues.
            </p>
          </div>

          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-sky-400 hover:text-sky-300 transition-colors shrink-0"
          >
            <span>Detailed Services Directory</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {services.map((service: any) => {
            let featuresList: string[] = [];
            try {
              featuresList = JSON.parse(service.features);
            } catch (e) {
              featuresList = [];
            }

            return (
              <div
                key={service.id}
                className="group relative flex flex-col bg-[#0b101c]/80 border border-white/10 rounded-2xl sm:rounded-3xl overflow-hidden hover:border-sky-500/30 transition-all duration-300 hover:shadow-2xl hover:shadow-sky-500/5"
              >
                <div className="relative aspect-[16/9] w-full bg-zinc-950 overflow-hidden">
                  <Image
                    src={service.imageUrl}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b101c] via-[#0b101c]/40 to-transparent" />
                  <span className="absolute top-3 left-3 sm:top-4 sm:left-4 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md text-[10px] sm:text-[11px] font-mono text-zinc-300 border border-white/10">
                    UD Sounds Official Service
                  </span>
                </div>

                <div className="p-5 sm:p-8 flex flex-col justify-between flex-1 gap-5 sm:gap-6">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-sky-400 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-300 mt-2 leading-relaxed">{service.shortDesc}</p>

                    {featuresList.length > 0 && (
                      <ul className="mt-4 sm:mt-5 space-y-2">
                        {featuresList.slice(0, 4).map((feat, i) => (
                          <li key={i} className="flex items-start gap-2.5 text-xs text-zinc-300">
                            <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="pt-4 sm:pt-5 border-t border-white/5 flex items-center justify-between">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs font-bold text-zinc-950 bg-[#38bdf8] hover:bg-sky-300 transition-all active:scale-95"
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      <span>Request a Quote</span>
                    </Link>

                    <Link
                      href={`/services#${service.slug}`}
                      className="text-xs font-semibold text-zinc-400 hover:text-white transition-colors"
                    >
                      Learn Details &rarr;
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ============================================================== */}
      {/* 3. TECHNICAL SPECIFICATIONS & PRODUCTION CAPABILITIES          */}
      {/* ============================================================== */}
      <section className="py-16 sm:py-24 bg-[#05080e] border-t border-white/10 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-16">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-sky-400 mb-2 block">
              Audio Engineering Rigor
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tight">
              Production Gear & Standards
            </h2>
            <p className="text-zinc-400 text-xs sm:text-sm mt-2 sm:mt-3">
              We deploy industry-proven hardware calibrated for acoustic clarity, stage reliability, and high-dynamic-range musicality.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            <div className="p-6 sm:p-8 rounded-2xl sm:rounded-3xl bg-[#090e1a]/80 border border-white/10 hover:border-sky-500/30 transition-all flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-sky-500/10 border border-sky-500/20 text-sky-400 flex items-center justify-center mb-4 sm:mb-6">
                  <Sliders className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white">Yamaha TF Digital Infrastructure</h3>
                <p className="text-xs text-zinc-300 mt-2 sm:mt-3 leading-relaxed">
                  Featuring TouchFlow Operation, recallable D-PRE preamps, motorized faders, integrated 1-knob COMP/EQ, and direct 34-track live USB board recording.
                </p>
              </div>
              <ul className="mt-5 sm:mt-6 pt-5 sm:pt-6 border-t border-white/5 space-y-2 text-xs text-zinc-400">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                  <span>34-channel multitrack recording capability</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                  <span>Digital snake stage routing & low latency</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                  <span>Custom preset scenes per venue and ensemble</span>
                </li>
              </ul>
            </div>

            <div className="p-6 sm:p-8 rounded-2xl sm:rounded-3xl bg-[#090e1a]/80 border border-white/10 hover:border-amber-500/30 transition-all flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center mb-4 sm:mb-6">
                  <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white">2-Day Church Training Syllabus</h3>
                <p className="text-xs text-zinc-300 mt-2 sm:mt-3 leading-relaxed">
                  A structured training program designed specifically for church sound ministries, choir directors, and technical teams to master live sound.
                </p>
              </div>
              <ul className="mt-5 sm:mt-6 pt-5 sm:pt-6 border-t border-white/5 space-y-2 text-xs text-zinc-400">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>Proper gain staging & headroom management</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>Parametric EQ, compression & feedback kill</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>Monitor mix routing & worship team acoustics</span>
                </li>
              </ul>
            </div>

            <div className="p-6 sm:p-8 rounded-2xl sm:rounded-3xl bg-[#090e1a]/80 border border-white/10 hover:border-emerald-500/30 transition-all flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mb-4 sm:mb-6">
                  <Layers className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white">Heavy-Duty Custom Flight Cases</h3>
                <p className="text-xs text-zinc-300 mt-2 sm:mt-3 leading-relaxed">
                  Precision-built road flight cases manufactured with reinforced aluminum extrusions, ball corners, high-density EVA foam, and shock mounts.
                </p>
              </div>
              <ul className="mt-5 sm:mt-6 pt-5 sm:pt-6 border-t border-white/5 space-y-2 text-xs text-zinc-400">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Custom cutouts for mixers, mics & amps</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Recessed spring-loaded handles & twist latches</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Heavy-duty locking casters for rapid load-in</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 4. SECTORS WE SERVE (COMMERCIAL CLIENT MATRIX)                 */}
      {/* ============================================================== */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-10 sm:mb-16">
          <div>
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-sky-400 mb-2 block">
              Market Segments
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tight">
              Client Sectors We Support
            </h2>
            <p className="text-zinc-400 text-xs sm:text-sm mt-2 max-w-xl">
              From large church golden jubilees to high-energy outdoor concerts and corporate conventions.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <div className="p-5 sm:p-6 rounded-2xl bg-[#090e1a]/70 border border-white/10 hover:border-sky-500/30 transition-all">
            <div className="p-3 w-fit rounded-xl bg-sky-500/10 text-sky-400 mb-4">
              <Church className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white">Churches & Ministries</h3>
            <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
              Golden jubilees, youth conferences, choir performances, and complete sound system upgrades and staff training.
            </p>
          </div>

          <div className="p-5 sm:p-6 rounded-2xl bg-[#090e1a]/70 border border-white/10 hover:border-sky-500/30 transition-all">
            <div className="p-3 w-fit rounded-xl bg-amber-500/10 text-amber-400 mb-4">
              <Music2 className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white">Live Concerts & Festivals</h3>
            <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
              Full-range line arrays, subwoofer arrays, stage monitors, and multi-track audio capture for touring bands and artists.
            </p>
          </div>

          <div className="p-5 sm:p-6 rounded-2xl bg-[#090e1a]/70 border border-white/10 hover:border-sky-500/30 transition-all">
            <div className="p-3 w-fit rounded-xl bg-emerald-500/10 text-emerald-400 mb-4">
              <Building2 className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white">Conferences & Seminars</h3>
            <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
              Crystal-clear speech intelligibility, wireless podium mics, feedback suppression, and multi-room audio distribution.
            </p>
          </div>

          <div className="p-5 sm:p-6 rounded-2xl bg-[#090e1a]/70 border border-white/10 hover:border-sky-500/30 transition-all">
            <div className="p-3 w-fit rounded-xl bg-purple-500/10 text-purple-400 mb-4">
              <Briefcase className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Audio Rental Companies</h3>
            <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
              Custom ATA flight case fabrication, console sub-rentals, and experienced Front of House engineers on contract.
            </p>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 5. VERIFIED DEPLOYMENTS & CASE STUDIES                         */}
      {/* ============================================================== */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-10 sm:mb-16">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-amber-400 mb-2">
              <Award className="w-4 h-4" />
              <span>Proven Track Record</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tight">
              Verified Case Studies
            </h2>
            <p className="text-zinc-400 text-xs sm:text-sm mt-2 max-w-xl">
              Authentic major events, concerts, and workshops delivered across Nagaland.
            </p>
          </div>

          <Link
            href="/about"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-amber-400 hover:text-amber-300 transition-colors shrink-0"
          >
            <span>Learn About UD Sounds</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {projects.map((proj: any) => {
            let highlights: string[] = [];
            try {
              highlights = JSON.parse(proj.highlights);
            } catch (e) {
              highlights = [];
            }

            return (
              <div
                key={proj.id}
                className="bg-[#090e1a]/80 border border-white/10 rounded-2xl overflow-hidden flex flex-col justify-between hover:border-amber-400/30 transition-all"
              >
                <div className="relative aspect-[16/10] w-full bg-zinc-950">
                  <Image
                    src={proj.coverImage}
                    alt={proj.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md text-[10px] font-mono text-amber-400 border border-amber-500/20">
                    {proj.category}
                  </span>
                  <span className="absolute bottom-3 right-3 text-[11px] font-mono text-zinc-300 bg-black/60 px-2 py-0.5 rounded">
                    {proj.eventDate}
                  </span>
                </div>

                <div className="p-6 flex flex-col justify-between flex-1 gap-4">
                  <div>
                    <h3 className="text-base font-bold text-white leading-snug">{proj.title}</h3>
                    <p className="text-xs text-zinc-400 mt-2 line-clamp-3 leading-relaxed">
                      {proj.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/5 flex items-center justify-between text-xs text-zinc-400">
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                      {proj.location}
                    </span>
                    <Link
                      href="/contact"
                      className="text-sky-400 hover:text-sky-300 font-semibold"
                    >
                      Book Similar &rarr;
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ============================================================== */}
      {/* 6. DIRECT BUSINESS QUOTE & BOOKING PORTAL                      */}
      {/* ============================================================== */}
      <section className="py-16 sm:py-24 bg-[#05080e] border-t border-white/10" id="quote-form">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column: Direct Business Enquiry Form */}
            <div className="lg:col-span-7">
              <div className="mb-6 sm:mb-8 text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-xs font-semibold text-sky-400 mb-3">
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>Direct Business Inquiry</span>
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tight">
                  Request a Formal Quotation
                </h2>
                <p className="text-zinc-400 text-xs sm:text-sm mt-2 leading-relaxed">
                  Fill in your event details, gear specifications, or church workshop dates. Our team will review your requirements and follow up with a proposal.
                </p>
              </div>

              <EnquiryForm
                initialService=""
                whatsappNumber={settings?.whatsappNumber}
              />
            </div>

            {/* Right Column: Corporate Highlights & Contact Cards */}
            <div className="lg:col-span-5 flex flex-col gap-6 pt-4 lg:pt-0">
              <div className="p-6 sm:p-8 rounded-2xl sm:rounded-3xl bg-[#090e1a]/90 border border-white/10 text-left">
                <h3 className="text-base sm:text-lg font-bold text-white mb-4">Why Partner With UD Sounds?</h3>
                <ul className="space-y-4 text-xs sm:text-sm text-zinc-300">
                  <li className="flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white block">No Guesswork Acoustics:</strong>
                      Engineered gain staging and tailored speaker positioning for feedback-free coverage.
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white block">Punctual & Disciplined:</strong>
                      Strict load-in schedules and thorough soundchecks before any audience arrives.
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Layers className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white block">Hardware Longevity:</strong>
                      Custom-engineered flight cases designed for real-world touring resilience.
                    </div>
                  </li>
                </ul>
              </div>

              {/* Direct Instagram & Region Contact Card */}
              <div className="p-6 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#090e1a] to-[#05080e] border border-white/10 text-left">
                <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-pink-400 mb-3">
                  Official Communication
                </h4>
                <div className="space-y-3 text-xs sm:text-sm text-zinc-300 mb-6">
                  <div className="flex items-center gap-3">
                    <MapPin className="w-4 h-4 text-sky-400 shrink-0" />
                    <span>Dimapur, Medziphema & Kohima, Nagaland</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Instagram className="w-4 h-4 text-pink-400 shrink-0" />
                    <a
                      href="https://www.instagram.com/ud_sounds/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white hover:text-pink-300 font-semibold underline"
                    >
                      @ud_sounds (Direct Message)
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Rapid quote response for upcoming events</span>
                  </div>
                </div>

                <a
                  href="https://www.instagram.com/ud_sounds/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-xs font-bold text-white bg-gradient-to-r from-pink-600 to-pink-500 hover:from-pink-500 hover:to-pink-400 shadow-lg shadow-pink-500/20 transition-all text-center active:scale-[0.98]"
                >
                  <Instagram className="w-4 h-4" />
                  <span>Connect with @ud_sounds on Instagram</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
