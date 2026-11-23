"use client";

import React from "react";
import { Activity, Clock, ShieldCheck, User } from "lucide-react";
import { ActivityLogItem } from "@/lib/contentStore";

export default function ActivityClient({ logs }: { logs: ActivityLogItem[] }) {
  return (
    <div className="space-y-5 text-[#c3c4c7] text-xs">
      <div className="bg-[#1d2327] border border-[#2c3338] rounded-lg shadow-sm overflow-hidden">
        <div className="p-4 border-b border-[#2c3338] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-emerald-400" />
            <h3 className="font-bold text-white text-sm">Administrative Audit Trail</h3>
          </div>
          <span className="text-[11px] text-[#8c8f94]">
            Showing recent <strong>{logs.length}</strong> system actions
          </span>
        </div>

        {logs.length === 0 ? (
          <div className="p-8 text-center text-[#8c8f94] italic">
            No activity logs recorded yet. Administrative events are automatically logged here.
          </div>
        ) : (
          <div className="divide-y divide-[#2c3338]">
            {logs.map((log) => (
              <div
                key={log.id}
                className="p-3.5 hover:bg-[#13171a] transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-full bg-[#101520] border border-[#2c3338] flex items-center justify-center text-amber-400 shrink-0 mt-0.5">
                    <User className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-white text-xs">{log.adminName}</span>
                      <span className="px-1.5 py-0.2 rounded bg-sky-500/15 border border-sky-500/30 text-sky-400 text-[10px] font-mono">
                        {log.action}
                      </span>
                      <span className="text-[10px] text-zinc-500 font-mono">({log.entity})</span>
                    </div>
                    <p className="text-xs text-zinc-300 mt-0.5">{log.description}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-[11px] text-[#8c8f94] sm:text-right shrink-0">
                  <span className="flex items-center gap-1 font-mono">
                    <Clock className="w-3 h-3 text-zinc-500" />
                    <span>{new Date(log.createdAt).toLocaleString()}</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}