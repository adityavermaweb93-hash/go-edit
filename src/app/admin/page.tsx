import React from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import {
  Inbox,
  Sliders,
  Image as ImageIcon,
  Film,
  Plus,
  ArrowRight,
  ExternalLink,
  Clock,
  CheckCircle2,
  AlertCircle,
  Eye,
  Settings,
} from "lucide-react";

export const revalidate = 0;

export default async function AdminDashboardPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  // Fetch metrics in parallel with graceful fallbacks
  let totalEnquiries = 3;
  let newEnquiriesCount = 2;
  let servicesCount = 4;
  let galleryCount = 6;
  let videosCount = 3;
  let recentEnquiries: any[] = [];

  try {
    const [
      dbTotal,
      dbNew,
      dbServices,
      dbGallery,
      dbVideos,
      dbEnquiries,
    ] = await Promise.all([
      prisma.enquiry.count(),
      prisma.enquiry.count({ where: { status: "NEW" } }),
      prisma.service.count(),
      prisma.galleryItem.count(),
      prisma.video.count(),
      prisma.enquiry.findMany({
        orderBy: { createdAt: "desc" },
        take: 6,
      }),
    ]);
    totalEnquiries = dbTotal;
    newEnquiriesCount = dbNew;
    servicesCount = dbServices;
    galleryCount = dbGallery;
    videosCount = dbVideos;
    recentEnquiries = dbEnquiries;
  } catch (err) {
    console.warn("[ADMIN DASHBOARD DB FALLBACK]:", err);
  }

  return (
    <div className="space-y-8">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 sm:p-8 rounded-3xl bg-zinc-900/60 border border-white/10">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-mono uppercase text-zinc-400">Authenticated Session</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white">
            Welcome back, {session.username}
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1">
            UD Sounds Control Center • Manage live services, portfolio media, and client enquiries.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/admin/enquiries"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-zinc-950 bg-sky-400 hover:bg-sky-300 transition-all shadow-sm"
          >
            <Inbox className="w-4 h-4" />
            <span>View All Enquiries ({newEnquiriesCount} New)</span>
          </Link>

          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-zinc-300 bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
          >
            <span>Preview Public Site</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <Link
          href="/admin/enquiries"
          className="p-6 rounded-2xl bg-zinc-900/40 border border-white/5 hover:border-sky-500/30 transition-all group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase text-zinc-400">Client Enquiries</span>
            <div className="p-2 rounded-xl bg-sky-500/10 text-sky-400">
              <Inbox className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-black text-white mt-3">{totalEnquiries}</p>
          <div className="flex items-center gap-1.5 mt-2 text-xs text-sky-400">
            <span className="font-bold">{newEnquiriesCount}</span>
            <span className="text-zinc-500">awaiting review</span>
          </div>
        </Link>

        <Link
          href="/admin/services"
          className="p-6 rounded-2xl bg-zinc-900/40 border border-white/5 hover:border-amber-500/30 transition-all group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase text-zinc-400">Live Services</span>
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400">
              <Sliders className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-black text-white mt-3">{servicesCount}</p>
          <span className="text-xs text-zinc-500 mt-2 block">Published on site</span>
        </Link>

        <Link
          href="/admin/gallery"
          className="p-6 rounded-2xl bg-zinc-900/40 border border-white/5 hover:border-emerald-500/30 transition-all group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase text-zinc-400">Gallery Items</span>
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400">
              <ImageIcon className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-black text-white mt-3">{galleryCount}</p>
          <span className="text-xs text-zinc-500 mt-2 block">Authentic event photos</span>
        </Link>

        <Link
          href="/admin/videos"
          className="p-6 rounded-2xl bg-zinc-900/40 border border-white/5 hover:border-pink-500/30 transition-all group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase text-zinc-400">Videos & Reels</span>
            <div className="p-2 rounded-xl bg-pink-500/10 text-pink-400">
              <Film className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-black text-white mt-3">{videosCount}</p>
          <span className="text-xs text-zinc-500 mt-2 block">Official IG clips</span>
        </Link>
      </div>

      {/* Recent Enquiries Section */}
      <div className="bg-zinc-900/40 border border-white/10 rounded-3xl p-6 sm:p-8">
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
          <div>
            <h2 className="text-lg font-bold text-white">Recent Customer Enquiries</h2>
            <p className="text-xs text-zinc-400 mt-0.5">
              Live quote requests submitted through the public website
            </p>
          </div>
          <Link
            href="/admin/enquiries"
            className="text-xs font-semibold text-sky-400 hover:text-sky-300 inline-flex items-center gap-1"
          >
            <span>Manage All Enquiries</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {recentEnquiries.length === 0 ? (
          <div className="py-12 text-center text-zinc-400 text-sm">
            No customer enquiries recorded yet.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-white/10 text-zinc-400 font-mono uppercase">
                  <th className="pb-3 font-semibold">Client Name</th>
                  <th className="pb-3 font-semibold">Service Type</th>
                  <th className="pb-3 font-semibold">Phone / WhatsApp</th>
                  <th className="pb-3 font-semibold">Date / Location</th>
                  <th className="pb-3 font-semibold">Status</th>
                  <th className="pb-3 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {recentEnquiries.map((enq) => (
                  <tr key={enq.id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-4 font-semibold text-white">
                      <div>{enq.fullName}</div>
                      <div className="text-[11px] text-zinc-500 font-normal">{enq.email}</div>
                    </td>
                    <td className="py-4 text-zinc-300">
                      <span className="max-w-[200px] truncate block">{enq.serviceType}</span>
                    </td>
                    <td className="py-4 text-zinc-300 font-mono">{enq.phone}</td>
                    <td className="py-4 text-zinc-400">
                      <div>{enq.eventDate || "Date Flexible"}</div>
                      <div className="text-[11px] text-zinc-500">{enq.eventLocation || "—"}</div>
                    </td>
                    <td className="py-4">
                      <span
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          enq.status === "NEW"
                            ? "bg-sky-500/20 text-sky-400 border border-sky-500/30"
                            : enq.status === "CONTACTED"
                            ? "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                            : enq.status === "COMPLETED"
                            ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                            : "bg-zinc-800 text-zinc-400"
                        }`}
                      >
                        {enq.status}
                      </span>
                    </td>
                    <td className="py-4 text-right">
                      <Link
                        href={`/admin/enquiries?id=${enq.id}`}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white transition-colors"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Inspect</span>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Quick Navigation Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <Link
          href="/admin/services"
          className="p-6 rounded-2xl bg-zinc-900/30 border border-white/5 hover:border-white/15 transition-all flex items-center justify-between"
        >
          <div>
            <h3 className="text-sm font-bold text-white">Manage Services</h3>
            <p className="text-xs text-zinc-400 mt-1">Add or reorder live audio offerings</p>
          </div>
          <ArrowRight className="w-4 h-4 text-sky-400" />
        </Link>

        <Link
          href="/admin/gallery"
          className="p-6 rounded-2xl bg-zinc-900/30 border border-white/5 hover:border-white/15 transition-all flex items-center justify-between"
        >
          <div>
            <h3 className="text-sm font-bold text-white">Upload Real Media</h3>
            <p className="text-xs text-zinc-400 mt-1">Upload photos and manage Instagram links</p>
          </div>
          <ArrowRight className="w-4 h-4 text-emerald-400" />
        </Link>

        <Link
          href="/admin/settings"
          className="p-6 rounded-2xl bg-zinc-900/30 border border-white/5 hover:border-white/15 transition-all flex items-center justify-between"
        >
          <div>
            <h3 className="text-sm font-bold text-white">Site Settings & SEO</h3>
            <p className="text-xs text-zinc-400 mt-1">Update WhatsApp, About copy & metadata</p>
          </div>
          <Settings className="w-4 h-4 text-amber-400" />
        </Link>
      </div>
    </div>
  );
}
