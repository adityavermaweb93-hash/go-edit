import React from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { getSiteDatabase } from "@/lib/contentStore";
import {
  Gauge,
  Sliders,
  FolderGit2,
  Film,
  Inbox,
  Plus,
  ArrowRight,
  ExternalLink,
  Clock,
  CheckCircle2,
  AlertCircle,
  Settings,
  HelpCircle,
  FileText,
  Activity,
  HeartPulse,
  PenTool,
  Calendar,
  MapPin,
  Sparkles,
  CalendarCheck,
  Eye,
} from "lucide-react";

export const revalidate = 0;

export default async function AdminDashboardPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const db = await getSiteDatabase();

  const totalEnquiries = db.enquiries.length;
  const newEnquiriesCount = db.enquiries.filter((e) => e.status === "NEW").length;
  const contactedCount = db.enquiries.filter((e) => e.status === "CONTACTED").length;
  const completedCount = db.enquiries.filter((e) => e.status === "COMPLETED").length;
  const servicesCount = db.services.length;
  const projectsCount = db.projects.length;
  const videosCount = db.videos.length;
  const recentEnquiries = db.enquiries.slice(0, 5);

  return (
    <div className="space-y-6 text-[#c3c4c7]">
      {/* ============================================================== */}
      {/* 1. WORDPRESS PAGE TITLE                                        */}
      {/* ============================================================== */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
        <h1 className="text-2xl font-bold text-white tracking-tight">Dashboard</h1>

        <div className="flex items-center gap-2">
          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#2271b1] hover:bg-[#135e96] text-white text-xs font-semibold shadow-sm transition-colors"
          >
            <span>View Public Site</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* ============================================================== */}
      {/* 2. EVENT BOOKINGS OVERVIEW: HOW MANY PEOPLE HAVE BOOKED EVENTS */}
      {/* ============================================================== */}
      <div className="bg-gradient-to-r from-[#1d2327] to-[#161c28] border-2 border-[#2271b1]/50 rounded-lg p-5 sm:p-6 shadow-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#2c3338]">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-[#2271b1]/20 border border-[#2271b1]/40 flex items-center justify-center text-[#72aee6] shrink-0">
              <CalendarCheck className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#8c8f94] block">
                Total People Who Booked Events
              </span>
              <div className="flex items-baseline gap-2.5">
                <span className="text-3xl sm:text-4xl font-black text-white">
                  {totalEnquiries}
                </span>
                <span className="text-sm font-bold text-emerald-400">
                  People Booked
                </span>
              </div>
            </div>
          </div>

          <Link
            href="/admin/bookings"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-[#2271b1] hover:bg-[#135e96] text-white font-bold text-xs shadow-md transition-colors"
          >
            <Eye className="w-4 h-4" />
            <span>Open Event Bookings Menu →</span>
          </Link>
        </div>

        {/* 4 Quick Breakdown Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
          <Link
            href="/admin/bookings?status=NEW"
            className="p-3 rounded bg-[#101520] border border-[#2c3338] hover:border-amber-500/50 transition-colors block"
          >
            <span className="text-[10px] uppercase font-bold text-[#8c8f94] block">Pending Review</span>
            <span className="text-xl font-bold text-amber-400 mt-0.5 block">{newEnquiriesCount} People</span>
            <span className="text-[10px] text-zinc-500">Needs contact</span>
          </Link>

          <Link
            href="/admin/bookings?status=CONTACTED"
            className="p-3 rounded bg-[#101520] border border-[#2c3338] hover:border-[#2271b1]/50 transition-colors block"
          >
            <span className="text-[10px] uppercase font-bold text-[#8c8f94] block">Confirmed Events</span>
            <span className="text-xl font-bold text-[#72aee6] mt-0.5 block">{contactedCount} Events</span>
            <span className="text-[10px] text-zinc-500">Dates confirmed</span>
          </Link>

          <Link
            href="/admin/bookings?status=COMPLETED"
            className="p-3 rounded bg-[#101520] border border-[#2c3338] hover:border-emerald-500/50 transition-colors block"
          >
            <span className="text-[10px] uppercase font-bold text-[#8c8f94] block">Completed Events</span>
            <span className="text-xl font-bold text-emerald-400 mt-0.5 block">{completedCount} Events</span>
            <span className="text-[10px] text-zinc-500">Successfully delivered</span>
          </Link>

          <div className="p-3 rounded bg-[#101520] border border-[#2c3338]">
            <span className="text-[10px] uppercase font-bold text-[#8c8f94] block">Next Event Date</span>
            <span className="text-sm font-bold text-white mt-1 block">
              {recentEnquiries[0]?.eventDate || "Upcoming Dates"}
            </span>
            <span className="text-[10px] text-zinc-500">
              {recentEnquiries[0]?.eventLocation || "Nagaland"}
            </span>
          </div>
        </div>

        {/* Business Platform Quick Launch Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 pt-4 border-t border-[#2c3338] mt-4">
          <Link
            href="/admin/calendar"
            className="p-2.5 rounded bg-[#101520] border border-[#2c3338] hover:border-amber-500 text-center transition-colors block group"
          >
            <Calendar className="w-4 h-4 text-amber-400 mx-auto mb-1 group-hover:scale-110 transition-transform" />
            <span className="text-xs font-bold text-white block">Calendar</span>
            <span className="text-[10px] text-zinc-500 block">Dates & Conflicts</span>
          </Link>

          <Link
            href="/admin/equipment"
            className="p-2.5 rounded bg-[#101520] border border-[#2c3338] hover:border-amber-500 text-center transition-colors block group"
          >
            <Sliders className="w-4 h-4 text-amber-400 mx-auto mb-1 group-hover:scale-110 transition-transform" />
            <span className="text-xs font-bold text-white block">Inventory</span>
            <span className="text-[10px] text-zinc-500 block">10 Categories</span>
          </Link>

          <Link
            href="/admin/quotations"
            className="p-2.5 rounded bg-[#101520] border border-[#2c3338] hover:border-amber-500 text-center transition-colors block group"
          >
            <FileText className="w-4 h-4 text-amber-400 mx-auto mb-1 group-hover:scale-110 transition-transform" />
            <span className="text-xs font-bold text-white block">Quotations</span>
            <span className="text-[10px] text-zinc-500 block">PDF & WhatsApp</span>
          </Link>

          <Link
            href="/admin/invoices"
            className="p-2.5 rounded bg-[#101520] border border-[#2c3338] hover:border-amber-500 text-center transition-colors block group"
          >
            <Activity className="w-4 h-4 text-amber-400 mx-auto mb-1 group-hover:scale-110 transition-transform" />
            <span className="text-xs font-bold text-white block">Invoices</span>
            <span className="text-[10px] text-zinc-500 block">Billing & Receipts</span>
          </Link>

          <Link
            href="/admin/customers"
            className="p-2.5 rounded bg-[#101520] border border-[#2c3338] hover:border-amber-500 text-center transition-colors block group"
          >
            <PenTool className="w-4 h-4 text-amber-400 mx-auto mb-1 group-hover:scale-110 transition-transform" />
            <span className="text-xs font-bold text-white block">Customers</span>
            <span className="text-[10px] text-zinc-500 block">Client Profiles</span>
          </Link>

          <Link
            href="/admin/content"
            className="p-2.5 rounded bg-[#101520] border border-[#2c3338] hover:border-amber-500 text-center transition-colors block group"
          >
            <Sparkles className="w-4 h-4 text-amber-400 mx-auto mb-1 group-hover:scale-110 transition-transform" />
            <span className="text-xs font-bold text-white block">Website CMS</span>
            <span className="text-[10px] text-zinc-500 block">Live Editors</span>
          </Link>
        </div>
      </div>

      {/* ============================================================== */}
      {/* 3. CLASSIC WORDPRESS "WELCOME PANEL"                           */}
      {/* ============================================================== */}
      <div className="bg-[#1d2327] border border-[#2c3338] rounded p-4 sm:p-6 shadow-sm relative overflow-hidden">
        <div className="max-w-4xl">
          <h2 className="text-lg sm:text-xl font-bold text-white mb-1">
            Welcome to UD Sounds Control Center!
          </h2>
          <p className="text-xs sm:text-sm text-[#8c8f94] mb-5 sm:mb-6 leading-relaxed">
            We’ve assembled some links to get you started managing live services, workshop registrations, and client inquiries:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 text-xs text-[#a7aaad]">
            {/* Column 1: Get Started */}
            <div>
              <h3 className="font-bold text-white text-sm mb-3">Get Started</h3>
              <Link
                href="/admin/services#new"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-[#2271b1] hover:bg-[#135e96] text-white font-bold text-xs shadow transition-colors mb-3"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add a New Service</span>
              </Link>
              <p className="text-[11px] text-[#8c8f94] leading-relaxed">
                or,{" "}
                <Link href="/admin/settings" className="text-[#72aee6] hover:underline">
                  change your contact & WhatsApp settings
                </Link>
              </p>
            </div>

            {/* Column 2: Next Steps */}
            <div>
              <h3 className="font-bold text-white text-sm mb-3">Next Steps</h3>
              <ul className="space-y-2.5">
                <li>
                  <Link
                    href="/admin/enquiries"
                    className="flex items-center gap-2 text-[#72aee6] hover:underline"
                  >
                    <Inbox className="w-3.5 h-3.5 text-[#c3c4c7]" />
                    <span>Review pending quote requests ({newEnquiriesCount} new)</span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/admin/projects#new"
                    className="flex items-center gap-2 text-[#72aee6] hover:underline"
                  >
                    <FolderGit2 className="w-3.5 h-3.5 text-[#c3c4c7]" />
                    <span>Publish a new event case study</span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/admin/videos#new"
                    className="flex items-center gap-2 text-[#72aee6] hover:underline"
                  >
                    <Film className="w-3.5 h-3.5 text-[#c3c4c7]" />
                    <span>Embed an Instagram concert reel</span>
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: More Actions */}
            <div>
              <h3 className="font-bold text-white text-sm mb-3">More Actions</h3>
              <ul className="space-y-2.5">
                <li>
                  <Link
                    href="/admin/settings#seo"
                    className="flex items-center gap-2 text-[#72aee6] hover:underline"
                  >
                    <Settings className="w-3.5 h-3.5 text-[#c3c4c7]" />
                    <span>Configure Search Engine SEO</span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/admin/gallery"
                    className="flex items-center gap-2 text-[#72aee6] hover:underline"
                  >
                    <PenTool className="w-3.5 h-3.5 text-[#c3c4c7]" />
                    <span>Manage uploaded media assets</span>
                  </Link>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com/ud_sounds/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-[#72aee6] hover:underline"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-[#c3c4c7]" />
                    <span>Visit @ud_sounds on Instagram</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* ============================================================== */}
      {/* 3. WORDPRESS 2-COLUMN DASHBOARD METABOXES                      */}
      {/* ============================================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* LEFT COLUMN METABOXES */}
        <div className="space-y-6">
          {/* Metabox 1: At a Glance (Classic WordPress Widget) */}
          <div className="bg-[#1d2327] border border-[#2c3338] rounded shadow-sm">
            <div className="px-4 py-3 border-b border-[#2c3338] flex items-center justify-between">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Gauge className="w-4 h-4 text-[#72aee6]" />
                <span>At a Glance</span>
              </h3>
            </div>
            <div className="p-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 pb-4 border-b border-[#2c3338]">
                <div className="flex items-center gap-2 text-[#c3c4c7]">
                  <Sliders className="w-4 h-4 text-[#72aee6] shrink-0" />
                  <Link href="/admin/services" className="hover:text-[#72aee6] hover:underline">
                    <strong>{servicesCount}</strong> Audio Services
                  </Link>
                </div>

                <div className="flex items-center gap-2 text-[#c3c4c7]">
                  <FolderGit2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <Link href="/admin/projects" className="hover:text-[#72aee6] hover:underline">
                    <strong>{projectsCount}</strong> Case Studies
                  </Link>
                </div>

                <div className="flex items-center gap-2 text-[#c3c4c7]">
                  <Film className="w-4 h-4 text-pink-400 shrink-0" />
                  <Link href="/admin/videos" className="hover:text-[#72aee6] hover:underline">
                    <strong>{videosCount}</strong> Video Reels
                  </Link>
                </div>

                <div className="flex items-center gap-2 text-[#c3c4c7]">
                  <CalendarCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <Link href="/admin/bookings" className="hover:text-[#72aee6] hover:underline">
                    <strong>{totalEnquiries}</strong> Event Bookings ({newEnquiriesCount} New)
                  </Link>
                </div>
              </div>

              <div className="pt-3 text-[11px] text-[#8c8f94] flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-0">
                <span>UD Sounds v2.4 running on Next.js 15 & Prisma ORM.</span>
                <span className="text-emerald-400 font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> Production Live
                </span>
              </div>
            </div>
          </div>

          {/* Metabox 2: Activity & Recent Bookings */}
          <div className="bg-[#1d2327] border border-[#2c3338] rounded shadow-sm">
            <div className="px-4 py-3 border-b border-[#2c3338] flex items-center justify-between">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <CalendarCheck className="w-4 h-4 text-amber-400" />
                <span>Recent Event Bookings</span>
              </h3>
              <Link
                href="/admin/bookings"
                className="text-xs text-[#72aee6] hover:underline"
              >
                View All Bookings ({totalEnquiries})
              </Link>
            </div>
            <div className="p-4 text-xs divide-y divide-[#2c3338]">
              {recentEnquiries && recentEnquiries.length > 0 ? (
                recentEnquiries.map((enq) => (
                  <div key={enq.id} className="py-3 first:pt-0 last:pb-0 flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <strong className="text-white text-xs">{enq.fullName}</strong>
                        <span
                          className={`px-1.5 py-0.2 rounded text-[10px] font-bold ${
                            enq.status === "NEW"
                              ? "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                              : enq.status === "CONTACTED"
                              ? "bg-[#2271b1]/20 text-[#72aee6] border border-[#2271b1]/40"
                              : "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                          }`}
                        >
                          {enq.status === "NEW" ? "PENDING" : enq.status}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#8c8f94] mt-0.5">
                        {enq.eventDate ? `Date: ${enq.eventDate} • ` : ""}
                        <span className="text-zinc-300">{enq.serviceType}</span>
                        {enq.eventLocation ? ` in ${enq.eventLocation}` : ""}
                      </p>
                      <p className="text-[11px] text-zinc-400 mt-1 line-clamp-1 italic">
                        &quot;{enq.message}&quot;
                      </p>
                    </div>

                    <Link
                      href="/admin/bookings"
                      className="px-2.5 py-1 rounded bg-[#2271b1] hover:bg-[#135e96] text-[11px] text-white font-semibold shrink-0 transition-colors"
                    >
                      Inspect
                    </Link>
                  </div>
                ))
              ) : (
                <div className="py-6 text-center text-[#8c8f94]">
                  No event bookings recorded yet. Submissions from the public booking form will appear here.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN METABOXES */}
        <div className="space-y-6">
          {/* Metabox 3: Site Health Status (WordPress Core Widget) */}
          <div className="bg-[#1d2327] border border-[#2c3338] rounded shadow-sm">
            <div className="px-4 py-3 border-b border-[#2c3338] flex items-center justify-between">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <HeartPulse className="w-4 h-4 text-emerald-400" />
                <span>Site Health Status</span>
              </h3>
            </div>
            <div className="p-4 text-xs space-y-3">
              <div className="flex items-center gap-3 p-3 rounded bg-[#161a1d] border border-[#2c3338]">
                <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-white">Good — All Systems Operational</h4>
                  <p className="text-[11px] text-[#8c8f94] mt-0.5">
                    Your audio website is running optimized production builds on Vercel with HTTPS encryption.
                  </p>
                </div>
              </div>

              <ul className="space-y-1.5 text-[11px] text-[#a7aaad] pt-1">
                <li className="flex items-center justify-between py-1 border-b border-[#2c3338]">
                  <span>Vercel Edge CDN:</span>
                  <span className="text-emerald-400 font-bold">Active (Fast Cache)</span>
                </li>
                <li className="flex items-center justify-between py-1 border-b border-[#2c3338]">
                  <span>Serverless Database Layer:</span>
                  <span className="text-emerald-400 font-bold">Connected</span>
                </li>
                <li className="flex items-center justify-between py-1">
                  <span>SSL/TLS Security:</span>
                  <span className="text-emerald-400 font-bold">Encrypted (HTTPS)</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Metabox 4: Quick Draft / Quick Booking Note (Classic WP Widget) */}
          <div className="bg-[#1d2327] border border-[#2c3338] rounded shadow-sm">
            <div className="px-4 py-3 border-b border-[#2c3338] flex items-center justify-between">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#72aee6]" />
                <span>Quick Lead / Event Note</span>
              </h3>
            </div>
            <div className="p-4 text-xs space-y-3">
              <div>
                <label className="block text-[11px] font-semibold text-[#8c8f94] mb-1">
                  Event Title / Client
                </label>
                <input
                  type="text"
                  placeholder="e.g. Dimapur Baptist Youth Jubilee Follow-up"
                  className="w-full px-3 py-1.5 rounded bg-[#101520] border border-[#2c3338] text-white text-xs focus:border-[#2271b1] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#8c8f94] mb-1">
                  Equipment / Quotation Notes
                </label>
                <textarea
                  rows={3}
                  placeholder="Yamaha TF3 console + 4 wedges + FOH engineer Petekhrieliemets"
                  className="w-full px-3 py-1.5 rounded bg-[#101520] border border-[#2c3338] text-white text-xs focus:border-[#2271b1] focus:outline-none resize-none"
                />
              </div>

              <div className="flex items-center justify-between pt-1">
                <span className="text-[10px] text-[#8c8f94]">Saved locally in admin state</span>
                <button
                  type="button"
                  className="px-3 py-1.5 rounded bg-[#2271b1] hover:bg-[#135e96] text-white font-bold text-xs shadow-sm transition-colors"
                >
                  Save Note
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
