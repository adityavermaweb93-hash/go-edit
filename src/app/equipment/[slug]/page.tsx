import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { getEquipmentBySlug, getEquipmentList, getSiteSettings } from "@/lib/contentStore";
import {
  ChevronRight,
  CheckCircle2,
  Calendar,
  Radio,
  Sliders,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Share2,
} from "lucide-react";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = await getEquipmentBySlug(slug);
  if (!item) {
    return { title: "Equipment Not Found | UD Sounds" };
  }

  return {
    title: `${item.name} | Pro Audio Equipment Rental Nagaland`,
    description: item.description.slice(0, 160),
    openGraph: {
      title: `${item.name} | UD Sounds`,
      description: item.description.slice(0, 160),
      images: [item.mainImage],
    },
  };
}

export default async function EquipmentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = await getEquipmentBySlug(slug);

  if (!item) {
    notFound();
  }

  const settings = await getSiteSettings();
  const related = await getEquipmentList({ categoryId: item.categoryId });
  const otherItems = related.filter((r) => r.id !== item.id).slice(0, 3);

  let specsList: string[] = [];
  try {
    specsList = JSON.parse(item.specifications);
  } catch (e) {
    specsList = [];
  }

  return (
    <div className="pt-28 pb-20 bg-white text-zinc-900 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex items-center gap-2 text-xs text-zinc-500">
            <li>
              <Link href="/" className="hover:text-zinc-900 transition-colors">
                Home
              </Link>
            </li>
            <ChevronRight className="w-3.5 h-3.5 text-zinc-400" />
            <li>
              <Link href="/equipment" className="hover:text-zinc-900 transition-colors">
                Equipment
              </Link>
            </li>
            <ChevronRight className="w-3.5 h-3.5 text-zinc-400" />
            <li className="font-semibold text-zinc-900 truncate max-w-[200px]" aria-current="page">
              {item.name}
            </li>
          </ol>
        </nav>

        {/* Product Presentation Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 mb-20 items-start">
          {/* Left Column: Media Presentation */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-zinc-950 border border-zinc-200 shadow-lg">
              <Image
                src={item.mainImage}
                alt={item.name}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 600px"
              />
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 rounded-full bg-black/80 backdrop-blur-md text-xs font-mono font-bold text-white uppercase border border-white/10">
                  {item.brand}
                </span>
              </div>
            </div>

            {/* Quality & Maintenance Assurance Note */}
            <div className="mt-6 p-4 rounded-2xl bg-zinc-50 border border-zinc-200 flex items-start gap-3 text-xs text-zinc-600 text-left">
              <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <span>
                All equipment is thoroughly bench-tested, cleaned, and recalibrated before dispatch. Supplied with heavy-duty flight cases and tour cabling.
              </span>
            </div>
          </div>

          {/* Right Column: Specs, Details & Quote Callout */}
          <div className="lg:col-span-6 flex flex-col gap-6 text-left">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-2.5 py-1 rounded border border-amber-200">
                  {item.category?.name || "Equipment"}
                </span>
                {item.availableQuantity > 0 ? (
                  <span className="text-xs font-mono text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded border border-emerald-200 flex items-center gap-1 font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Available ({item.availableQuantity} units in stock)
                  </span>
                ) : (
                  <span className="text-xs font-mono text-zinc-600 bg-zinc-100 px-2.5 py-1 rounded border border-zinc-200">
                    Booked on active tour
                  </span>
                )}
              </div>

              <h1 className="text-2xl sm:text-4xl font-black text-zinc-950 tracking-tight leading-tight">
                {item.name}
              </h1>

              {item.model && (
                <p className="text-xs font-mono text-zinc-500 mt-1">
                  Model Reference: <span className="text-zinc-800 font-semibold">{item.model}</span>
                </p>
              )}
            </div>

            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
              {item.description}
            </p>

            {/* Technical Specifications */}
            <div className="p-6 rounded-2xl bg-zinc-50 border border-zinc-200">
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-950 mb-4 flex items-center gap-2">
                <Sliders className="w-4 h-4 text-amber-600" />
                <span>Technical Specifications</span>
              </h3>

              <div className="space-y-2.5">
                {specsList.map((spec, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-zinc-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{spec}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Bar */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <a
                href="#rent-sound"
                data-rent-sound="true"
                className="flex-1 inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold text-white bg-zinc-950 hover:bg-zinc-800 shadow-md transition-all active:scale-95 cursor-pointer text-center"
              >
                <Calendar className="w-4 h-4 text-amber-400" />
                <span>Rent This Equipment</span>
              </a>

              {settings.whatsappNumber && (
                <a
                  href={`https://wa.me/${settings.whatsappNumber.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
                    `Hi UD Sounds! I am interested in inquiring about availability and rental quote for: ${item.name}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-all text-center"
                >
                  <span>Chat on WhatsApp</span>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Other Related Hardware */}
        {otherItems.length > 0 && (
          <div className="pt-12 border-t border-zinc-200 text-left">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 mb-6">
              More In {item.category?.name || "This Category"}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherItems.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/equipment/${rel.slug}`}
                  className="group rounded-2xl bg-zinc-50 border border-zinc-200 overflow-hidden shadow-xs hover:border-zinc-300 transition-all flex flex-col"
                >
                  <div className="relative aspect-[16/10] w-full bg-zinc-900">
                    <Image src={rel.mainImage} alt={rel.name} fill className="object-cover" />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-mono uppercase text-amber-700 bg-amber-50 px-2 py-0.5 rounded">
                        {rel.brand}
                      </span>
                      <h3 className="text-sm font-bold text-zinc-950 mt-1 line-clamp-1">{rel.name}</h3>
                    </div>
                    <div className="mt-3 pt-3 border-t border-zinc-200 text-xs font-semibold text-zinc-900 group-hover:text-amber-600 flex items-center justify-between">
                      <span>Specifications</span>
                      <span>&rarr;</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
