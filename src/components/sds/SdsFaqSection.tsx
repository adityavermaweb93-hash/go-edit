"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { SDS_FAQS } from "@/lib/sdsData";

export default function SdsFaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {SDS_FAQS.map((faq, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div
            key={faq.question}
            className="bg-white border border-sds-border rounded-lg overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-bold text-sds-navy text-base hover:bg-sds-grey/50 transition-colors"
            >
              <span>{faq.question}</span>
              <Plus
                className={`w-5 h-5 text-sds-yellow shrink-0 transition-transform duration-200 ${
                  isOpen ? "rotate-45" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div className="px-5 pb-4 text-sm sm:text-base text-sds-muted leading-relaxed">
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
