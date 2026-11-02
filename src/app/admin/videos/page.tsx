import React from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { fallbackVideos } from "@/lib/fallbackData";
import VideosAdminClient from "./VideosAdminClient";
import { Film } from "lucide-react";

export const revalidate = 0;

export default async function AdminVideosPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  let videos: any = fallbackVideos;
  try {
    const dbVideos = await prisma.video.findMany({
      orderBy: { displayOrder: "asc" },
    });
    if (dbVideos && dbVideos.length > 0) {
      videos = dbVideos;
    }
  } catch (err) {
    console.warn("[ADMIN VIDEOS DB FALLBACK]:", err);
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Film className="w-4 h-4 text-pink-400" />
            <span className="text-xs font-mono uppercase text-zinc-400">Media Management</span>
          </div>
          <h1 className="text-2xl font-black text-white">Instagram Reels & Video Captures</h1>
          <p className="text-xs text-zinc-400 mt-1">
            Add or edit official Instagram Reels links, direct soundboard recordings, and video thumbnails.
          </p>
        </div>
      </div>

      <VideosAdminClient initialVideos={videos} />
    </div>
  );
}
