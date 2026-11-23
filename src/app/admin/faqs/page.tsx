import React from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { getAllFaqsAdmin } from "@/lib/contentStore";
import FaqsClient from "./FaqsClient";
import { HelpCircle } from "lucide-react";

export const revalidate = 0;

export default async function AdminFaqsPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const faqs = await getAllFaqsAdmin();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#2c3338]">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <HelpCircle className="w-4 h-4 text-amber-400" />
            <span className="text-[11px] font-mono uppercase text-[#8c8f94]">Knowledge Base & Customer Q&A</span>
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">FAQ Management</h1>
          <p className="text-xs text-[#8c8f94] mt-1">
            Maintain frequently asked questions regarding sound rentals, generator requirements, deposit policies, and church workshops.
          </p>
        </div>
      </div>

      <FaqsClient initialFaqs={faqs} />
    </div>
  );
}