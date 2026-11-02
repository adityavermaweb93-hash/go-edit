import React from "react";
import { prisma } from "@/lib/prisma";
import { fallbackGallery } from "@/lib/fallbackData";
import GalleryClient from "./GalleryClient";
import { Camera, Instagram, Info } from "lucide-react";

export const revalidate = 0;

export default async function GalleryPage() {
  let items: any = fallbackGallery;
  try {
    const dbItems = await prisma.galleryItem.findMany({
      where: { isPublished: true },
      orderBy: { displayOrder: "asc" },
    });
    if (dbItems && dbItems.length > 0) {
      items = dbItems;
    }
  } catch (e) {
    // Graceful fallback to verified fallbackGallery
  }

  return (
    <div className="pt-28 pb-20 bg-[#08090d]">
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-12 text-left">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/20 text-xs font-semibold text-sky-400 mb-4">
          <Camera className="w-3.5 h-3.5" />
          <span>Real Project Portfolio</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight">
          UD Sounds Gallery
        </h1>
        <p className="text-zinc-300 text-base sm:text-lg mt-3 max-w-3xl leading-relaxed">
          Authentic photographs of live concert sound setups, church sound workshops, digital mixing consoles (Yamaha TF series), and heavy-duty flight cases across Nagaland.
        </p>

        {/* Media integrity note */}
        <div className="mt-6 p-4 rounded-2xl bg-zinc-900/60 border border-white/10 flex items-start gap-3 max-w-2xl text-xs text-zinc-400">
          <Info className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
          <span>
            Every photograph displayed here is a genuine asset from official UD Sounds (@ud_sounds) projects and collaborator events. Click any image to view in fullscreen or open the original post on Instagram.
          </span>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <GalleryClient initialItems={items} />
      </section>
    </div>
  );
}
