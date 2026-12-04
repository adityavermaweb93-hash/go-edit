"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";
import {
  Gauge,
  Inbox,
  Sliders,
  FolderGit2,
  Film,
  Image as ImageIcon,
  Settings,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Plus,
  MessageSquare,
  LogOut,
  User,
  Search,
  CheckCircle2,
  HelpCircle,
  SlidersHorizontal,
  Home,
  Menu,
  X,
  FileText,
  CalendarCheck,
  Calendar,
  Package,
  Receipt,
  Users,
  FileEdit,
  Globe,
  ShieldCheck,
  Activity,
  Database,
} from "lucide-react";

interface WordPressAdminShellProps {
  children: React.ReactNode;
  user: {
    username: string;
    email: string;
    name?: string;
  };
  counts: {
    enquiries: number;
    newEnquiries: number;
    services: number;
    projects: number;
    videos: number;
  };
}

export default function WordPressAdminShell({
  children,
  user,
  counts,
}: WordPressAdminShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showScreenOptions, setShowScreenOptions] = useState(false);
  const [showHelp, setShowHelp] = useState(false);

  // If login page, render children raw without the WordPress shell
  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/logout", { method: "POST" });
      router.push("/admin/login");
      router.refresh();
    } catch (e) {
      console.error("Logout failed", e);
    }
  };

  const navMenuItems = [
    {
      label: "Dashboard",
      icon: Gauge,
      href: "/admin",
      subItems: [
        { label: "Overview", href: "/admin" },
        { label: "Site Health", href: "/admin#health" },
      ],
    },
    {
      divider: true,
      label: "OPERATIONS",
    },
    {
      label: "Bookings & Inquiries",
      icon: CalendarCheck,
      href: "/admin/bookings",
      badge: counts.enquiries,
      subItems: [
        { label: `All Inquiries (${counts.enquiries})`, href: "/admin/bookings" },
        { label: `Pending Action (${counts.newEnquiries})`, href: "/admin/bookings?status=NEW" },
        { label: "Confirmed Bookings", href: "/admin/bookings?status=CONFIRMED" },
      ],
    },
    {
      label: "Event Calendar",
      icon: Calendar,
      href: "/admin/calendar",
      subItems: [
        { label: "Schedule & Timeline", href: "/admin/calendar" },
        { label: "Conflict Checker", href: "/admin/calendar" },
      ],
    },
    {
      label: "Equipment Inventory",
      icon: Package,
      href: "/admin/equipment",
      subItems: [
        { label: "Inventory List", href: "/admin/equipment" },
        { label: "Add New Gear", href: "/admin/equipment#new" },
      ],
    },
    {
      label: "Quotations",
      icon: FileText,
      href: "/admin/quotations",
      subItems: [
        { label: "All Quotations", href: "/admin/quotations" },
        { label: "Build New Quote", href: "/admin/quotations?new=true" },
      ],
    },
    {
      label: "Invoices & Billing",
      icon: Receipt,
      href: "/admin/invoices",
      subItems: [
        { label: "Invoice Ledger", href: "/admin/invoices" },
        { label: "Record Payment", href: "/admin/invoices" },
      ],
    },
    {
      label: "Customers",
      icon: Users,
      href: "/admin/customers",
      subItems: [
        { label: "Client Directory", href: "/admin/customers" },
        { label: "Churches & Organizations", href: "/admin/customers" },
      ],
    },
    {
      divider: true,
      label: "SHOWCASE & CONTENT",
    },
    {
      label: "Services",
      icon: Sliders,
      href: "/admin/services",
      subItems: [
        { label: "All Services", href: "/admin/services" },
        { label: "Add Service", href: "/admin/services#new" },
      ],
    },
    {
      label: "Projects & Concerts",
      icon: FolderGit2,
      href: "/admin/projects",
      subItems: [
        { label: "All Case Studies", href: "/admin/projects" },
        { label: "Add Project", href: "/admin/projects#new" },
      ],
    },
    {
      label: "Gallery Media",
      icon: ImageIcon,
      href: "/admin/gallery",
      subItems: [
        { label: "Media Library", href: "/admin/gallery" },
        { label: "Upload Photo", href: "/admin/gallery#upload" },
      ],
    },
    {
      label: "Videos & Reels",
      icon: Film,
      href: "/admin/videos",
      subItems: [
        { label: "All Videos", href: "/admin/videos" },
        { label: "Add Video Link", href: "/admin/videos#new" },
      ],
    },
    {
      label: "Website Content",
      icon: FileEdit,
      href: "/admin/content",
      subItems: [
        { label: "Hero Banner", href: "/admin/content" },
        { label: "About UD Sounds", href: "/admin/content" },
      ],
    },
    {
      label: "Testimonials",
      icon: MessageSquare,
      href: "/admin/testimonials",
      subItems: [
        { label: "Client Reviews", href: "/admin/testimonials" },
        { label: "Add Review", href: "/admin/testimonials" },
      ],
    },
    {
      label: "FAQs",
      icon: HelpCircle,
      href: "/admin/faqs",
      subItems: [
        { label: "All Questions", href: "/admin/faqs" },
        { label: "Add New FAQ", href: "/admin/faqs" },
      ],
    },
    {
      label: "SEO Management",
      icon: Globe,
      href: "/admin/seo",
      subItems: [
        { label: "Meta Tags & SERP", href: "/admin/seo" },
      ],
    },
    {
      divider: true,
      label: "SYSTEM",
    },
    {
      label: "Administrators",
      icon: ShieldCheck,
      href: "/admin/admins",
      subItems: [
        { label: "Users & Roles", href: "/admin/admins" },
      ],
    },
    {
      label: "Activity Logs",
      icon: Activity,
      href: "/admin/activity",
      subItems: [
        { label: "Audit Trail", href: "/admin/activity" },
      ],
    },
    {
      label: "Backup & Restore",
      icon: Database,
      href: "/admin/backup",
      subItems: [
        { label: "Export JSON", href: "/admin/backup" },
        { label: "Restore Data", href: "/admin/backup" },
      ],
    },
    {
      label: "General Settings",
      icon: Settings,
      href: "/admin/settings",
      subItems: [
        { label: "General & Contacts", href: "/admin/settings" },
        { label: "Social Links", href: "/admin/settings#contact" },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-[#101520] text-zinc-200 font-sans antialiased">
      {/* ============================================================== */}
      {/* 1. CLASSIC WORDPRESS 32PX ADMIN BAR (TOP BAR)                  */}
      {/* ============================================================== */}
      <header className="fixed top-0 left-0 right-0 h-9 sm:h-8 bg-[#1d2327] text-[#c3c4c7] z-50 text-[13px] flex items-center justify-between px-2.5 sm:px-3 border-b border-[#2c3338] select-none">
        {/* Left Side */}
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-1 text-[#c3c4c7] hover:text-white"
            aria-label="Toggle WP menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4 text-white" /> : <Menu className="w-4 h-4" />}
          </button>

          {/* WordPress / Brand Logo Icon */}
          <div className="flex items-center gap-1.5 group cursor-pointer">
            <div className="w-4 h-4 rounded-full bg-[#2271b1] flex items-center justify-center text-white text-[10px] font-black">
              W
            </div>
            <span className="hidden xs:inline font-bold text-white group-hover:text-[#72aee6] transition-colors">
              UD Sounds
            </span>
          </div>

          {/* Visit Site */}
          <Link
            href="/"
            target="_blank"
            className="hidden sm:flex items-center gap-1 text-[#c3c4c7] hover:text-[#72aee6] hover:bg-[#13171a] px-2 py-0.5 rounded transition-colors"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Visit Site</span>
            <ExternalLink className="w-3 h-3 opacity-60 ml-0.5" />
          </Link>

          {/* Top Admin Bar: Quick Event Bookings Count */}
          <Link
            href="/admin/bookings"
            className="flex items-center gap-1.5 text-[#c3c4c7] hover:text-white hover:bg-[#13171a] px-2.5 py-0.5 rounded transition-colors text-xs font-semibold"
            title="Total Event Bookings"
          >
            <CalendarCheck className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden sm:inline">Bookings:</span>
            <span className="bg-[#2271b1] text-white text-[11px] font-bold px-1.5 py-0.2 rounded-full leading-none">
              {counts.enquiries}
            </span>
            {counts.newEnquiries > 0 && (
              <span className="bg-[#d63638] text-white text-[10px] font-bold px-1.5 py-0.2 rounded-full leading-none">
                {counts.newEnquiries} new
              </span>
            )}
          </Link>

          {/* + New Quick Action */}
          <div className="relative group hidden md:block">
            <button className="flex items-center gap-1 text-[#c3c4c7] hover:text-[#72aee6] hover:bg-[#13171a] px-2 py-0.5 rounded transition-colors">
              <Plus className="w-3.5 h-3.5" />
              <span>New</span>
            </button>
            <div className="absolute top-full left-0 hidden group-hover:flex flex-col bg-[#2c3338] shadow-lg rounded-b border border-t-0 border-[#3c434a] min-w-[140px] py-1 z-50">
              <Link
                href="/admin/services#new"
                className="px-3 py-1.5 text-xs text-[#c3c4c7] hover:bg-[#2271b1] hover:text-white"
              >
                Audio Service
              </Link>
              <Link
                href="/admin/projects#new"
                className="px-3 py-1.5 text-xs text-[#c3c4c7] hover:bg-[#2271b1] hover:text-white"
              >
                Case Study Project
              </Link>
              <Link
                href="/admin/videos#new"
                className="px-3 py-1.5 text-xs text-[#c3c4c7] hover:bg-[#2271b1] hover:text-white"
              >
                Video / Reel
              </Link>
            </div>
          </div>
        </div>

        {/* Right Side: Howdy, User */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <span className="hidden sm:inline text-xs text-[#c3c4c7]">
              Howdy, <strong className="text-white">{user.name || user.username}</strong>
            </span>
            <div className="w-5 h-5 rounded-full bg-white border border-[#50575e] overflow-hidden relative">
              <Image
                src="https://sdscraneservices.in/wp-content/uploads/sites/7/2022/08/cropped-sds-logo-modified.png"
                alt="SDS Crane Services"
                fill
                className="object-contain"
              />
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-1 text-xs text-[#d63638] hover:text-red-400 hover:bg-[#13171a] px-2 py-0.5 rounded transition-colors"
            title="Log Out of WordPress Console"
          >
            <LogOut className="w-3 h-3" />
            <span className="hidden sm:inline">Log Out</span>
          </button>
        </div>
      </header>

      {/* Mobile Drawer Overlay Backdrop */}
      {mobileMenuOpen && (
        <div
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 bg-black/70 backdrop-blur-xs z-30 md:hidden"
          aria-hidden="true"
        />
      )}

      {/* ============================================================== */}
      {/* 2. CLASSIC WORDPRESS LEFT SIDEBAR (190px / COLLAPSIBLE)        */}
      {/* ============================================================== */}
      <aside
        className={`fixed top-9 sm:top-8 bottom-0 left-0 bg-[#1d2327] border-r border-[#2c3338] z-40 transition-all duration-200 flex flex-col justify-between overflow-y-auto ${
          collapsed ? "w-12" : "w-[240px] md:w-[190px]"
        } ${mobileMenuOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full md:translate-x-0"}`}
      >
        <div className="py-2">
          {/* Mobile Profile Banner */}
          <div className="md:hidden px-3 py-2 border-b border-[#2c3338] mb-2">
            <span className="text-[11px] font-bold text-white block">UD Sounds Admin</span>
            <span className="text-[10px] text-zinc-400 block">{user.email}</span>
          </div>

          {navMenuItems.map((item, idx) => {
            if ("divider" in item && item.divider) {
              if (collapsed) return <div key={idx} className="my-2 border-t border-[#2c3338]" />;
              return (
                <div
                  key={idx}
                  className="px-3 pt-3 pb-1 text-[10px] font-bold tracking-widest text-[#8c8f94] uppercase select-none"
                >
                  {item.label}
                </div>
              );
            }

            const Icon = item.icon!;
            const isActive =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(item.href!);

            return (
              <div key={idx} className="group relative">
                <Link
                  href={item.href!}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-3 py-2 text-[13px] font-medium transition-colors ${
                    isActive
                      ? "bg-[#2271b1] text-white border-l-4 border-white"
                      : "text-[#c3c4c7] hover:bg-[#13171a] hover:text-[#72aee6]"
                  }`}
                  title={collapsed ? item.label : undefined}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Icon className="w-4 h-4 shrink-0" />
                    {!collapsed && <span className="truncate">{item.label}</span>}
                  </div>

                  {!collapsed && item.badge && (
                    <span className="bg-[#d63638] text-white text-[10px] font-bold px-1.5 py-0.2 rounded-full leading-none">
                      {item.badge}
                    </span>
                  )}
                </Link>

                {/* Popout Submenu for Collapsed Mode */}
                {collapsed && (
                  <div className="absolute left-full top-0 hidden group-hover:flex flex-col bg-[#2c3338] shadow-2xl rounded-r border border-l-0 border-[#3c434a] min-w-[170px] py-1 z-50">
                    <div className="px-3 py-1 font-bold text-xs text-white border-b border-[#3c434a]">
                      {item.label}
                    </div>
                    {item.subItems?.map((sub, sIdx) => (
                      <Link
                        key={sIdx}
                        href={sub.href}
                        className="px-3 py-1 text-xs text-[#c3c4c7] hover:bg-[#2271b1] hover:text-white"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Collapse Menu Button (Classic WP Feature) */}
        <div className="hidden md:block border-t border-[#2c3338] p-2 bg-[#191e23]">
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="flex items-center gap-2 text-xs text-[#a7aaad] hover:text-[#72aee6] w-full py-1.5 px-2 rounded transition-colors"
            title="Collapse / Expand Sidebar"
          >
            {collapsed ? (
              <ChevronRight className="w-4 h-4 shrink-0 mx-auto" />
            ) : (
              <>
                <ChevronLeft className="w-4 h-4 shrink-0" />
                <span>Collapse menu</span>
              </>
            )}
          </button>
        </div>
      </aside>

      {/* ============================================================== */}
      {/* 3. MAIN WORDPRESS CONTENT AREA                                 */}
      {/* ============================================================== */}
      <div
        className={`pt-9 sm:pt-8 min-h-screen transition-all duration-200 ${
          collapsed ? "md:pl-12" : "md:pl-[190px]"
        }`}
      >
        {/* Screen Options & Help Toggles Bar (Classic WP Top Right Tabs) */}
        <div className="bg-[#181d28] border-b border-[#252c3b] px-3 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-2 text-xs text-[#8c8f94]">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[10px] sm:text-[11px] text-amber-400">UD Sounds v2.4 (Next.js & Prisma Engine)</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowScreenOptions(!showScreenOptions)}
              className="flex items-center gap-1 px-2 py-0.5 rounded border border-[#2c3338] bg-[#1d2327] hover:bg-[#2c3338] text-[#c3c4c7] transition-colors text-[11px]"
            >
              <span>Screen Options</span>
            </button>
            <button
              onClick={() => setShowHelp(!showHelp)}
              className="flex items-center gap-1 px-2 py-0.5 rounded border border-[#2c3338] bg-[#1d2327] hover:bg-[#2c3338] text-[#c3c4c7] transition-colors text-[11px]"
            >
              <HelpCircle className="w-3 h-3" />
              <span>Help</span>
            </button>
          </div>
        </div>

        {/* Screen Options Collapsible Panel */}
        {showScreenOptions && (
          <div className="bg-[#161c28] border-b border-[#293245] px-4 sm:px-6 py-4 text-xs text-zinc-300 transition-all">
            <h4 className="font-bold text-white mb-2">Screen Elements:</h4>
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input type="checkbox" defaultChecked className="accent-[#2271b1]" />
                <span>Welcome Panel</span>
              </label>
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input type="checkbox" defaultChecked className="accent-[#2271b1]" />
                <span>At a Glance</span>
              </label>
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input type="checkbox" defaultChecked className="accent-[#2271b1]" />
                <span>Recent Enquiries</span>
              </label>
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input type="checkbox" defaultChecked className="accent-[#2271b1]" />
                <span>Quick Draft Note</span>
              </label>
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input type="checkbox" defaultChecked className="accent-[#2271b1]" />
                <span>Site Health</span>
              </label>
            </div>
          </div>
        )}

        {/* Help Collapsible Panel */}
        {showHelp && (
          <div className="bg-[#161c28] border-b border-[#293245] px-4 sm:px-6 py-4 text-xs text-zinc-300 transition-all">
            <h4 className="font-bold text-white mb-1">UD Sounds Control Panel Documentation</h4>
            <p className="text-zinc-400 mb-2 leading-relaxed">
              Manage client inquiries, update services, configure custom flight cases, and manage workshop schedules. Changes update immediately across the live website.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="https://www.instagram.com/ud_sounds/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#72aee6] hover:underline"
              >
                Official Instagram @ud_sounds &rarr;
              </a>
              <a
                href="https://ud-sounds.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#72aee6] hover:underline"
              >
                Production Website &rarr;
              </a>
            </div>
          </div>
        )}

        {/* The Body Page Content */}
        <main className="p-3 sm:p-6 lg:p-8 max-w-7xl mx-auto">{children}</main>
      </div>
    </div>
  );
}
