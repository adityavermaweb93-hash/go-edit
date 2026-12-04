"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Phone } from "lucide-react";
import { SDS_COMPANY } from "@/lib/sdsData";
import { openBookNowModal } from "./SdsBookNowModal";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Our Equipment", href: "/equipment" },
  { label: "Projects", href: "/projects" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact Us", href: "/contact" },
];

export default function SdsHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const telHref = `tel:${SDS_COMPANY.phonePrimary.replace(/[^0-9+]/g, "")}`;

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-sds-border">
      {/* Top Info Bar */}
      <div className="hidden sm:block bg-sds-navy text-white/90 text-xs py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          <span>{SDS_COMPANY.workingHours} &bull; Lucknow &amp; Uttar Pradesh</span>
          <div className="flex items-center gap-5">
            <a
              href={telHref}
              className="text-sds-yellow font-semibold hover:underline flex items-center gap-1.5"
            >
              <Phone className="w-3.5 h-3.5" />
              {SDS_COMPANY.phonePrimary}
            </a>
            <a
              href={`mailto:${SDS_COMPANY.email}`}
              className="text-white/85 hover:text-sds-yellow transition-colors"
            >
              {SDS_COMPANY.email}
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-18 py-3 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 shrink-0">
          <img
            src={SDS_COMPANY.logo}
            alt={SDS_COMPANY.name}
            width={48}
            height={48}
            className="w-11 h-11 object-contain rounded-md"
          />
          <div className="leading-tight min-w-0">
            <span className="block text-sds-navy font-extrabold text-sm sm:text-lg tracking-tight truncate">
              {SDS_COMPANY.name}
            </span>
            <span className="hidden sm:block text-xs text-sds-muted font-medium">
              Crane Rental &amp; Fabrication
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-sds-navy hover:text-sds-yellowHover border-b-2 border-transparent hover:border-sds-yellow py-1 transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <a
            href={telHref}
            className="hidden xl:inline-flex items-center gap-1.5 text-sm font-bold text-sds-navy hover:text-sds-yellowHover"
          >
            <Phone className="w-4 h-4 text-sds-yellow" />
            {SDS_COMPANY.phonePrimary}
          </a>
          <button
            type="button"
            onClick={() => openBookNowModal()}
            className="inline-flex items-center justify-center px-4 sm:px-5 py-2.5 rounded-md bg-sds-yellow hover:bg-sds-yellowHover text-sds-navy font-bold text-sm transition-all shadow-sm"
          >
            Book Now
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden p-2 rounded-md border border-sds-border text-sds-navy"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-sds-border px-4 py-4 space-y-2 shadow-lg">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2 px-3 rounded-md text-sm font-semibold text-sds-navy hover:bg-sds-grey"
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-2 border-t border-sds-border">
            <a
              href={telHref}
              className="flex items-center gap-2 py-2 px-3 text-sm font-bold text-sds-navy"
            >
              <Phone className="w-4 h-4 text-sds-yellow" />
              Call {SDS_COMPANY.phonePrimary}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
