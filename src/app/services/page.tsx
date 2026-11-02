import React from "react";
import Link from "next/link";
import Image from "next/image";
import { prisma } from "@/lib/prisma";
import { fallbackServices } from "@/lib/fallbackData";
import {
  Volume2,
  CheckCircle2,
  Sliders,
  ArrowRight,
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
    <div className="pt-28 pb-20 bg-white text-zinc-900 min-h-screen">
      {/* Header */}
      <section className="relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-16 text-left">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-100 border border-zinc-200 text-xs font-semibold text-zinc-800 mb-4 shadow-xs">
          <Sliders className="w-3.5 h-3.5 text-amber-500" />
          <span>Professional Audio Offerings</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-black text-zinc-950 tracking-tight">
          Services by UD Sounds
        </h1>
        <p className="text-zinc-600 text-base sm:text-lg mt-3 max-w-3xl leading-relaxed">
          Based on verified field experience across concerts, church jubilees, and training clinics in Nagaland.
          Each service can be customized to match your venue acoustics and audience scale.
        </p>
      </section>

      {/* Services List */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16 mb-24">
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
              className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center p-6 sm:p-10 rounded-3xl bg-zinc-50/70 border border-zinc-200 shadow-sm ${
                isEven ? "" : "lg:flex-row-reverse"
              }`}
            >
              {/* Image side */}
              <div className={`lg:col-span-5 ${isEven ? "" : "lg:order-2"}`}>
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-zinc-100 border border-zinc-200 shadow-md group">
                  <Image
                    src={service.imageUrl}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 500px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <span className="absolute bottom-4 left-4 text-xs font-mono text-white bg-black/70 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                    UD Sounds Official Work
                  </span>
                </div>
              </div>

              {/* Content side */}
              <div className={`lg:col-span-7 flex flex-col gap-5 text-left ${isEven ? "" : "lg:order-1"}`}>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-amber-700 uppercase tracking-widest px-2.5 py-1 rounded bg-amber-50 border border-amber-200">
                    Service {index + 1}
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-bold text-zinc-950 tracking-tight">
                  {service.title}
                </h2>

                <p className="text-zinc-600 text-sm sm:text-base leading-relaxed">
                  {service.fullDesc}
                </p>

                {features.length > 0 && (
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-3">
                      Key Deliverables & Specifications:
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {features.map((feat, i) => (
                        <div key={i} className="flex items-start gap-2.5 text-xs text-zinc-700">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="pt-3 flex flex-wrap items-center gap-4">
                  <Link
                    href={`/contact?service=${encodeURIComponent(service.title)}`}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs font-bold text-white bg-zinc-950 hover:bg-zinc-800 transition-all shadow-md active:scale-95"
                  >
                    <Volume2 className="w-4 h-4 text-amber-400" />
                    <span>Request a Quote for This Service</span>
                  </Link>

                  <a
                    href="https://www.instagram.com/ud_sounds/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs font-semibold text-zinc-800 bg-white hover:bg-zinc-100 border border-zinc-300 transition-colors shadow-xs"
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
      <section className="py-16 bg-zinc-100/70 border-t border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 sm:p-12 rounded-3xl bg-white border border-zinc-200 shadow-xl flex flex-col lg:flex-row items-center justify-between gap-10">
            <div className="max-w-2xl text-left">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-600 mb-2 block">
                Churches & Institutions Special
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-zinc-950">
                Book a 2-Day Basic Sound System Management Workshop
              </h3>
              <p className="text-zinc-600 text-sm mt-3 leading-relaxed">
                Empower your church choir, sound operators, and audio ministry volunteers with practical, hands-on
                training. We bring the curriculum to your sanctuary, coaching your team directly on your mixers (such as Yamaha TF series)
                and addressing your venue&apos;s specific acoustic challenges.
              </p>
              <div className="flex flex-wrap gap-3 mt-4 text-xs font-mono text-zinc-700">
                <span className="bg-zinc-100 px-3 py-1 rounded border border-zinc-200">✓ 2 Full Days of Training</span>
                <span className="bg-zinc-100 px-3 py-1 rounded border border-zinc-200">✓ Console & Gain Staging Drills</span>
                <span className="bg-zinc-100 px-3 py-1 rounded border border-zinc-200">✓ Feedback Elimination</span>
              </div>
            </div>

            <Link
              href="/contact?service=Sound%20System%20Management%20Workshop%20for%20Churches%20%26%20Institutions"
              className="px-8 py-4 rounded-full text-sm font-bold text-white bg-zinc-950 hover:bg-zinc-800 transition-all shrink-0 shadow-lg active:scale-95"
            >
              Inquire About Workshop Dates
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}