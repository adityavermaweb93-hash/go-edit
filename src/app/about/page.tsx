import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { prisma } from "@/lib/prisma";
import { fallbackSettings } from "@/lib/fallbackData";
import {
  Volume2,
  GraduationCap,
  Layers,
  Radio,
  MapPin,
  ShieldCheck,
  Users,
  Instagram,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Our Pro Audio Engineering & Church Training",
  description:
    "Learn about UD Sounds: premier live sound reinforcement, concert audio system rentals, custom flight cases, and specialized 2-Day Church Sound System Management Workshops across Dimapur, Medziphema & Kohima, Nagaland.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About UD Sounds | Audio Engineering & Church Training in Nagaland",
    description:
      "Premier live sound reinforcement, custom flight cases, and church audio management workshops in Nagaland.",
    url: "/about",
  },
};

export const revalidate = 60;

export default async function AboutPage() {
  let settings: any = fallbackSettings;
  try {
    const dbSettings = await prisma.siteSetting.findUnique({
      where: { id: "default" },
    });
    if (dbSettings) settings = dbSettings;
  } catch (e) {
    // Fallback to verified seed settings
  }

  return (
    <div className="pt-28 pb-20 bg-white text-zinc-900 min-h-screen">
      {/* Page Header */}
      <section className="relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-16 text-left">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-100 border border-zinc-200 text-xs font-semibold text-zinc-800 mb-4 shadow-xs">
          <ShieldCheck className="w-3.5 h-3.5 text-amber-500" />
          <span>Brand Identity & Mission</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-black text-zinc-950 tracking-tight">
          About UD Sounds
        </h1>
        <p className="text-zinc-600 text-base sm:text-lg mt-3 max-w-3xl leading-relaxed">
          {settings?.aboutShort ||
            "UD Sounds is a premier sound system rental, pro audio provider, and acoustic training specialist based in Nagaland, serving churches, live concerts, and institutions with crystal-clear audio reinforcement."}
        </p>
      </section>

      {/* Main Story & Photography Section */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 relative">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-zinc-200 shadow-xl bg-zinc-100">
              <Image
                src="/media/gallery/town-baptist-youth-golden-jubilee.jpg"
                alt="UD Sounds live concert sound deployment at Town Baptist Church Youth Golden Jubilee"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 600px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-black/70 backdrop-blur-md border border-white/20">
                <p className="text-xs font-mono text-amber-400 uppercase tracking-wider">
                  Verified Live Concert Deployment
                </p>
                <p className="text-sm font-bold text-white mt-0.5">
                  Town Baptist Church Youth Golden Jubilee Concert
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-6 text-left">
            <h2 className="text-2xl sm:text-3xl font-black text-zinc-950 tracking-tight">
              A Dedicated Approach to Live Sound Reinforcement
            </h2>
            <div className="space-y-4 text-zinc-600 text-sm sm:text-base leading-relaxed">
              <p>
                {settings?.aboutStory ||
                  "UD Sounds is dedicated to elevating live sound reinforcement and church audio management throughout Dimapur, Medziphema, Kohima, and the broader Northeast region. From deploying multi-thousand-watt speaker configurations at youth golden jubilee concerts to empowering church tech ministries through hands-on console management workshops, we combine pro audio engineering with dependable hardware and custom flight cases."}
              </p>
              <p>
                Live audio production in churches and regional concert halls requires special sensitivity to
                acoustics, vocal intelligibility, dynamic band frequencies, and respectful audio balance.
                Rather than treating sound as just high volume, UD Sounds emphasizes clean signal paths, correct gain staging,
                and disciplined front-of-house mixing.
              </p>
              <p>
                Beyond rental systems, UD Sounds actively addresses the shortage of trained audio technicians
                by conducting intensive 2-Day Basic Sound System Management workshops for churches and institutions,
                training local volunteers and media teams on digital mixers like the Yamaha TF series.
              </p>
            </div>

            <div className="flex items-center gap-4 pt-2">
              <a
                href="https://www.instagram.com/ud_sounds/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-pink-700 bg-pink-50 hover:bg-pink-100 border border-pink-200 transition-colors"
              >
                <Instagram className="w-4 h-4" />
                <span>Follow @ud_sounds on Instagram</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* The 3 Core Pillars Section */}
      <section className="py-20 bg-zinc-50 border-y border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-amber-600 block mb-2">
              Brand Foundations
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-zinc-950 tracking-tight">
              The Three Core Pillars of UD Sounds
            </h2>
            <p className="text-zinc-600 text-sm mt-3">
              As stated directly on our official profile: sound system rentals, equipment & flight case dealing, and church audio workshops.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Pillar 1 */}
            <div className="p-8 rounded-3xl bg-white border border-zinc-200 shadow-sm flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-zinc-100 border border-zinc-200 text-zinc-900 flex items-center justify-center mb-6">
                  <Radio className="w-6 h-6 text-amber-500" />
                </div>
                <h3 className="text-xl font-bold text-zinc-950">1. Sound System Rental</h3>
                <p className="text-sm text-zinc-600 mt-3 leading-relaxed">
                  We engineer audio setups for live concerts, church jubilees, educational institutions, conferences, and weddings.
                  Every rental includes calibrated speaker systems, line arrays, stage monitoring, and experienced sound technicians.
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-zinc-100">
                <Link
                  href="/services#sound-system-rental"
                  className="text-xs font-semibold text-zinc-950 hover:text-amber-600 transition-colors"
                >
                  Explore Rental Capabilities &rarr;
                </Link>
              </div>
            </div>

            {/* Pillar 2 */}
            <div className="p-8 rounded-3xl bg-white border border-zinc-200 shadow-sm flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center mb-6">
                  <Layers className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-zinc-950">2. Pro Gear & Flight Cases</h3>
                <p className="text-sm text-zinc-600 mt-3 leading-relaxed">
                  We supply professional audio gear, cables, mixers, and design custom heavy-duty road cases built with aluminum extrusions and high-density foam to protect sensitive hardware during transit across mountain roads.
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-zinc-100">
                <Link
                  href="/services#sound-system-flight-cases-dealing"
                  className="text-xs font-semibold text-amber-600 hover:text-amber-700 transition-colors"
                >
                  Explore Flight Cases &rarr;
                </Link>
              </div>
            </div>

            {/* Pillar 3 */}
            <div className="p-8 rounded-3xl bg-white border border-zinc-200 shadow-sm flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mb-6">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-zinc-950">3. Church Audio Workshops</h3>
                <p className="text-sm text-zinc-600 mt-3 leading-relaxed">
                  Our signature 2-Day intensive training covers gain staging, EQ frequency carving, feedback reduction, microphone placement for choirs, and digital mixer operation (including Yamaha TF series) for church volunteers.
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-zinc-100">
                <Link
                  href="/services#church-sound-system-management-workshop"
                  className="text-xs font-semibold text-emerald-600 hover:text-emerald-700 transition-colors"
                >
                  Explore Workshop Curriculum &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Regional Operations & Collaborations */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col gap-6 text-left">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-amber-600">
              Community & Regional Heritage
            </span>
            <h2 className="text-3xl font-black text-zinc-950 tracking-tight">
              Rooted in Nagaland, Serving the Northeast
            </h2>
            <p className="text-zinc-600 text-sm sm:text-base leading-relaxed">
              UD Sounds actively operates throughout Nagaland, including major hubs like Dimapur, Medziphema, and Kohima.
              We take pride in collaborating with local event production partners like <strong>Frequency Hub</strong>,
              skilled FOH engineers like <strong>Petekhrieliemets</strong>, and local musical communities such as <strong>Ukulele Dimapur</strong>.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200 flex items-start gap-3">
                <MapPin className="w-5 h-5 text-zinc-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-zinc-950">Active Service Radius</h4>
                  <p className="text-xs text-zinc-600 mt-0.5">Dimapur, Medziphema, Kohima & Northeast India</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200 flex items-start gap-3">
                <Users className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-zinc-950">Church Tech Ministries</h4>
                  <p className="text-xs text-zinc-600 mt-0.5">Custom training programs for sanctuary audio crews</p>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold text-white bg-zinc-950 hover:bg-zinc-800 transition-all shadow-md active:scale-95"
              >
                <Volume2 className="w-4 h-4 text-amber-400" />
                <span>Contact UD Sounds Today</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-zinc-200 shadow-xl bg-zinc-100">
              <Image
                src="/media/gallery/medziphema-sound-workshop.jpg"
                alt="Sound System Management Workshop at Mission Centre Medziphema"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 600px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-black/70 backdrop-blur-md border border-white/20">
                <p className="text-xs font-mono text-emerald-400 uppercase tracking-wider">
                  Verified Audio Clinic
                </p>
                <p className="text-sm font-bold text-white mt-0.5">
                  Sound System Management Workshop at Mission Centre Medziphema
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}