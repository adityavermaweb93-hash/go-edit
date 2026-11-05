import React from "react";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { fallbackGallery } from "@/lib/fallbackData";
import GalleryClient from "./GalleryClient";
import { Camera, Info } from "lucide-react";

export const metadata: Metadata = {
  title: "Concert Audio & Workshop Photo Portfolio",
  description:
    "Explore authentic photos of live concert sound setups, church youth jubilees, Yamaha TF digital consoles, and custom flight cases across Nagaland.",
  alternates: {
    canonical: "/gallery",
  },
  openGraph: {
    title: "Project Portfolio & Live Sound Gallery | UD Sounds Nagaland",
    description:
      "Explore authentic photos of live concert sound setups and workshops by UD Sounds.",
    url: "/gallery",
    images: [
      {
        url: "/media/gallery/town-baptist-youth-golden-jubilee.jpg",
        width: 1200,
        height: 630,
        alt: "UD Sounds Event Gallery",
      },
    ],
  },
};

export const revalidate = 60;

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
    <div className="pt-28 pb-20 bg-white text-zinc-900 min-h-screen">
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-12 text-left">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-100 border border-zinc-200 text-xs font-semibold text-zinc-800 mb-4 shadow-xs">
          <Camera className="w-3.5 h-3.5 text-amber-500" />
          <span>Real Project Portfolio</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-black text-zinc-950 tracking-tight">
          UD Sounds Gallery
        </h1>
        <p className="text-zinc-600 text-base sm:text-lg mt-3 max-w-3xl leading-relaxed">
          Authentic photographs of live concert sound setups, church sound workshops, digital mixing consoles (Yamaha TF series), and heavy-duty flight cases across Nagaland.
        </p>

        {/* Media integrity note */}
        <div className="mt-6 p-4 rounded-2xl bg-zinc-50 border border-zinc-200 flex items-start gap-3 max-w-2xl text-xs text-zinc-600">
          <Info className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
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