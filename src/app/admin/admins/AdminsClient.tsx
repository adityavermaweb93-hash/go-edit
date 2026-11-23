"use client";

import React from "react";
import {
  ShieldCheck,
  User,
  Mail,
  Key,
  Calendar,
  Lock,
  CheckCircle2,
} from "lucide-react";

interface AdminUserRecord {
  id: string;
  username: string;
  email: string;
  name?: string | null;
  role: string;
  isActive: boolean;
  lastLoginAt?: string | null;
  createdAt: string;
}

export default function AdminsClient({ admins }: { admins: AdminUserRecord[] }) {
  return (
    <div className="space-y-5 text-[#c3c4c7] text-xs">
      <div className="p-4 bg-[#1d2327] border border-[#2c3338] rounded-lg">
        <div className="flex items-center gap-3 pb-3 border-b border-[#2c3338] mb-3">
          <ShieldCheck className="w-5 h-5 text-amber-400" />
          <div>
            <h3 className="font-bold text-white text-sm">Security & Access Control</h3>
            <span className="text-[11px] text-[#8c8f94]">
              Authentication uses bcrypt password hashing and secure HTTP-only cookies.
            </span>
          </div>
        </div>

        <div className="space-y-3">
          {admins.map((adm) => (
            <div
              key={adm.id}
              className="p-3 bg-[#101520] border border-[#2c3338] rounded flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#2271b1]/20 border border-[#2271b1]/40 flex items-center justify-center text-[#72aee6] font-bold">
                  {adm.username[0].toUpperCase()}
                </div>
                <div>
                  <div className="font-bold text-white text-xs flex items-center gap-2">
                    <span>{adm.name || adm.username}</span>
                    <span className="px-1.5 py-0.2 rounded bg-amber-500/15 border border-amber-500/30 text-amber-400 text-[10px] font-mono">
                      {adm.role}
                    </span>
                  </div>
                  <div className="text-[11px] text-[#8c8f94] flex items-center gap-1 mt-0.5">
                    <Mail className="w-3 h-3 text-zinc-500" />
                    <span>{adm.email}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 text-[11px] text-[#8c8f94]">
                <div>
                  <span>Status: </span>
                  <span className="text-emerald-400 font-bold">Active</span>
                </div>
                <div>
                  <span>Created: </span>
                  <span className="font-mono text-zinc-300">
                    {new Date(adm.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}