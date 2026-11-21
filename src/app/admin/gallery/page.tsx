import React from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { getGalleryItems } from "@/lib/contentStore";
import GalleryAdminClient from "./GalleryAdminClient";

export const revalidate = 0;

export default async function AdminGalleryPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const rawItems = await getGalleryItems();
  const items = rawItems.map((g) => ({
    ...g,
    thumbUrl: g.thumbUrl || null,
    sourcePostUrl: g.sourcePostUrl || null,
  }));

  return (
    <div className="space-y-8">
      <GalleryAdminClient initialItems={items} />
    </div>
  );
}
