import React from "react";
import Link from "next/link";
import Image from "next/image";
import { prisma } from "@/lib/prisma";
import { fallbackServices } from "@/lib/fallbackData";
import {
  Volume2,
  CheckCircle2,
  Sliders,
  ShieldCheck,
  Radio,
  GraduationCap,
  Layers,
  ArrowRight,
  HelpCircle,
} from "lucide-react";

export const revalidate = 0;

export default async function ServicesPage() {
  let services: any = fallbackServices;
  try {
    const dbServices = await prisma.service.findMany({
      where: { isPublished: true },
      orderBy: { displayOrder: "asc" },
    });
    if (dbServices && dbServices.length > 0) {
      services = dbServices;
    }
  } catch (e) {
    // Graceful fallback to verified fallbackServices
  }

  return (
    <div className="pt-28 pb-20 bg-[#08090d]">
      {/* Header */}
      <section className="relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-20 text-left">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/20 text-xs font-semibold text-sky-400 mb-4">
          <Sliders className="w-3.5 h-3.5" />
          <span>Professional Audio Offerings</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight">
          Services by UD Sounds
        </h1>
        <p className="text-zinc-300 text-base sm:text-lg mt-3 max-w-3xl leading-relaxed">
          Based on verified field experience across concerts, church jubilees, and training clinics in Nagaland.
          Each service can be customized to match your venue acoustics and audience scale.
        </p>
      </section>

      {/* Services List */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-20 mb-28">
        {services.map((service: any, index: number) => {
          let features: string[] = [];
          try {
            features = JSON.parse(service.features);
          } catch (e) {
            features = [];
          }

          const isEven = index % 2 === 0;

          return (
            <div
              key={service.id}
              id={service.slug}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center p-6 sm:p-10 rounded-3xl bg-zinc-900/40 border border-white/10 ${
                isEven ? "" : "lg:flex-row-reverse"
              }`}
            >
              {/* Image side */}
              <div className={`lg:col-span-5 ${isEven ? "" : "lg:order-2"}`}>
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-zinc-950 border border-white/10 shadow-xl group">
                  <Image
                    src={service.imageUrl}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 500px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <span className="absolute bottom-4 left-4 text-xs font-mono text-zinc-300 bg-black/70 px-3 py-1 rounded-full border border-white/10">
                    UD Sounds Official Work
                  </span>
                </div>
              </div>

              {/* Content side */}
              <div className={`lg:col-span-7 flex flex-col gap-5 text-left ${isEven ? "" : "lg:order-1"}`}>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-sky-400 uppercase tracking-widest px-2.5 py-1 rounded bg-sky-500/10 border border-sky-500/20">
                    Service {index + 1}
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  {service.title}
                </h2>

                <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                  {service.fullDesc}
                </p>

                {features.length > 0 && (
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-3">
                      Key Deliverables & Specifications:
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {features.map((feat, i) => (
                        <div key={i} className="flex items-start gap-2.5 text-xs text-zinc-300">
                          <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="pt-4 flex flex-wrap items-center gap-4">
                  <Link
                    href={`/contact?service=${encodeURIComponent(service.title)}`}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs font-bold text-zinc-950 bg-gradient-to-r from-sky-400 to-sky-300 hover:from-sky-300 hover:to-sky-200 transition-all shadow-md active:scale-95"
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>Request a Quote for This Service</span>
                  </Link>

                  <a
                    href="https://www.instagram.com/ud_sounds/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs font-semibold text-zinc-300 bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
                  >
                    <span>View Related Posts on IG</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* Workshop Highlight Section */}
      <section className="py-20 bg-zinc-950 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-zinc-900 to-zinc-900/60 border border-amber-500/20 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-10">
            <div className="max-w-2xl text-left">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-400 mb-2 block">
                Churches & Institutions Special
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-white">
                Book a 2-Day Basic Sound System Management Workshop
              </h3>
              <p className="text-zinc-300 text-sm mt-3 leading-relaxed">
                Empower your church choir, sound operators, and audio ministry volunteers with practical, hands-on
                training. We bring the curriculum to your sanctuary, coaching your team directly on your mixers (such as Yamaha TF series)
                and addressing your venue&apos;s specific acoustic challenges.
              </p>
              <div className="flex flex-wrap gap-3 mt-4 text-xs font-mono text-zinc-400">
                <span className="bg-black/60 px-3 py-1 rounded border border-white/5">✓ 2 Full Days of Training</span>
                <span className="bg-black/60 px-3 py-1 rounded border border-white/5">✓ Console & Gain Staging Drills</span>
                <span className="bg-black/60 px-3 py-1 rounded border border-white/5">✓ Feedback Elimination</span>
              </div>
            </div>

            <Link
              href="/contact?service=Sound%20System%20Management%20Workshop%20for%20Churches%20%26%20Institutions"
              className="px-8 py-4 rounded-full text-sm font-bold text-zinc-950 bg-amber-400 hover:bg-amber-300 transition-all shrink-0 shadow-lg active:scale-95"
            >
              Inquire About Workshop Dates
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
