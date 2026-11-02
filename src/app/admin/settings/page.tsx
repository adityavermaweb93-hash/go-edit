import React from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import SettingsClient from "./SettingsClient";
import { Settings } from "lucide-react";

export const revalidate = 0;

export default async function AdminSettingsPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  let settings: any = null;
  let seo: any = [];
  try {
    const [dbSettings, dbSeo] = await Promise.all([
      prisma.siteSetting.findUnique({ where: { id: "default" } }),
      prisma.seoMetadata.findMany({ orderBy: { pageKey: "asc" } }),
    ]);
    settings = dbSettings;
    seo = dbSeo;
  } catch (err) {
    console.warn("[ADMIN SETTINGS DB FALLBACK]:", err);
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Settings className="w-4 h-4 text-amber-400" />
            <span className="text-xs font-mono uppercase text-zinc-400">System Preferences</span>
          </div>
          <h1 className="text-2xl font-black text-white">Website Settings & SEO Configuration</h1>
          <p className="text-xs text-zinc-400 mt-1">
            Update business contact numbers, WhatsApp booking links, About copy, and search engine metadata.
          </p>
        </div>
      </div>

      <SettingsClient initialSettings={settings} initialSeo={seo} />
    </div>
  );
}
