import React from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { getCustomers } from "@/lib/contentStore";
import CustomersClient from "./CustomersClient";
import { Users } from "lucide-react";

export const revalidate = 0;

export default async function AdminCustomersPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const customers = await getCustomers();

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#2c3338]">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Users className="w-4 h-4 text-amber-400" />
            <span className="text-[11px] font-mono uppercase text-[#8c8f94]">Client Relationship Directory</span>
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Customer Management</h1>
          <p className="text-xs text-[#8c8f94] mt-1">
            Maintain complete client contact profiles, linked churches & organizations, event booking history, and direct WhatsApp links.
          </p>
        </div>
      </div>

      <CustomersClient initialCustomers={customers} />
    </div>
  );
}