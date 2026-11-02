import React from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { fallbackGallery } from "@/lib/fallbackData";
import GalleryAdminClient from "./GalleryAdminClient";
import { Image as ImageIcon } from "lucide-react";

export const revalidate = 0;

export default async function AdminGalleryPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  let items: any = fallbackGallery;
  try {
    const dbItems = await prisma.galleryItem.findMany({
      orderBy: { displayOrder: "asc" },
    });
    if (dbItems && dbItems.length > 0) {
      items = dbItems;
    }
  } catch (err) {
    console.warn("[ADMIN GALLERY DB FALLBACK]:", err);
  }

  return (
    <div className="space-y-6 text-[#c3c4c7] text-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-[#2c3338]">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Media Library</h1>
          <p className="text-[11px] text-[#8c8f94] mt-0.5">
            Manage genuine photographs, stage production shots, flight case photos, and captions.
          </p>
        </div>
      </div>

      <GalleryAdminClient initialItems={items} />
    </div>
  );
}
