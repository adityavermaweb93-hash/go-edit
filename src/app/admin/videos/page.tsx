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
    <div className="space-y-6 text-[#c3c4c7] text-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-[#2c3338]">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Videos & Reels</h1>
          <p className="text-[11px] text-[#8c8f94] mt-0.5">
            Manage embedded Instagram Reels, live board audio captures, and video thumbnails.
          </p>
        </div>
      </div>

      <VideosAdminClient initialVideos={videos} />
    </div>
  );
}
