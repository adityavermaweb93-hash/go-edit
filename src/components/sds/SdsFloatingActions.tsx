"use client";

import { Phone, MessageCircle, CalendarCheck } from "lucide-react";
import { SDS_COMPANY } from "@/lib/sdsData";
import { openBookNowModal } from "./SdsBookNowModal";

export default function SdsFloatingActions() {
  const telHref = `tel:${SDS_COMPANY.phonePrimary.replace(/[^0-9+]/g, "")}`;
  const waHref = `https://wa.me/${SDS_COMPANY.whatsappNumber}?text=${encodeURIComponent(
    SDS_COMPANY.whatsappMessage
  )}`;

  return (
    <>
      {/* Desktop / Tablet Floating Buttons */}
      <div
        className="hidden sm:flex fixed bottom-5 right-5 z-40 flex-col gap-2.5"
        aria-label="Quick Contact Buttons"
      >
        <a
          href={telHref}
          className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-sds-navy text-sds-yellow border border-sds-yellow/40 font-bold text-sm shadow-lg hover:-translate-y-0.5 transition-transform"
          aria-label="Call SDS Crane Services"
        >
          <Phone className="w-4 h-4 shrink-0" />
          <span>Call Now</span>
        </a>
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#25D366] text-white font-bold text-sm shadow-lg hover:-translate-y-0.5 transition-transform"
          aria-label="WhatsApp SDS Crane Services"
        >
          <MessageCircle className="w-4 h-4 shrink-0" />
          <span>WhatsApp</span>
        </a>
      </div>

      {/* Mobile Sticky Bottom Action Bar */}
      <div
        className="sm:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-sds-border shadow-[0_-4px_20px_rgba(16,28,44,0.12)] grid grid-cols-3 divide-x divide-sds-border"
        aria-label="Mobile Quick Actions"
      >
        <a
          href={telHref}
          className="flex items-center justify-center gap-1.5 py-3 text-sds-navy font-bold text-xs active:bg-sds-grey"
        >
          <Phone className="w-4 h-4 text-sds-navy" />
          <span>Call</span>
        </a>
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 py-3 text-[#145a32] font-bold text-xs active:bg-sds-grey"
        >
          <MessageCircle className="w-4 h-4 text-[#25D366]" />
          <span>WhatsApp</span>
        </a>
        <button
          type="button"
          onClick={() => openBookNowModal()}
          className="flex items-center justify-center gap-1.5 py-3 bg-sds-yellow text-sds-navy font-extrabold text-xs active:bg-sds-yellowHover"
        >
          <CalendarCheck className="w-4 h-4" />
          <span>Book Now</span>
        </button>
      </div>
    </>
  );
}
