import React from "react";

interface GoEditLogoProps {
  showTagline?: boolean;
  size?: "sm" | "md" | "lg";
  dark?: boolean;
}

export function GoEditLogo({
  showTagline = false,
  size = "md",
  dark = false,
}: GoEditLogoProps) {
  const imgHeight = size === "sm" ? 32 : size === "lg" ? 56 : 42;

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/go-edit-logo.jpg"
        alt="Go-edit"
        style={{ height: imgHeight, width: "auto" }}
        className="rounded-lg object-contain bg-white"
      />
      {showTagline && (
        <span
          className={`text-[10px] font-semibold tracking-wider uppercase ${
            dark ? "text-slate-400" : "text-go-muted"
          }`}
        >
          Create. Customize. Share.
        </span>
      )}
    </div>
  );
}
