import React from "react";
import { prisma } from "@/lib/prisma";
import { fallbackVideos } from "@/lib/fallbackData";
import InstagramEmbed from "@/components/InstagramEmbed";
import { Film, Instagram, VolumeX, ShieldCheck } from "lucide-react";

export const revalidate = 0;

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
    <div className="pt-28 pb-20 bg-[#08090d]">
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-14 text-left">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-pink-500/10 border border-pink-500/20 text-xs font-semibold text-pink-400 mb-4">
          <Film className="w-3.5 h-3.5" />
          <span>Official Instagram Reels & Audio Mixes</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight">
          Videos & Live Audio Captures
        </h1>
        <p className="text-zinc-300 text-base sm:text-lg mt-3 max-w-3xl leading-relaxed">
          Watch genuine Instagram Reels and live sound capture from Town Baptist Church concerts, direct Yamaha TF 3 board recordings, and live stage reinforcement.
        </p>

        {/* Audio policy banner */}
        <div className="mt-6 p-4 rounded-2xl bg-zinc-900/60 border border-white/10 flex items-start gap-3 max-w-2xl text-xs text-zinc-400">
          <VolumeX className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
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
