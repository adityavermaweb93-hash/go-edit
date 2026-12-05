"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Phone } from "lucide-react";
import { SDS_COMPANY } from "@/lib/sdsData";
import { openBookNowModal } from "./SdsBookNowModal";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Equipment", href: "/equipment" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Gallery", href: "/gallery" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function SdsHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const telHref = `tel:${SDS_COMPANY.phonePrimary.replace(/[^0-9+]/g, "")}`;

  return (
    <header className="sticky top-0 z-50 bg-sds-dark/95 backdrop-blur-sm border-b border-sds-border">
      {/* Top Info Bar */}
      <div className="hidden sm:block bg-sds-black text-sds-muted text-xs py-2 border-b border-sds-border/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          <span className="uppercase tracking-wider font-medium">
            {SDS_COMPANY.workingHours} &bull; Chinhat, Lucknow &amp; Uttar Pradesh
          </span>
          <div className="flex items-center gap-6">
            <a
              href={telHref}
              className="text-sds-yellow font-bold hover:underline flex items-center gap-1.5"
            >
              <Phone className="w-3.5 h-3.5" />
              {SDS_COMPANY.phonePrimary}
            </a>
            <a
              href={`mailto:${SDS_COMPANY.email}`}
              className="text-sds-light/80 hover:text-sds-yellow transition-colors"
            >
              {SDS_COMPANY.email}
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 py-3 flex items-center justify-between gap-2 sm:gap-4">
        <Link href="/" className="flex items-center gap-3 shrink-0 min-w-0">
          <img
            src={SDS_COMPANY.logo}
            alt={SDS_COMPANY.name}
            width={44}
            height={44}
            className="w-10 h-10 object-contain rounded bg-white p-0.5 shrink-0"
          />
          <div className="leading-tight min-w-0">
            <span className="block text-white font-extrabold text-sm sm:text-base uppercase tracking-wide truncate">
              {SDS_COMPANY.name}
            </span>
            <span className="hidden sm:block text-[11px] text-sds-muted uppercase tracking-wider">
              Heavy Lifting &amp; Fabrication
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-xs font-bold uppercase tracking-wider text-sds-light/85 hover:text-sds-yellow py-1 transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={telHref}
            className="hidden xl:inline-flex items-center gap-1.5 text-xs font-bold text-white hover:text-sds-yellow transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-sds-yellow" />
            {SDS_COMPANY.phonePrimary}
          </a>
          <button
            type="button"
            onClick={() => openBookNowModal()}
            className="px-4 sm:px-5 py-2.5 rounded-sm bg-sds-yellow hover:bg-sds-yellowHover text-sds-black font-extrabold text-xs sm:text-sm uppercase tracking-wider transition-colors"
          >
            Request Quote
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden p-2 rounded-sm border border-sds-border text-white hover:border-sds-yellow"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-sds-charcoal border-t border-sds-border px-4 py-4 space-y-1">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 px-3 text-sm font-bold uppercase tracking-wider text-white hover:text-sds-yellow border-b border-sds-border/40"
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-3">
            <a
              href={telHref}
              className="flex items-center gap-2 py-2 px-3 text-sm font-bold text-sds-yellow"
            >
              <Phone className="w-4 h-4" />
              Call {SDS_COMPANY.phonePrimary}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
