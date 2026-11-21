import React from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { getSiteDatabase } from "@/lib/contentStore";
import SettingsClient from "./SettingsClient";
import { Settings } from "lucide-react";

export const revalidate = 0;

export default async function AdminSettingsPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const db = await getSiteDatabase();

  const seo = db.seo.map((s) => ({
    ...s,
    canonicalUrl: s.canonicalUrl || null,
    ogImage: s.ogImage || null,
    keywords: s.keywords || null,
  }));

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

      <SettingsClient initialSettings={db.settings} initialSeo={seo} />
    </div>
  );
}
