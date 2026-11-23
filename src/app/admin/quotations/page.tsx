import React from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { getQuotations, getEquipmentList } from "@/lib/contentStore";
import QuotationsClient from "./QuotationsClient";
import { FileText } from "lucide-react";

export const revalidate = 0;

export default async function AdminQuotationsPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const [quotations, equipment] = await Promise.all([
    getQuotations(),
    getEquipmentList(),
  ]);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#2c3338]">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <FileText className="w-4 h-4 text-amber-400" />
            <span className="text-[11px] font-mono uppercase text-[#8c8f94]">Revenue & Pricing Engine</span>
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Quotations Management</h1>
          <p className="text-xs text-[#8c8f94] mt-1">
            Build customized quotations with equipment line items, transport, technician charges, print professional PDF sheets, and share via WhatsApp.
          </p>
        </div>
      </div>

      <QuotationsClient
        initialQuotations={quotations}
        equipmentList={equipment}
      />
    </div>
  );
}