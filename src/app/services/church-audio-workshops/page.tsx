import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  GraduationCap,
  CheckCircle2,
  Sliders,
  ArrowRight,
  Calendar,
  Users,
  MapPin,
  ChevronRight,
  Award,
  BookOpen,
} from "lucide-react";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: "2-Day Church Sound System Management Workshop in Nagaland",
  description:
    "Intensive hands-on 2-day audio clinic for church sound operators, choir coordinators, and tech volunteers in Dimapur, Medziphema & Kohima, Nagaland. Digital console training, feedback prevention & gain staging.",
  alternates: {
    canonical: "/services/church-audio-workshops",
  },
};

export default function ChurchAudioWorkshopsPage() {
  const syllabus = [
    {
      module: "Module 1",
      title: "Audio Fundamentals & Signal Flow",
      topics: [
        "Acoustic physics: Decibels, frequency ranges, and human hearing perception",
        "Signal path from microphone transducer to FOH main speakers",
        "Balanced vs unbalanced cabling and noise rejection",
        "Gain staging hygiene: Eliminating preamp distortion and low noise floors",
      ],
    },
    {
      module: "Module 2",
      title: "Digital Console Mastery (Yamaha TF Series)",
      topics: [
        "Navigating TouchFlow operation, fader banks, and channel strip routing",
        "1-Knob COMP and 1-Knob EQ operation vs full parametric manual control",
        "DCA groups, sub-groups, and mute group configurations",
        "Scene recalls, custom fader banks, and iPad wireless remote mixing",
      ],
    },
    {
      module: "Module 3",
      title: "Vocal Clarity, Parametric EQ & Compression",
      topics: [
        "High-pass filtering (HPF) to eliminate stage rumble and thumps",
        "Sweeping EQ to identify and notch harsh resonant frequencies",
        "Dynamic compression: Threshold, ratio, attack, and release for preach mics",
        "Sibilance control and vocal presence enhancement",
      ],
    },
    {
      module: "Module 4",
      title: "Feedback Elimination & Choir Micing",
      topics: [
        "The science of acoustic feedback: Gain margin and loudspeaker dispersion",
        "Polar patterns: Cardioid, supercardioid, and omnidirectional applications",
        "Choir microphone placement: The 3:1 distance rule and phase cancellation",
        "Stage monitor tuning: Ringing out stage wedges with graphic and parametric EQ",
      ],
    },
    {
      module: "Module 5",
      title: "Sanctuary Acoustics & System Maintenance",
      topics: [
        "Managing sanctuary reflections, slapback echo, and bass room modes",
        "Speaker placement angles and coverage overlap",
        "Cabling soldering, stage box maintenance, and cable coiling hygiene",
        "Pre-service soundcheck checklists and emergency troubleshoot drills",
      ],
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
              Church Audio Workshops
            </li>
          </ol>
        </nav>
      </div>

      {/* Hero Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="relative rounded-3xl overflow-hidden border border-zinc-200 bg-zinc-950 text-white p-8 sm:p-12 lg:p-16 shadow-xl">
          <div className="absolute inset-0 z-0 opacity-35">
            <Image
              src="/media/gallery/medziphema-sound-workshop.jpg"
              alt="Church Sound System Management Workshop in Medziphema"
              fill
              className="object-cover"
              priority
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-transparent z-1" />

          <div className="relative z-10 max-w-2xl text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-400 text-xs font-mono uppercase tracking-wider mb-4">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Ministry Technical Training</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
              2-Day Sound System Management Workshop
            </h1>
            <p className="mt-4 text-zinc-300 text-sm sm:text-base leading-relaxed">
              Designed specifically for church audio operators, choir directors, praise teams, and institutional media volunteers. We bring hands-on console clinics directly to your sanctuary, training your team on your own hardware so every service sounds pristine, intelligible, and feedback-free.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#rent-sound"
                data-rent-sound="true"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold text-white bg-amber-600 hover:bg-amber-500 shadow-lg transition-all active:scale-95 cursor-pointer"
              >
                <Calendar className="w-4 h-4 text-white" />
                <span>Host a Workshop at Your Church</span>
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-zinc-200 bg-white/10 hover:bg-white/20 border border-white/20 transition-all"
              >
                <span>Inquire About Dates</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Workshop Highlights */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          <div className="p-7 rounded-2xl bg-zinc-50 border border-zinc-200">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center mb-4">
              <Sliders className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-zinc-950 mb-2">Hands-On Console Work</h3>
            <p className="text-xs text-zinc-600 leading-relaxed">
              Unlike theoretical seminars, participants operate real digital mixing consoles (Yamaha TF series, Behringer, Allen & Heath) with active live vocal and instrument feeds.
            </p>
          </div>

          <div className="p-7 rounded-2xl bg-zinc-50 border border-zinc-200">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center mb-4">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-zinc-950 mb-2">Sanctuary-Specific Tuning</h3>
            <p className="text-xs text-zinc-600 leading-relaxed">
              We inspect your church’s actual hall acoustics, speaker placement angles, stage bleed, and mic setups, resolving long-standing feedback issues on-site.
            </p>
          </div>

          <div className="p-7 rounded-2xl bg-zinc-50 border border-zinc-200">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center mb-4">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-zinc-950 mb-2">Long-Term Confidence</h3>
            <p className="text-xs text-zinc-600 leading-relaxed">
              Equips church youth and volunteer sound technicians with practical checklists, standard gain-staging formulas, and safe system turn-on/turn-off procedures.
            </p>
          </div>
        </div>
      </section>

      {/* Comprehensive Syllabus Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20 text-left">
        <div className="max-w-3xl mb-10">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-amber-600 mb-2">
            <BookOpen className="w-4 h-4" />
            <span>Structured Curriculum</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-zinc-950">
            2-Day Intensive Training Curriculum
          </h2>
          <p className="text-xs sm:text-sm text-zinc-600 mt-2 leading-relaxed">
            Five comprehensive modules covering both audio theory and tactile console operation.
          </p>
        </div>

        <div className="space-y-6">
          {syllabus.map((m, idx) => (
            <div
              key={m.module}
              className="p-6 sm:p-8 rounded-2xl bg-zinc-50 border border-zinc-200 flex flex-col md:flex-row md:items-start gap-6 hover:border-zinc-300 transition-colors"
            >
              <div className="shrink-0">
                <span className="text-xs font-mono font-bold text-amber-700 bg-amber-100/80 border border-amber-200 px-3 py-1 rounded-full uppercase">
                  {m.module}
                </span>
              </div>
              <div className="flex-1">
                <h3 className="text-base sm:text-lg font-bold text-zinc-950">{m.title}</h3>
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {m.topics.map((topic, tIdx) => (
                    <div key={tIdx} className="flex items-start gap-2 text-xs text-zinc-700">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{topic}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Callout & Host Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-zinc-900 text-white border border-zinc-800 flex flex-col md:flex-row items-center justify-between gap-6 text-left">
          <div>
            <h3 className="text-xl sm:text-2xl font-black">Bring This Workshop to Your Community</h3>
            <p className="text-xs sm:text-sm text-zinc-400 mt-1 max-w-xl">
              We conduct workshops for church associations, youth departments, fellowship halls, and Christian schools throughout Nagaland. Flexible 2-day weekend scheduling available.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#rent-sound"
              data-rent-sound="true"
              className="px-6 py-3 rounded-full text-xs font-bold text-white bg-amber-600 hover:bg-amber-500 shadow-md transition-all active:scale-95 cursor-pointer"
            >
              Host a Workshop
            </a>
            <Link
              href="/contact"
              className="px-6 py-3 rounded-full text-xs font-semibold text-zinc-300 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 transition-all"
            >
              Ask a Question
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
