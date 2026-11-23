import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { getSiteSettings } from "@/lib/contentStore";
import { ShieldCheck, ChevronRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy | UD Sounds Nagaland",
  description: "Official privacy and data handling policy for UD Sounds sound system rental and workshops.",
  alternates: {
    canonical: "/privacy",
  },
};

export default async function PrivacyPolicyPage() {
  const settings = await getSiteSettings();

  return (
    <div className="pt-28 pb-20 bg-white text-zinc-900 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex items-center gap-2 text-xs text-zinc-500">
            <li>
              <Link href="/" className="hover:text-zinc-900 transition-colors">
                Home
              </Link>
            </li>
            <ChevronRight className="w-3.5 h-3.5 text-zinc-400" />
            <li className="font-semibold text-zinc-900" aria-current="page">
              Privacy Policy
            </li>
          </ol>
        </nav>

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-100 border border-zinc-200 text-xs font-semibold text-zinc-800 mb-4 shadow-xs">
          <ShieldCheck className="w-3.5 h-3.5 text-amber-500" />
          <span>Data Governance & Client Privacy</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-black text-zinc-950 tracking-tight mb-4">
          Privacy Policy
        </h1>
        <p className="text-xs font-mono text-zinc-500 mb-8">
          Last Updated: November 2026 • Effective for all bookings and inquiries with UD Sounds.
        </p>

        <div className="space-y-8 text-sm text-zinc-700 leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-zinc-950">1. Information We Collect</h2>
            <p>
              When you submit a quote inquiry or booking request through our website ({settings.businessName}), we collect contact and event details including your full name, telephone / WhatsApp number, email address, venue address, event date, and specific audio requirements.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-zinc-950">2. How We Use Your Data</h2>
            <p>
              Your contact details are used solely to generate quotations, verify equipment availability, confirm event schedules, provide logistics communication, and issue technical invoices. We do not sell, rent, or trade your personal information with third-party advertising networks.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-zinc-950">3. Media & Event Photography</h2>
            <p>
              All event photography and video clips displayed on our website and social channels (@ud_sounds) originate from official public concerts, church services, and clinics where UD Sounds served as the contracted audio engineering provider.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-zinc-950">4. Contact & Inquiries</h2>
            <p>
              If you have any questions regarding your inquiry records or would like your contact history updated or removed, contact us at:
            </p>
            <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200 font-mono text-xs text-zinc-800 space-y-1">
              <p>Email: {settings.email}</p>
              <p>Phone / WhatsApp: {settings.phone}</p>
              <p>Address: {settings.address}, {settings.city}, {settings.state}, India</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
