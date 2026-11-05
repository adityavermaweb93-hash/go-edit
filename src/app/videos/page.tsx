import React from "react";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { fallbackVideos } from "@/lib/fallbackData";
import InstagramEmbed from "@/components/InstagramEmbed";
import { Film, VolumeX } from "lucide-react";

export const metadata: Metadata = {
  title: "Live Sound Mixing Reels & Audio Captures",
  description:
    "Watch official Instagram Reels and live sound capture from Town Baptist Church concerts, Yamaha TF3 board recordings, and live stage reinforcement in Nagaland.",
  alternates: {
    canonical: "/videos",
  },
  openGraph: {
    title: "Live Sound Reels & Audio Captures | UD Sounds Nagaland",
    description:
      "Watch live sound mixing recordings, concert audio checks, and workshop highlights from UD Sounds.",
    url: "/videos",
  },
};

export const revalidate = 60;

export default async function VideosPage() {
  let videos: any = fallbackVideos;
  try {
    const dbVideos = await prisma.video.findMany({
      where: { isPublished: true },
      orderBy: { displayOrder: "asc" },
    });
    if (dbVideos && dbVideos.length > 0) {
      videos = dbVideos;
    }
  } catch (e) {
    // Graceful fallback to verified fallbackVideos
  }

  return (
    <div className="pt-28 pb-20 bg-white text-zinc-900 min-h-screen">
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-14 text-left">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-pink-50 border border-pink-200 text-xs font-semibold text-pink-700 mb-4 shadow-xs">
          <Film className="w-3.5 h-3.5" />
          <span>Official Instagram Reels & Audio Mixes</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-black text-zinc-950 tracking-tight">
          Videos & Live Audio Captures
        </h1>
        <p className="text-zinc-600 text-base sm:text-lg mt-3 max-w-3xl leading-relaxed">
          Watch genuine Instagram Reels and live sound capture from Town Baptist Church concerts, direct Yamaha TF 3 board recordings, and live stage reinforcement.
        </p>

        {/* Audio policy banner */}
        <div className="mt-6 p-4 rounded-2xl bg-zinc-50 border border-zinc-200 flex items-start gap-3 max-w-2xl text-xs text-zinc-600">
          <VolumeX className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
          <span>
            In compliance with copyright and user comfort, no audio plays automatically. Click any reel to load the interactive viewer or jump directly to Instagram to support @ud_sounds.
          </span>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {videos.map((vid: any) => (
            <InstagramEmbed
              key={vid.id}
              id={vid.id}
              title={vid.title}
              description={vid.description}
              embedUrl={vid.embedUrl}
              postUrl={vid.postUrl}
              thumbnailUrl={vid.thumbnailUrl}
              duration={vid.duration}
            />
          ))}
        </div>
      </section>
    </div>
  );
}