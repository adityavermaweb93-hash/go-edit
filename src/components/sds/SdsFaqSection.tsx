"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { SDS_FAQS } from "@/lib/sdsData";

export default function SdsFaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="divide-y divide-sds-border border-y border-sds-border">
      {SDS_FAQS.map((faq, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={faq.question}>
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full py-4 text-left flex items-center justify-between gap-4 font-bold text-white text-sm sm:text-base hover:text-sds-yellow transition-colors"
            >
              <span>{faq.question}</span>
              <Plus
                className={`w-5 h-5 text-sds-yellow shrink-0 transition-transform duration-200 ${
                  isOpen ? "rotate-45" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div className="pb-4 text-sm text-sds-muted leading-relaxed">
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
