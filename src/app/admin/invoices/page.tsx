import React from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { getInvoices } from "@/lib/contentStore";
import InvoicesClient from "./InvoicesClient";
import { Receipt } from "lucide-react";

export const revalidate = 0;

export default async function AdminInvoicesPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const invoices = await getInvoices();

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#2c3338]">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Receipt className="w-4 h-4 text-emerald-400" />
            <span className="text-[11px] font-mono uppercase text-[#8c8f94]">Billing & Revenue Ledger</span>
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Invoice Management</h1>
          <p className="text-xs text-[#8c8f94] mt-1">
            Track official client billing, record payments (UPI / Bank / Cash), view outstanding balances, and print formal tax invoices.
          </p>
        </div>
      </div>

      <InvoicesClient initialInvoices={invoices} />
    </div>
  );
}