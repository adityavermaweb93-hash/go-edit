"use client";

import { openBookNowModal } from "./SdsBookNowModal";

interface SdsBookButtonProps {
  label?: string;
  service?: string;
  equipment?: string;
  className?: string;
}

export default function SdsBookButton({
  label = "Book Now",
  service,
  equipment,
  className = "px-7 py-3.5 rounded-md bg-sds-yellow hover:bg-sds-yellowHover text-sds-navy font-bold text-base transition-all shadow-md",
}: SdsBookButtonProps) {
  return (
    <button
      type="button"
      onClick={() => openBookNowModal({ service, equipment })}
      className={className}
    >
      {label}
    </button>
  );
}
