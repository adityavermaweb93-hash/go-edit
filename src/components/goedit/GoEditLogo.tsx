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
  const iconSize = size === "sm" ? 28 : size === "lg" ? 40 : 34;
  const textSize =
    size === "sm" ? "text-lg" : size === "lg" ? "text-2xl" : "text-xl";

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div
        className="relative flex items-center justify-center rounded-xl bg-go-charcoal text-white shadow-sm"
        style={{ width: iconSize, height: iconSize }}
      >
        <svg
          width={iconSize * 0.62}
          height={iconSize * 0.62}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Creative pen-nib & vector frame mark */}
          <path
            d="M12 3L19.5 10.5L15.5 19.5H8.5L4.5 10.5L12 3Z"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M12 3V11"
            stroke="#A3E635"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="12" cy="12.5" r="2" fill="#A3E635" />
          <path
            d="M8 21.5H16"
            stroke="#D4A843"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
        <span
          className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-go-limeBright ring-2 ring-white"
          aria-hidden="true"
        />
      </div>

      <div className="flex flex-col leading-none">
        <div className={`font-display font-bold tracking-tight ${textSize}`}>
          <span className={dark ? "text-white" : "text-go-charcoal"}>Go-</span>
          <span className="text-go-lime">edit</span>
        </div>
        {showTagline && (
          <span
            className={`text-[10px] font-medium tracking-wider uppercase mt-0.5 ${
              dark ? "text-slate-400" : "text-go-muted"
            }`}
          >
            Create. Customize. Share.
          </span>
        )}
      </div>
    </div>
  );
}
