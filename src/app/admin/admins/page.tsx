import React from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { getAdminUsers } from "@/lib/contentStore";
import AdminsClient from "./AdminsClient";
import { ShieldCheck } from "lucide-react";

export const revalidate = 0;

export default async function AdminUsersPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const admins = await getAdminUsers();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#2c3338]">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <ShieldCheck className="w-4 h-4 text-amber-400" />
            <span className="text-[11px] font-mono uppercase text-[#8c8f94]">System Administrators & Roles</span>
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Administrators & Security</h1>
          <p className="text-xs text-[#8c8f94] mt-1">
            Manage authenticated administrators, engineers, and platform permissions.
          </p>
        </div>
      </div>

      <AdminsClient admins={admins} />
    </div>
  );
}