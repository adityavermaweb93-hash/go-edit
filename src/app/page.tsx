import React from "react";
import Link from "next/link";
import Image from "next/image";
import { prisma } from "@/lib/prisma";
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
  PlayCircle,
  ExternalLink,
} from "lucide-react";

export const revalidate = 0; // Dynamic server-rendered from database

export default async function HomePage() {
  const [settings, services, featuredGallery, projects, videos] = await Promise.all([
    prisma.siteSetting.findUnique({ where: { id: "default" } }),
    prisma.service.findMany({
      where: { isPublished: true },
      orderBy: { displayOrder: "asc" },
      take: 4,
    }),
    prisma.galleryItem.findMany({
      where: { isPublished: true },
      orderBy: { displayOrder: "asc" },
      take: 6,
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

  return (
    <div className="relative bg-[#08090d] overflow-hidden">
      {/* ============================================================== */}
      {/* 1. HERO SECTION WITH REAL WORK PHOTOGRAPHY                     */}
      {/* ============================================================== */}
      <section className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-20 px-4 sm:px-6 lg:px-8 bg-audio-grid overflow-hidden">
        {/* Background ambient lighting */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 sm:w-[600px] h-48 sm:h-[300px] bg-sky-500/10 blur-[80px] sm:blur-[130px] rounded-full pointer-events-none" />
        <div className="absolute bottom-10 right-0 w-60 sm:w-[400px] h-40 sm:h-[300px] bg-amber-500/10 blur-[70px] sm:blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
          {/* Left Column: Headlines & CTAs */}
          <div className="lg:col-span-7 flex flex-col gap-6 text-left">
            {/* Live Status Pill */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 w-fit backdrop-blur-md shadow-sm">
              <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
              <span className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
                Official Live Audio & Event Production
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.15] break-words">
              Engineered Sound for <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-sky-200 to-amber-300">
                Concerts, Churches & Live Events.
              </span>
            </h1>

            {/* Concise Verified Description */}
            <p className="text-base sm:text-lg text-zinc-300 max-w-2xl leading-relaxed">
              {settings?.aboutShort ||
                "UD Sounds provides tour-grade sound system rentals, heavy-duty custom flight cases, and 2-Day Church Sound System Management Workshops across Dimapur, Medziphema, and Kohima, Nagaland."}
            </p>

            {/* Verified Services Badges from Instagram */}
            <div className="flex flex-wrap items-center gap-2 pt-1 text-xs text-zinc-400 font-mono">
              <span className="px-3 py-1.5 rounded-lg bg-zinc-900 border border-white/10 text-zinc-200 flex items-center gap-1.5">
                <Radio className="w-3.5 h-3.5 text-sky-400" />
                Sound System Rental
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-zinc-900 border border-white/10 text-zinc-200 flex items-center gap-1.5">
                <GraduationCap className="w-3.5 h-3.5 text-amber-400" />
                Church Sound Workshops
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-zinc-900 border border-white/10 text-zinc-200 flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-sky-400" />
                Custom Flight Cases
              </span>
            </div>

            {/* Primary & Secondary Call to Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
              <Link
                href="/contact"
                className="relative inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-base font-bold text-zinc-950 bg-gradient-to-r from-sky-400 via-sky-300 to-sky-200 hover:from-sky-300 hover:to-sky-100 shadow-[0_0_25px_rgba(56,189,248,0.35)] transition-all duration-200 active:scale-95 text-center"
              >
                <Volume2 className="w-5 h-5" />
                <span>Get a Quote</span>
              </Link>

              <Link
                href="/gallery"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-base font-semibold text-white bg-white/5 hover:bg-white/10 border border-white/15 backdrop-blur-md transition-all duration-200 text-center"
              >
                <span>Explore Our Work</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Column: Featured Genuine Photograph with Hardware Frame */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none rounded-3xl p-2 bg-gradient-to-b from-white/15 to-white/5 border border-white/15 shadow-2xl backdrop-blur-xl">
              {/* Rack Screws */}
              <div className="flex items-center justify-between px-3 py-1.5 border-b border-white/10 mb-2">
                <div className="flex items-center gap-1.5">
                  <span className="rack-screw" />
                  <span className="rack-screw" />
                </div>
                <span className="text-[10px] font-mono tracking-widest uppercase text-zinc-400">
                  Town Baptist Jubilee FOH
                </span>
                <div className="flex items-center gap-1.5">
                  <span className="rack-screw" />
                  <span className="rack-screw" />
                </div>
              </div>

              {/* Genuine Hero Image */}
              <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden bg-zinc-950">
                <Image
                  src="/media/gallery/town-baptist-youth-golden-jubilee.jpg"
                  alt="UD Sounds live concert stage sound setup at Town Baptist Church Youth Golden Jubilee Concert"
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 100vw, 500px"
                />

                {/* Bottom glass badge */}
                <div className="absolute inset-x-3 bottom-3 p-4 rounded-xl bg-black/75 backdrop-blur-md border border-white/15 text-left">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-sky-400">
                      Live Project
                    </span>
                    <span className="text-[10px] font-mono text-zinc-400">January 2026</span>
                  </div>
                  <h3 className="text-sm font-bold text-white leading-snug">
                    Town Baptist Church Youth Golden Jubilee
                  </h3>
                  <p className="text-xs text-zinc-300 mt-0.5 line-clamp-1">
                    Sound reinforcement with Frequency Hub & FOH Petekhrieliemets
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 2. CORE PILLARS / HIGHLIGHTS (VERIFIED FROM INSTAGRAM)         */}
      {/* ============================================================== */}
      <section className="py-14 border-y border-white/10 bg-zinc-950/60 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-start gap-4 p-5 rounded-2xl bg-zinc-900/40 border border-white/5">
              <div className="p-3 rounded-xl bg-sky-500/10 text-sky-400 border border-sky-500/20 shrink-0">
                <Radio className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-base font-bold text-white">1. Sound System Rental</h4>
                <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                  Tuned PA systems, high-headroom subwoofers, line arrays, and digital console FOH mixing for concerts, weddings, and jubilees.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-5 rounded-2xl bg-zinc-900/40 border border-white/5">
              <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20 shrink-0">
                <Layers className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-base font-bold text-white">2. Sound Systems & Flight Cases</h4>
                <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                  Sales of pro audio equipment, digital mixers, and rugged custom aluminum flight cases built to withstand rough road transit.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-5 rounded-2xl bg-zinc-900/40 border border-white/5">
              <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shrink-0">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-base font-bold text-white">3. Church Audio Workshops</h4>
                <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                  Practical 2-day hands-on Sound System Management workshops empowering church sound volunteers, choir leads, and technicians.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 3. FEATURED SERVICES SECTION                                   */}
      {/* ============================================================== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-sky-400 mb-2">
              <Sliders className="w-4 h-4" />
              <span>What We Deliver</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              Professional Audio Services
            </h2>
            <p className="text-zinc-400 text-sm mt-2 max-w-xl">
              Authentic capabilities sourced directly from verified field operations, concert stagings, and church workshops in Nagaland.
            </p>
          </div>

          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-sky-400 hover:text-sky-300 transition-colors shrink-0"
          >
            <span>View All Services & Features</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service) => {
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
                        {featuresList.slice(0, 3).map((feat, i) => (
                          <li key={i} className="flex items-start gap-2.5 text-xs text-zinc-400">
                            <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="pt-5 border-t border-white/5 flex items-center justify-between">
                    <Link
                      href={`/contact?service=${encodeURIComponent(service.title)}`}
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
      {/* 4. RECENT PROJECTS / CASE STUDIES                              */}
      {/* ============================================================== */}
      <section className="py-24 bg-zinc-950 border-t border-white/10 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-amber-400 mb-2">
                <Music2 className="w-4 h-4" />
                <span>Field Work & Staging</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                Verified Projects & Workshops
              </h2>
              <p className="text-zinc-400 text-sm mt-2 max-w-xl">
                Actual events, church jubilees, and regional training clinics documented on Instagram.
              </p>
            </div>

            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 text-sm font-semibold text-amber-400 hover:text-amber-300 transition-colors shrink-0"
            >
              <span>Explore Gallery</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {projects.map((proj) => {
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
                  <div className="relative aspect-[4/3] w-full bg-zinc-950">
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
                      <span>{proj.location}</span>
                      <Link
                        href={`/contact?service=${encodeURIComponent(proj.title)}`}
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
        </div>
      </section>

      {/* ============================================================== */}
      {/* 5. SELECTED GENUINE GALLERY PREVIEW                            */}
      {/* ============================================================== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-sky-400 mb-2 block">
            Visual Proof of Authenticity
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Original Event & Gear Gallery
          </h2>
          <p className="text-zinc-400 text-sm mt-3">
            Photographs taken during actual sound reinforcement deployments, mixer routing, and church workshops.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {featuredGallery.map((item) => (
            <Link
              key={item.id}
              href="/gallery"
              className="group relative aspect-square rounded-2xl overflow-hidden bg-zinc-950 border border-white/10 hover:border-sky-500/40 transition-all duration-300"
            >
              <Image
                src={item.imageUrl}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4 flex flex-col justify-end text-left">
                <span className="text-[10px] font-bold uppercase tracking-wider text-sky-400">
                  {item.category.replace("-", " ")}
                </span>
                <p className="text-xs font-bold text-white line-clamp-2 mt-0.5">{item.title}</p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white bg-white/5 hover:bg-white/10 border border-white/15 transition-all"
          >
            <span>Open Complete Gallery with Fullscreen Lightbox</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 6. SHORT ABOUT & REGIONAL PRESENCE                             */}
      {/* ============================================================== */}
      <section className="py-20 bg-zinc-950 border-t border-white/10 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 relative">
              <div className="relative aspect-square w-full rounded-3xl overflow-hidden border border-white/15 shadow-2xl">
                <Image
                  src="/media/gallery/medziphema-sound-workshop.jpg"
                  alt="Sound system management workshop conducted by UD Sounds"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 500px"
                />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-6 text-left">
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-sky-400">
                About UD Sounds
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                Empowering Live Sound Excellence in Nagaland
              </h2>
              <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                {settings?.aboutStory ||
                  "UD Sounds is dedicated to elevating live sound reinforcement and church audio management throughout Dimapur, Medziphema, Kohima, and the broader Northeast region. From deploying multi-thousand-watt speaker configurations at youth golden jubilee concerts to empowering church tech ministries through hands-on console management workshops, we combine pro audio engineering with dependable hardware and custom flight cases."}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-zinc-900/60 border border-white/5">
                  <span className="text-sky-400 font-mono text-xl font-bold">Yamaha TF</span>
                  <p className="text-xs text-zinc-400 mt-1">Digital Mixing Console Mastery</p>
                </div>
                <div className="p-4 rounded-xl bg-zinc-900/60 border border-white/5">
                  <span className="text-amber-400 font-mono text-xl font-bold">2-Day</span>
                  <p className="text-xs text-zinc-400 mt-1">Church Audio Workshops</p>
                </div>
                <div className="p-4 rounded-xl bg-zinc-900/60 border border-white/5">
                  <span className="text-emerald-400 font-mono text-xl font-bold">Nagaland</span>
                  <p className="text-xs text-zinc-400 mt-1">Dimapur, Medziphema & Kohima</p>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-sky-400 hover:text-sky-300 transition-colors"
                >
                  <span>Read Full Brand & Business Story</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 7. CONTACT & BOOKING CTA BANNER                                */}
      {/* ============================================================== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="relative rounded-3xl p-8 sm:p-14 bg-gradient-to-r from-zinc-900 via-zinc-900/90 to-zinc-950 border border-sky-500/20 shadow-2xl overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-xl text-left">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-sky-400 mb-2 block">
              Plan Your Next Event or Workshop
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
              Ready for Crystal-Clear Sound?
            </h2>
            <p className="text-zinc-300 text-sm mt-3 leading-relaxed">
              Contact UD Sounds today to reserve sound system rentals, inquire about custom flight case fabrication, or schedule a 2-day workshop for your church audio team.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0 w-full sm:w-auto">
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-sm font-bold text-zinc-950 bg-gradient-to-r from-sky-400 to-sky-300 hover:from-sky-300 hover:to-sky-200 shadow-[0_0_25px_rgba(56,189,248,0.35)] transition-all active:scale-95 text-center"
            >
              <Volume2 className="w-4 h-4" />
              <span>Get a Custom Quote</span>
            </Link>

            <a
              href="https://www.instagram.com/ud_sounds/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full text-sm font-semibold text-pink-300 bg-pink-500/10 hover:bg-pink-500/20 border border-pink-500/20 transition-all text-center"
            >
              <Instagram className="w-4 h-4" />
              <span>DM on Instagram</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
