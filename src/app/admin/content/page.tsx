import React from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { getPageContent } from "@/lib/contentStore";
import ContentClient from "./ContentClient";
import { FileEdit } from "lucide-react";

export const revalidate = 0;

export default async function AdminContentPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const [homeHero, aboutContent] = await Promise.all([
    getPageContent("home_hero"),
    getPageContent("about_story"),
  ]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#2c3338]">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <FileEdit className="w-4 h-4 text-amber-400" />
            <span className="text-[11px] font-mono uppercase text-[#8c8f94]">Website CMS & Copywriting</span>
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Website Content Management</h1>
          <p className="text-xs text-[#8c8f94] mt-1">
            Update hero headlines, descriptions, call-to-action buttons, and company background without touching source code.
          </p>
        </div>
      </div>

      <ContentClient
        initialHomeHero={homeHero}
        initialAboutContent={aboutContent}
      />
    </div>
  );
}