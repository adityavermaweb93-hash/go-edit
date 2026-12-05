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
          className="inline-flex items-center gap-2 px-4 py-3 rounded-sm bg-sds-charcoal text-sds-yellow border border-sds-yellow/50 font-bold text-xs uppercase tracking-wider shadow-xl hover:-translate-y-0.5 transition-transform"
          aria-label="Call SDS Crane Services"
        >
          <Phone className="w-4 h-4 shrink-0" />
          <span>Call Now</span>
        </a>
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-3 rounded-sm bg-[#25D366] text-white font-bold text-xs uppercase tracking-wider shadow-xl hover:-translate-y-0.5 transition-transform"
          aria-label="WhatsApp SDS Crane Services"
        >
          <MessageCircle className="w-4 h-4 shrink-0" />
          <span>WhatsApp</span>
        </a>
      </div>

      {/* Mobile Sticky Bottom Action Bar */}
      <div
        className="sm:hidden fixed bottom-0 inset-x-0 z-40 bg-sds-black border-t border-sds-border shadow-[0_-6px_24px_rgba(0,0,0,0.5)] grid grid-cols-3 divide-x divide-sds-border"
        aria-label="Mobile Quick Actions"
      >
        <a
          href={telHref}
          className="flex items-center justify-center gap-1.5 py-3.5 text-white font-bold text-xs uppercase tracking-wider active:bg-sds-charcoal"
        >
          <Phone className="w-4 h-4 text-sds-yellow" />
          <span>Call Now</span>
        </a>
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 py-3.5 text-white font-bold text-xs uppercase tracking-wider active:bg-sds-charcoal"
        >
          <MessageCircle className="w-4 h-4 text-[#25D366]" />
          <span>WhatsApp</span>
        </a>
        <button
          type="button"
          onClick={() => openBookNowModal()}
          className="flex items-center justify-center gap-1.5 py-3.5 bg-sds-yellow text-sds-black font-extrabold text-xs uppercase tracking-wider active:bg-sds-yellowHover"
        >
          <CalendarCheck className="w-4 h-4" />
          <span>Quote</span>
        </button>
      </div>
    </>
  );
}
