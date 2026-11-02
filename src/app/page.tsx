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
  Volume2,
  Calendar,
  Layers,
  GraduationCap,
  ArrowRight,
  ShieldCheck,
  Instagram,
  Sparkles,
  Music2,
  Radio,
  Sliders,
  CheckCircle2,
  Cpu,
  Wrench,
  Building2,
  Church,
  Mic2,
  Briefcase,
  ChevronRight,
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
    <div className="relative bg-[#08090d] text-zinc-100 overflow-hidden">
      {/* ============================================================== */}
      {/* 1. B2B COMMERCIAL HERO SECTION                                  */}
      {/* ============================================================== */}
      <section className="relative min-h-[90vh] flex items-center justify-center pt-28 pb-20 px-4 sm:px-6 lg:px-8 bg-audio-grid overflow-hidden border-b border-white/10">
        {/* Subtle Ambient Glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 sm:w-[650px] h-48 sm:h-[350px] bg-sky-500/10 blur-[100px] sm:blur-[140px] rounded-full pointer-events-none" />
        <div className="absolute bottom-10 right-0 w-64 sm:w-[450px] h-40 sm:h-[300px] bg-amber-500/10 blur-[80px] sm:blur-[130px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
          {/* Left Column: Commercial Value Proposition */}
          <div className="lg:col-span-7 flex flex-col gap-6 text-left">
            {/* Business Status Pill */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/25 w-fit backdrop-blur-md shadow-sm">
              <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
              <span className="text-xs font-semibold uppercase tracking-wider text-sky-300">
                Live Audio Production & Engineering Firm
              </span>
            </div>

            {/* Business Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.12]">
              Tour-Grade Sound Systems, <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-sky-200 to-amber-300">
                Custom Flight Cases & Workshops.
              </span>
            </h1>

            {/* Clear Business Description */}
            <p className="text-base sm:text-lg text-zinc-300 max-w-2xl leading-relaxed">
              {settings?.aboutShort ||
                "UD Sounds delivers high-performance sound system rentals, precision FOH live mixing, heavy-duty custom flight cases, and specialized 2-Day Church Sound System Management Workshops across Dimapur, Medziphema, Kohima, and Nagaland."}
            </p>

            {/* Core Capability Tags */}
            <div className="flex flex-wrap items-center gap-2 pt-1 text-xs text-zinc-300 font-mono">
              <span className="px-3 py-1.5 rounded-lg bg-zinc-900/90 border border-white/10 flex items-center gap-1.5">
                <Radio className="w-3.5 h-3.5 text-sky-400" />
                Live Sound Rentals
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-zinc-900/90 border border-white/10 flex items-center gap-1.5">
                <GraduationCap className="w-3.5 h-3.5 text-amber-400" />
                2-Day Church Workshops
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-zinc-900/90 border border-white/10 flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-sky-400" />
                Custom Flight Cases
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-zinc-900/90 border border-white/10 flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5 text-emerald-400" />
                Yamaha TF Digital Mixing
              </span>
            </div>

            {/* Primary Business CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-3">
              <Link
                href="#quote-form"
                className="relative inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-base font-bold text-zinc-950 bg-gradient-to-r from-sky-400 via-sky-300 to-sky-200 hover:from-sky-300 hover:to-sky-100 shadow-[0_0_25px_rgba(56,189,248,0.35)] transition-all duration-200 active:scale-95 text-center"
              >
                <Volume2 className="w-5 h-5" />
                <span>Request a Commercial Quote</span>
              </Link>

              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-base font-semibold text-white bg-white/5 hover:bg-white/10 border border-white/15 backdrop-blur-md transition-all duration-200 text-center"
              >
                <span>View Full Services & Specs</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Column: Genuine Production Staging Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none rounded-3xl p-2.5 bg-gradient-to-b from-white/15 to-white/5 border border-white/15 shadow-2xl backdrop-blur-xl">
              {/* Rack Screws Header */}
              <div className="flex items-center justify-between px-3 py-1.5 border-b border-white/10 mb-2">
                <div className="flex items-center gap-1.5">
                  <span className="rack-screw" />
                  <span className="rack-screw" />
                </div>
                <span className="text-[10px] font-mono tracking-widest uppercase text-sky-400">
                  Verified FOH Staging Console
                </span>
                <div className="flex items-center gap-1.5">
                  <span className="rack-screw" />
                  <span className="rack-screw" />
                </div>
              </div>

              {/* Verified Production Photograph */}
              <div className="relative aspect-[4/3] sm:aspect-[3/4] w-full rounded-2xl overflow-hidden bg-zinc-950">
                <Image
                  src="/media/gallery/town-baptist-youth-golden-jubilee.jpg"
                  alt="UD Sounds live concert sound setup at Town Baptist Church Youth Golden Jubilee Concert"
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 100vw, 500px"
                />

                {/* Bottom Enterprise Badge */}
                <div className="absolute inset-x-3 bottom-3 p-4 rounded-xl bg-black/80 backdrop-blur-md border border-white/15 text-left">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-sky-400">
                      Major Concert Staging
                    </span>
                    <span className="text-[10px] font-mono text-zinc-400">January 2026</span>
                  </div>
                  <h3 className="text-sm font-bold text-white leading-snug">
                    Town Baptist Church Youth Golden Jubilee
                  </h3>
                  <p className="text-xs text-zinc-300 mt-0.5 line-clamp-1">
                    Turnkey sound reinforcement with Frequency Hub & FOH Petekhrieliemets
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 2. BUSINESS VALUE METRICS BAR                                   */}
      {/* ============================================================== */}
      <section className="py-12 bg-zinc-950/90 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
            <div className="p-5 rounded-2xl bg-zinc-900/40 border border-white/5 flex flex-col justify-between">
              <span className="text-2xl sm:text-3xl font-black text-sky-400 font-mono">Yamaha TF</span>
              <h4 className="text-sm font-bold text-white mt-1">Digital Console Suite</h4>
              <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                Tour-standard digital mixing with precision preamps and direct multitrack recording.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-zinc-900/40 border border-white/5 flex flex-col justify-between">
              <span className="text-2xl sm:text-3xl font-black text-amber-400 font-mono">2-Day</span>
              <h4 className="text-sm font-bold text-white mt-1">Certified Workshops</h4>
              <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                Hands-on acoustic and console management training for church audio teams and volunteers.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-zinc-900/40 border border-white/5 flex flex-col justify-between">
              <span className="text-2xl sm:text-3xl font-black text-emerald-400 font-mono">ATA Spec</span>
              <h4 className="text-sm font-bold text-white mt-1">Custom Flight Cases</h4>
              <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                Heavy-duty aluminum extrusion road cases custom fabricated for gear longevity.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-zinc-900/40 border border-white/5 flex flex-col justify-between">
              <span className="text-2xl sm:text-3xl font-black text-pink-400 font-mono">100% Live</span>
              <h4 className="text-sm font-bold text-white mt-1">FOH Sound Engineering</h4>
              <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                Dedicated audio engineering, stage line monitoring, and clean frequency tuning.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 3. CORE COMMERCIAL DIVISIONS & SERVICES                        */}
      {/* ============================================================== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" id="services">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-sky-400 mb-2">
              <Sliders className="w-4 h-4" />
              <span>Commercial Divisions</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              Enterprise Audio Services & Solutions
            </h2>
            <p className="text-zinc-400 text-sm mt-2 max-w-xl">
              Professional audio equipment, certified training, and precision engineering for event organizers, churches, and venues.
            </p>
          </div>

          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-sky-400 hover:text-sky-300 transition-colors shrink-0"
          >
            <span>Detailed Services Directory</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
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
                className="group relative flex flex-col bg-zinc-900/50 border border-white/10 rounded-3xl overflow-hidden hover:border-sky-500/30 transition-all duration-300 hover:shadow-2xl hover:shadow-sky-500/5"
              >
                <div className="relative aspect-[16/9] w-full bg-zinc-950 overflow-hidden">
                  <Image
                    src={service.imageUrl}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md text-[11px] font-mono text-zinc-300 border border-white/10">
                    UD Sounds Official Service
                  </span>
                </div>

                <div className="p-8 flex flex-col justify-between flex-1 gap-6">
                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-sky-400 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-sm text-zinc-300 mt-2 leading-relaxed">{service.shortDesc}</p>

                    {featuresList.length > 0 && (
                      <ul className="mt-5 space-y-2">
                        {featuresList.slice(0, 4).map((feat, i) => (
                          <li key={i} className="flex items-start gap-2.5 text-xs text-zinc-300">
                            <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="pt-5 border-t border-white/5 flex items-center justify-between">
                    <Link
                      href={`#quote-form`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold text-zinc-950 bg-sky-400 hover:bg-sky-300 transition-all"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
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
      {/* 4. TECHNICAL SPECIFICATIONS & PRODUCTION CAPABILITIES          */}
      {/* ============================================================== */}
      <section className="py-24 bg-zinc-950 border-t border-white/10 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-sky-400 mb-2 block">
              Audio Engineering Rigor
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              Production Gear & Standards
            </h2>
            <p className="text-zinc-400 text-sm mt-3">
              We deploy industry-proven hardware calibrated for acoustic clarity, stage reliability, and high-dynamic-range musicality.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl bg-zinc-900/40 border border-white/10 hover:border-sky-500/30 transition-all flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-sky-500/10 border border-sky-500/20 text-sky-400 flex items-center justify-center mb-6">
                  <Sliders className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white">Yamaha TF Digital Infrastructure</h3>
                <p className="text-xs text-zinc-300 mt-3 leading-relaxed">
                  Featuring TouchFlow Operation, recallable D-PRE preamps, motorized faders, integrated 1-knob COMP/EQ, and direct 34-track live USB board recording.
                </p>
              </div>
              <ul className="mt-6 pt-6 border-t border-white/5 space-y-2 text-xs text-zinc-400">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-sky-400" />
                  <span>34-channel multitrack recording capability</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-sky-400" />
                  <span>Digital snake stage routing & low latency</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-sky-400" />
                  <span>Custom preset scenes per venue and ensemble</span>
                </li>
              </ul>
            </div>

            <div className="p-8 rounded-3xl bg-zinc-900/40 border border-white/10 hover:border-amber-500/30 transition-all flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center mb-6">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white">2-Day Church Training Syllabus</h3>
                <p className="text-xs text-zinc-300 mt-3 leading-relaxed">
                  A structured training program designed specifically for church sound ministries, choir directors, and technical teams to master live sound.
                </p>
              </div>
              <ul className="mt-6 pt-6 border-t border-white/5 space-y-2 text-xs text-zinc-400">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
                  <span>Proper gain staging & headroom management</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
                  <span>Parametric EQ, compression & feedback kill</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
                  <span>Monitor mix routing & worship team acoustics</span>
                </li>
              </ul>
            </div>

            <div className="p-8 rounded-3xl bg-zinc-900/40 border border-white/10 hover:border-emerald-500/30 transition-all flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mb-6">
                  <Layers className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white">Heavy-Duty Custom Flight Cases</h3>
                <p className="text-xs text-zinc-300 mt-3 leading-relaxed">
                  Precision-built road flight cases manufactured with reinforced aluminum extrusions, ball corners, high-density EVA foam, and shock mounts.
                </p>
              </div>
              <ul className="mt-6 pt-6 border-t border-white/5 space-y-2 text-xs text-zinc-400">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Custom cutouts for mixers, mics & amps</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Recessed spring-loaded handles & twist latches</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Heavy-duty locking casters for rapid load-in</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 5. SECTORS WE SERVE (COMMERCIAL CLIENT MATRIX)                 */}
      {/* ============================================================== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-sky-400 mb-2 block">
              Market Segments
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              Client Sectors We Support
            </h2>
            <p className="text-zinc-400 text-sm mt-2 max-w-xl">
              From large church golden jubilees to high-energy outdoor concerts and corporate conventions.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-6 rounded-2xl bg-zinc-900/50 border border-white/10 hover:border-sky-500/30 transition-all">
            <div className="p-3 w-fit rounded-xl bg-sky-500/10 text-sky-400 mb-4">
              <Church className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Churches & Ministries</h3>
            <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
              Golden jubilees, youth conferences, choir performances, and complete sound system upgrades and staff training.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-zinc-900/50 border border-white/10 hover:border-sky-500/30 transition-all">
            <div className="p-3 w-fit rounded-xl bg-amber-500/10 text-amber-400 mb-4">
              <Music2 className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Live Concerts & Festivals</h3>
            <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
              Full-range line arrays, subwoofer arrays, stage monitors, and multi-track audio capture for touring bands and artists.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-zinc-900/50 border border-white/10 hover:border-sky-500/30 transition-all">
            <div className="p-3 w-fit rounded-xl bg-emerald-500/10 text-emerald-400 mb-4">
              <Building2 className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Conferences & Seminars</h3>
            <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
              Crystal-clear speech intelligibility, wireless podium mics, feedback suppression, and multi-room audio distribution.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-zinc-900/50 border border-white/10 hover:border-sky-500/30 transition-all">
            <div className="p-3 w-fit rounded-xl bg-purple-500/10 text-purple-400 mb-4">
              <Briefcase className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Audio Rental Companies</h3>
            <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
              Custom ATA flight case fabrication, console sub-rentals, and experienced Front of House engineers on contract.
            </p>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 6. HOW WE WORK (BUSINESS 4-STEP WORKFLOW)                       */}
      {/* ============================================================== */}
      <section className="py-20 bg-zinc-950 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-sky-400 mb-2 block">
              Operational Reliability
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              Our 4-Step Engineering Process
            </h2>
            <p className="text-zinc-400 text-sm mt-3">
              Every deployment follows strict engineering protocols to guarantee flawless live audio performance.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            <div className="flex flex-col gap-3 p-6 rounded-2xl bg-zinc-900/40 border border-white/5 relative">
              <span className="text-3xl font-black text-sky-400/30 font-mono">01</span>
              <h4 className="text-base font-bold text-white">Acoustic Assessment</h4>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Venue room analysis, audience seating geometry, and reverberation evaluation to select ideal speaker coverage.
              </p>
            </div>

            <div className="flex flex-col gap-3 p-6 rounded-2xl bg-zinc-900/40 border border-white/5 relative">
              <span className="text-3xl font-black text-amber-400/30 font-mono">02</span>
              <h4 className="text-base font-bold text-white">System Specification</h4>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Selecting console channel counts (Yamaha TF), stage mic plots, power amp headroom, and monitor routing.
              </p>
            </div>

            <div className="flex flex-col gap-3 p-6 rounded-2xl bg-zinc-900/40 border border-white/5 relative">
              <span className="text-3xl font-black text-emerald-400/30 font-mono">03</span>
              <h4 className="text-base font-bold text-white">Rigging & Soundcheck</h4>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Punctual load-in, cable dressing, wireless RF coordination, pink-noise tuning, and complete artist line checks.
              </p>
            </div>

            <div className="flex flex-col gap-3 p-6 rounded-2xl bg-zinc-900/40 border border-white/5 relative">
              <span className="text-3xl font-black text-purple-400/30 font-mono">04</span>
              <h4 className="text-base font-bold text-white">Live Show Engineering</h4>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Active real-time mixing, monitor dynamics control, feedback elimination, and raw multitrack board mix archiving.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 7. VERIFIED DEPLOYMENTS & CASE STUDIES                         */}
      {/* ============================================================== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-amber-400 mb-2">
              <Award className="w-4 h-4" />
              <span>Proven Track Record</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              Verified Case Studies
            </h2>
            <p className="text-zinc-400 text-sm mt-2 max-w-xl">
              Authentic major events, concerts, and workshops delivered across Nagaland.
            </p>
          </div>

          <Link
            href="/about"
            className="inline-flex items-center gap-2 text-sm font-semibold text-amber-400 hover:text-amber-300 transition-colors shrink-0"
          >
            <span>Learn About UD Sounds</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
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
                className="bg-zinc-900/40 border border-white/10 rounded-2xl overflow-hidden flex flex-col justify-between hover:border-amber-400/30 transition-all"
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
                      href={`#quote-form`}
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
      {/* 8. DIRECT BUSINESS QUOTE & BOOKING PORTAL                      */}
      {/* ============================================================== */}
      <section className="py-24 bg-zinc-950 border-t border-white/10" id="quote-form">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Direct Business Enquiry Form */}
            <div className="lg:col-span-7">
              <div className="mb-8 text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-xs font-semibold text-sky-400 mb-3">
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>Direct Business Inquiry</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                  Request a Formal Quotation
                </h2>
                <p className="text-zinc-400 text-sm mt-2 leading-relaxed">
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
              <div className="p-8 rounded-3xl bg-zinc-900/60 border border-white/10 text-left">
                <h3 className="text-lg font-bold text-white mb-4">Why Partner With UD Sounds?</h3>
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
              <div className="p-8 rounded-3xl bg-gradient-to-br from-zinc-900 to-zinc-950 border border-white/10 text-left">
                <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-pink-400 mb-3">
                  Official Communication
                </h4>
                <div className="space-y-3 text-sm text-zinc-300 mb-6">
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
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-xs font-bold text-white bg-gradient-to-r from-pink-600 to-pink-500 hover:from-pink-500 hover:to-pink-400 shadow-lg shadow-pink-500/20 transition-all text-center"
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
