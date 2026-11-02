import React from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import GalleryAdminClient from "./GalleryAdminClient";
import { Image as ImageIcon } from "lucide-react";

export const revalidate = 0;

export default async function AdminGalleryPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const items = await prisma.galleryItem.findMany({
    orderBy: { displayOrder: "asc" },
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <ImageIcon className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-mono uppercase text-zinc-400">Media Asset Management</span>
          </div>
          <h1 className="text-2xl font-black text-white">Genuine Photographs & Portfolio</h1>
          <p className="text-xs text-zinc-400 mt-1">
            Upload new event setups, manage captions, categories, and direct Instagram post links.
          </p>
        </div>
      </div>

      <GalleryAdminClient initialItems={items} />
    </div>
  );
}
