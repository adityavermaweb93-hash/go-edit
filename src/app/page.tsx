import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  getSiteDatabase,
  getEquipmentList,
  getTestimonials,
  getFaqs,
} from "@/lib/contentStore";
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
  HelpCircle,
  Quote,
  Star,
  MessageCircle,
} from "lucide-react";

export const metadata: Metadata = {
  title: "UD Sounds | Professional Sound System Rental & Church Audio Workshops",
  description:
    "Official website for UD Sounds. Premier live sound reinforcement, concert audio rentals, custom flight cases, and specialized 2-Day Church Sound System Management Workshops across Dimapur, Medziphema, Kohima, and Nagaland.",
  alternates: {
    canonical: "/",
  },
};

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function HomePage() {
  const [db, equipment, testimonials, faqs] = await Promise.all([
    getSiteDatabase(),
    getEquipmentList({ featuredOnly: true }),
    getTestimonials(),
    getFaqs(),
  ]);

  const settings = db.settings;
  const services = db.services.filter((s) => s.isPublished).sort((a, b) => a.displayOrder - b.displayOrder);
  const projects = db.projects.filter((p) => p.isPublished).sort((a, b) => a.displayOrder - b.displayOrder);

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
                {settings?.tagline || "Tour-Grade Sound System Rentals & Church Audio Workshops in Nagaland"}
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
              {settings?.aboutShort ||
                "Premium live sound reinforcement, concert rentals, custom touring flight cases, and hands-on audio workshops for churches and events across Nagaland."}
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
                <span>Explore Our Services</span>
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
                {settings?.city || "Medziphema"}, Nagaland
              </span>
              <a
                href="#jam-room"
                data-jam-room="true"
                className="px-3 py-1 rounded-full bg-amber-50 border border-amber-300 text-amber-950 font-bold flex items-center gap-1.5 hover:bg-amber-100 transition-colors cursor-pointer"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse" />
                The Jam Room (New Launch)
              </a>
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
      {/* NEW LAUNCH SPOTLIGHT: THE JAM ROOM BY UD SOUNDS                 */}
      {/* ============================================================== */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto -mt-6 sm:-mt-8 mb-4 sm:mb-8 relative z-20">
        <div className="rounded-2xl sm:rounded-3xl bg-gradient-to-r from-zinc-950 via-zinc-900 to-zinc-950 text-white p-6 sm:p-8 md:p-10 border border-amber-500/30 shadow-2xl overflow-hidden relative">
          <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10 text-left">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/40 text-amber-400 text-xs font-bold uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                <span>Newly Launched Studio in Dimapur</span>
              </div>

              <div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tight uppercase">
                  THE <span className="text-red-500">JAM ROOM</span> BY UD SOUNDS
                </h2>
                <p className="text-amber-400 font-semibold text-xs sm:text-sm mt-1">
                  Rehearse • Record • Perform — Feel the Sound... Live the Experience...
                </p>
              </div>

              <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed max-w-xl">
                State-of-the-art acoustic rehearsal & recording facility in Kuda Village equipped with Pearl acoustic drum kit, Yamaha digital console, pro dynamic & condenser microphones, and acoustic soundproofing.
              </p>

              <div className="flex flex-wrap items-center gap-y-2 gap-x-4 text-xs text-zinc-300 pt-1">
                <span className="flex items-center gap-1.5 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  Premium Sound Equipment
                </span>
                <span className="flex items-center gap-1.5 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  Professional Mic Setup
                </span>
                <span className="flex items-center gap-1.5 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  Private Sound Room
                </span>
                <span className="flex items-center gap-1.5 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  Bands, Choirs & Groups
                </span>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <a
                  href="#jam-room"
                  data-jam-room="true"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-bold text-zinc-950 bg-amber-400 hover:bg-amber-300 shadow-md transition-all active:scale-95 text-center cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Open Jam Room Pop-up & Details</span>
                </a>

                <a
                  href="https://wa.me/919436012345?text=Hi%20UD%20Sounds!%20I%20am%20interested%20in%20booking%20a%20slot%20at%20THE%20JAM%20ROOM%20(Kuda%20Village)."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-500 shadow-sm transition-all text-center"
                >
                  <MessageCircle className="w-4 h-4 fill-white text-emerald-600" />
                  <span>Book via WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col items-center justify-center">
              <a
                href="#jam-room"
                data-jam-room="true"
                className="relative w-full max-w-sm aspect-[4/5] rounded-2xl overflow-hidden border-2 border-amber-500/40 shadow-2xl group cursor-pointer block"
              >
                <Image
                  src="/media/jam-room/the-jam-room-poster.jpg"
                  alt="The Jam Room by UD Sounds Official Launch Poster"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 1024px) 100vw, 400px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent flex items-end p-4">
                  <span className="text-xs font-bold text-amber-400 flex items-center gap-1.5 group-hover:translate-x-1 transition-transform">
                    <span>Click to view launch poster & details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 2. CORE SERVICES (4 SHORT, PUNCHY CARDS)                       */}
      {/* ============================================================== */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" id="services">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-14 text-left">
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

        {/* Dynamic Services Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.slice(0, 4).map((srv, idx) => (
            <div
              key={srv.id || idx}
              className="rounded-2xl bg-zinc-50 border border-zinc-200/90 shadow-xs flex flex-col justify-between hover:border-zinc-300 hover:shadow-md transition-all overflow-hidden group text-left"
            >
              <div className="relative aspect-[16/10] w-full bg-zinc-900 overflow-hidden">
                <Image
                  src={srv.imageUrl || "/media/gallery/pro-audio-live-sound-rig.jpg"}
                  alt={srv.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full bg-black/75 backdrop-blur-md text-[10px] font-mono text-white border border-white/10">
                  {idx === 0
                    ? "Live Rental"
                    : idx === 1
                    ? "2-Day Clinic"
                    : idx === 2
                    ? "Road Cases"
                    : "FOH Mixing"}
                </span>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-bold text-zinc-950">{srv.title}</h3>
                  <p className="text-xs text-zinc-600 mt-2 leading-relaxed line-clamp-3">
                    {srv.shortDesc}
                  </p>
                </div>
                <div className="pt-4 mt-4 border-t border-zinc-200">
                  <Link
                    href={
                      idx === 0
                        ? "/services/sound-system-rental"
                        : idx === 1
                        ? "/services/church-audio-workshops"
                        : idx === 2
                        ? "/services/custom-flight-cases"
                        : "/services/foh-audio-engineering"
                    }
                    className="text-xs font-semibold text-zinc-950 hover:text-amber-600 flex items-center gap-1"
                  >
                    <span>Rental Details</span>
                    <span>&rarr;</span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================== */}
      {/* 3. EQUIPMENT HIGHLIGHTS (NEW SECTION)                          */}
      {/* ============================================================== */}
      <section className="py-16 sm:py-20 bg-zinc-50 border-t border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-amber-600 mb-2">
                <Radio className="w-4 h-4" />
                <span>Tour-Grade Hardware</span>
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-zinc-950 tracking-tight">
                Equipment Highlights
              </h2>
              <p className="text-zinc-600 text-xs sm:text-sm mt-1.5 max-w-xl">
                Bench-tested digital mixing consoles, concert subwoofers, and custom touring flight cases.
              </p>
            </div>

            <Link
              href="/equipment"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-950 hover:text-amber-600 transition-colors shrink-0"
            >
              <span>Explore Full Catalogue</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {equipment.slice(0, 4).map((item) => (
              <Link
                key={item.id}
                href={`/equipment/${item.slug}`}
                className="group rounded-2xl bg-white border border-zinc-200 overflow-hidden shadow-xs hover:shadow-md hover:border-zinc-300 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full bg-zinc-900">
                    <Image
                      src={item.mainImage}
                      alt={item.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full bg-black/75 backdrop-blur-md text-[10px] font-mono text-white">
                      {item.brand}
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="text-sm font-bold text-zinc-950 line-clamp-1 group-hover:text-amber-600 transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-xs text-zinc-600 mt-1.5 line-clamp-2">{item.description}</p>
                  </div>
                </div>
                <div className="p-5 pt-0">
                  <div className="pt-3 border-t border-zinc-100 flex items-center justify-between text-xs font-semibold text-zinc-900 group-hover:text-amber-600">
                    <span>Specs</span>
                    <span>&rarr;</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 4. WHY CHOOSE UD SOUNDS (NEW SECTION)                          */}
      {/* ============================================================== */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-left">
        <div className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-amber-600 mb-2">
            <ShieldCheck className="w-4 h-4" />
            <span>Proven Reliability</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-zinc-950 tracking-tight">
            Why Event Organizers Choose UD Sounds
          </h2>
          <p className="text-zinc-600 text-xs sm:text-sm mt-2 leading-relaxed">
            We treat audio as an engineered discipline. Here is how we guarantee acoustic clarity for your platform.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 rounded-3xl bg-zinc-50 border border-zinc-200">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-600 flex items-center justify-center mb-5 font-black text-lg">
              01
            </div>
            <h3 className="text-base font-bold text-zinc-950 mb-2">Acoustic Clarity Over Mere Volume</h3>
            <p className="text-xs text-zinc-600 leading-relaxed">
              We tune every system to the room. Using high-pass filters, precise parametric EQ, and gain staging, every vocal syllable is intelligible without painful harshness or ear fatigue.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-zinc-50 border border-zinc-200">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-600 flex items-center justify-center mb-5 font-black text-lg">
              02
            </div>
            <h3 className="text-base font-bold text-zinc-950 mb-2">Ministry & Church Sensitivity</h3>
            <p className="text-xs text-zinc-600 leading-relaxed">
              We understand church jubilees, praise teams, and prayer summits. Our engineers work respectfully with choir coordinators, eliminating feedback without interrupting worship.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-zinc-50 border border-zinc-200">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-600 flex items-center justify-center mb-5 font-black text-lg">
              03
            </div>
            <h3 className="text-base font-bold text-zinc-950 mb-2">Rugged Road-Tested Mobility</h3>
            <p className="text-xs text-zinc-600 leading-relaxed">
              All consoles and processors travel in custom shock-mount flight cases built in our own workshop, ensuring zero equipment failures during rough Northeast road transit.
            </p>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 5. VERIFIED WORK & RECENT DEPLOYMENTS                          */}
      {/* ============================================================== */}
      <section className="py-16 sm:py-20 bg-zinc-50 border-t border-b border-zinc-200 text-left">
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

          {/* Dynamic Project Showcase Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {projects.slice(0, 6).map((proj, idx) => (
              <Link
                key={proj.id || idx}
                href={`/projects/${proj.slug}`}
                className="group rounded-2xl bg-white border border-zinc-200 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full bg-zinc-900 overflow-hidden">
                    <Image
                      src={proj.coverImage || "/media/gallery/town-baptist-youth-golden-jubilee.jpg"}
                      alt={proj.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md text-[10px] font-mono text-white border border-white/10">
                      {proj.category || "Pro Audio"}
                    </span>
                  </div>
                  <div className="p-5 text-left">
                    <h3 className="text-sm font-bold text-zinc-950 line-clamp-1 group-hover:text-amber-600 transition-colors">
                      {proj.title}
                    </h3>
                    <p className="text-xs text-zinc-600 mt-1.5 leading-relaxed line-clamp-2">
                      {proj.description}
                    </p>
                  </div>
                </div>
                <div className="p-5 pt-0">
                  <div className="flex items-center gap-1 text-[11px] font-mono text-zinc-500 pt-3 border-t border-zinc-100">
                    <MapPin className="w-3 h-3 text-amber-500" />
                    <span>{proj.location || "Nagaland"}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 6. VERIFIED TESTIMONIALS SECTION (NEW)                         */}
      {/* ============================================================== */}
      {testimonials.length > 0 && (
        <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-left">
          <div className="max-w-2xl mb-12">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-amber-600 mb-2">
              <Quote className="w-4 h-4" />
              <span>Organizer Feedback</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-zinc-950 tracking-tight">
              Verified Client Impressions
            </h2>
            <p className="text-zinc-600 text-xs sm:text-sm mt-2">
              Feedback from youth committees, church pastors, and concert organizers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div
                key={t.id}
                className="p-7 rounded-3xl bg-zinc-50 border border-zinc-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 text-amber-500 mb-3">
                    {[...Array(t.rating || 5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-500" />
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed italic">
                    "{t.content}"
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-zinc-200">
                  <h4 className="text-xs font-bold text-zinc-950">{t.clientName}</h4>
                  <p className="text-[11px] text-zinc-500">{t.role || t.organization || "Event Organizer"}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ============================================================== */}
      {/* 7. FAQS SECTION (NEW)                                          */}
      {/* ============================================================== */}
      {faqs.length > 0 && (
        <section className="py-16 sm:py-20 bg-zinc-50 border-t border-b border-zinc-200 text-left">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-xl mx-auto mb-12">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-amber-600 mb-2">
                <HelpCircle className="w-4 h-4" />
                <span>Frequently Asked Questions</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-zinc-950 tracking-tight">
                Rental & Workshop Questions
              </h2>
            </div>

            <div className="space-y-4">
              {faqs.map((f, i) => (
                <div
                  key={f.id || i}
                  className="p-6 rounded-2xl bg-white border border-zinc-200 shadow-xs"
                >
                  <h3 className="text-sm sm:text-base font-bold text-zinc-950 flex items-start gap-2.5">
                    <span className="text-amber-600 font-mono text-xs mt-1">Q.</span>
                    <span>{f.question}</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-600 mt-2 pl-5 leading-relaxed">
                    {f.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ============================================================== */}
      {/* 8. EVENT BOOKING & QUOTE FORM                                  */}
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
                {settings?.whatsappNumber && (
                  <a
                    href={`https://wa.me/${settings.whatsappNumber.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
                      "Hi UD Sounds! I would like to inquire about renting sound / booking an event."
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-500 shadow-sm transition-all"
                  >
                    <span>Chat on WhatsApp ({settings.whatsappNumber})</span>
                  </a>
                )}

                <a
                  href={settings?.instagramUrl || "https://www.instagram.com/ud_sounds/"}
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
                  <span>{settings?.city || "Medziphema"}, {settings?.state || "Nagaland"}</span>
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
                href="/services/church-audio-workshops"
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
