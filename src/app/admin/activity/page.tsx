import React from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { getActivityLogs } from "@/lib/contentStore";
import ActivityClient from "./ActivityClient";
import { Activity } from "lucide-react";

export const revalidate = 0;

export default async function AdminActivityPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const logs = await getActivityLogs(50);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#2c3338]">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Activity className="w-4 h-4 text-emerald-400" />
            <span className="text-[11px] font-mono uppercase text-[#8c8f94]">Security & Operations Audit Trail</span>
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Activity Logs</h1>
          <p className="text-xs text-[#8c8f94] mt-1">
            Timestamped record of every administrative action, booking status update, quotation creation, and equipment modification.
          </p>
        </div>
      </div>

      <ActivityClient logs={logs} />
    </div>
  );
}