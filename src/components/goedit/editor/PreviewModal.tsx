"use client";

import React from "react";
import { X } from "lucide-react";

interface PreviewModalProps {
  open: boolean;
  title: string;
  previewDataUrl: string | null;
  onClose: () => void;
}

export function PreviewModal({
  open,
  title,
  previewDataUrl,
  onClose,
}: PreviewModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-black/85 backdrop-blur-md p-4 sm:p-8 animate-fade-up">
      <div className="flex items-center justify-between text-white mb-4">
        <div>
          <p className="text-xs uppercase tracking-wider text-go-limeBright font-semibold">
            Design Preview
          </p>
          <h2 className="text-lg font-bold">{title}</h2>
        </div>
        <button
          onClick={onClose}
          className="rounded-xl bg-white/10 p-2.5 text-white hover:bg-white/20 transition"
          aria-label="Close preview"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 flex items-center justify-center overflow-hidden">
        {previewDataUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={previewDataUrl}
            alt={title}
            className="max-h-full max-w-full rounded-xl shadow-2xl object-contain"
          />
        ) : (
          <p className="text-sm text-slate-300">Generating preview...</p>
        )}
      </div>
    </div>
  );
}
