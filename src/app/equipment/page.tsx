import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { getEquipmentCategories, getEquipmentList } from "@/lib/contentStore";
import EquipmentClient from "./EquipmentClient";
import { Sliders, ChevronRight, ShieldCheck, Radio } from "lucide-react";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: "Professional Audio Equipment Catalogue | UD Sounds Nagaland",
  description:
    "Explore UD Sounds' complete touring equipment inventory in Nagaland: line arrays, point source speakers, dual 18-inch subwoofers, Yamaha TF digital consoles, stage monitors, and flight cases.",
  alternates: {
    canonical: "/equipment",
  },
};

export default async function EquipmentPage() {
  const [categories, equipment] = await Promise.all([
    getEquipmentCategories(),
    getEquipmentList(),
  ]);

  return (
    <div className="pt-28 pb-20 bg-white text-zinc-900 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="mb-4">
          <ol className="flex items-center gap-2 text-xs text-zinc-500">
            <li>
              <Link href="/" className="hover:text-zinc-900 transition-colors">
                Home
              </Link>
            </li>
            <ChevronRight className="w-3.5 h-3.5 text-zinc-400" />
            <li className="font-semibold text-zinc-900" aria-current="page">
              Equipment Catalogue
            </li>
          </ol>
        </nav>

        {/* Header Header */}
        <div className="mb-12 text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-100 border border-zinc-200 text-xs font-semibold text-zinc-800 mb-3 shadow-xs">
            <Radio className="w-3.5 h-3.5 text-amber-500" />
            <span>Tour-Grade Hardware Inventory • Nagaland</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-zinc-950 tracking-tight">
            Pro Audio Equipment Catalogue
          </h1>
          <p className="text-zinc-600 text-sm sm:text-base mt-3 max-w-3xl leading-relaxed">
            Every audio system deployed by UD Sounds is genuine, road-tested, and maintained to international concert standards. Browse our digital consoles, line arrays, subwoofers, wireless systems, and custom flight cases.
          </p>
        </div>

        {/* Client Search and Filter Engine */}
        <EquipmentClient initialCategories={categories} initialEquipment={equipment} />

        {/* Bottom Banner */}
        <div className="mt-20 p-8 sm:p-12 rounded-3xl bg-zinc-900 text-white border border-zinc-800 flex flex-col md:flex-row items-center justify-between gap-6 text-left">
          <div>
            <h3 className="text-xl sm:text-2xl font-black">Need a Custom Audio Package?</h3>
            <p className="text-xs sm:text-sm text-zinc-400 mt-1 max-w-xl">
              Tell us your expected audience size, indoor vs outdoor venue, and band lineup. We will engineer the right combination of line arrays, subwoofers, and consoles for your budget.
            </p>
          </div>
          <a
            href="#rent-sound"
            data-rent-sound="true"
            className="px-7 py-3 rounded-full text-xs font-bold text-white bg-amber-600 hover:bg-amber-500 shadow-md transition-all active:scale-95 shrink-0 cursor-pointer"
          >
            Request Equipment Quotation
          </a>
        </div>
      </div>
    </div>
  );
}
