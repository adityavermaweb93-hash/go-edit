"use client";

import React, { useState } from "react";
import {
  Database,
  Download,
  Upload,
  ShieldCheck,
  AlertTriangle,
  Loader2,
  CheckCircle2,
  FileText,
} from "lucide-react";

export default function BackupClient() {
  const [downloading, setDownloading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [restoreStatus, setRestoreStatus] = useState<string | null>(null);

  const handleDownload = () => {
    setDownloading(true);
    window.location.href = "/api/admin/backup";
    setTimeout(() => setDownloading(false), 2000);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!confirm("WARNING: Restoring will overwrite existing website data with the file contents. Proceed?")) {
      e.target.value = "";
      return;
    }

    setUploading(true);
    setRestoreStatus(null);

    try {
      const text = await file.text();
      const json = JSON.parse(text);

      const res = await fetch("/api/admin/backup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(json),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Restore failed");

      setRestoreStatus("Database successfully restored! Refreshing in 3 seconds...");
      setTimeout(() => {
        window.location.reload();
      }, 3000);
    } catch (err: any) {
      alert(err.message || "Invalid backup JSON format");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  return (
    <div className="space-y-5 text-[#c3c4c7] text-xs max-w-4xl">
      {restoreStatus && (
        <div className="p-3 bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 rounded flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{restoreStatus}</span>
        </div>
      )}

      {/* Export Section */}
      <div className="bg-[#1d2327] border border-[#2c3338] rounded-lg p-5 space-y-3">
        <div className="flex items-center gap-2 pb-2 border-b border-[#2c3338]">
          <Download className="w-4 h-4 text-emerald-400" />
          <h3 className="font-bold text-white text-sm">Export Full Database Snapshot</h3>
        </div>
        <p className="text-xs text-zinc-300 leading-relaxed">
          Download a complete, offline JSON snapshot containing all event bookings, pro-audio equipment inventory, customer records, quotations, invoices, case study projects, gallery media, and business settings.
        </p>

        <div className="pt-2">
          <button
            onClick={handleDownload}
            disabled={downloading}
            className="px-5 py-2.5 rounded bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-2 shadow transition-colors"
          >
            {downloading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
            <span>Download JSON Snapshot</span>
          </button>
        </div>
      </div>

      {/* Restore Section */}
      <div className="bg-[#1d2327] border border-[#2c3338] rounded-lg p-5 space-y-3">
        <div className="flex items-center gap-2 pb-2 border-b border-[#2c3338]">
          <Upload className="w-4 h-4 text-amber-400" />
          <h3 className="font-bold text-white text-sm">Restore Database from Backup</h3>
        </div>

        <div className="p-3 bg-amber-500/10 border border-amber-500/30 text-amber-300 rounded flex items-start gap-2">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>
            Only upload verified backup JSON files generated from this UD Sounds console. Restoring replaces active content records.
          </span>
        </div>

        <div className="pt-2">
          <label className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-zinc-800 hover:bg-zinc-700 text-white font-bold text-xs cursor-pointer border border-zinc-700 transition-colors">
            {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4 text-amber-400" />}
            <span>{uploading ? "Verifying & Restoring..." : "Select Backup JSON File"}</span>
            <input
              type="file"
              accept=".json"
              onChange={handleFileUpload}
              disabled={uploading}
              className="hidden"
            />
          </label>
        </div>
      </div>
    </div>
  );
}