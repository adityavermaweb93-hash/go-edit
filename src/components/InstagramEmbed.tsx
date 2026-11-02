"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Play, Instagram, ExternalLink, VolumeX, ShieldAlert } from "lucide-react";

interface InstagramEmbedProps {
  id: string;
  title: string;
  description: string;
  embedUrl: string;
  postUrl: string;
  thumbnailUrl: string;
  duration?: string | null;
}

export default function InstagramEmbed({
  title,
  description,
  embedUrl,
  postUrl,
  thumbnailUrl,
  duration,
}: InstagramEmbedProps) {
  const [loadEmbed, setLoadEmbed] = useState(false);
  const [embedError, setEmbedError] = useState(false);

  return (
    <div className="group relative flex flex-col bg-white border border-zinc-200 rounded-2xl overflow-hidden hover:border-zinc-300 hover:shadow-xl transition-all duration-300">
      {/* Media Player / Thumbnail Area */}
      <div className="relative aspect-[9/14] sm:aspect-[9/13] w-full bg-zinc-950 overflow-hidden">
        {!loadEmbed ? (
          <>
            <Image
              src={thumbnailUrl}
              alt={title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105 opacity-90"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            {/* Dark gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

            {/* No Auto Play badge */}
            <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-[11px] text-zinc-200">
              <VolumeX className="w-3 h-3 text-amber-400" />
              <span>Click to Load Reel</span>
            </div>

            {duration && (
              <span className="absolute top-3 right-3 px-2 py-0.5 rounded bg-black/60 backdrop-blur-md border border-white/20 text-[11px] font-mono text-zinc-200">
                {duration}
              </span>
            )}

            {/* Play Button Trigger */}
            <button
              onClick={() => setLoadEmbed(true)}
              className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-zinc-950/90 text-amber-400 hover:text-amber-300 border border-amber-400/40 flex items-center justify-center shadow-xl group-hover:scale-110 active:scale-95 transition-all duration-300"
              aria-label={`Play Reel: ${title}`}
            >
              <Play className="w-7 h-7 fill-current translate-x-0.5" />
            </button>
          </>
        ) : (
          <div className="relative w-full h-full bg-zinc-950 flex flex-col items-center justify-center">
            {!embedError ? (
              <iframe
                src={`${embedUrl}captioned/`}
                className="w-full h-full border-0"
                allowTransparency={true}
                allow="encrypted-media"
                onError={() => setEmbedError(true)}
                title={title}
              />
            ) : (
              <div className="p-6 text-center flex flex-col items-center gap-3">
                <ShieldAlert className="w-8 h-8 text-amber-400" />
                <p className="text-xs text-zinc-300">
                  Instagram embed could not load directly in this browser session.
                </p>
                <a
                  href={postUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-white bg-zinc-900 hover:bg-zinc-800 transition-colors"
                >
                  <Instagram className="w-4 h-4 text-pink-400" />
                  <span>Watch Directly on Instagram</span>
                </a>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Info & Footer */}
      <div className="p-5 flex flex-col justify-between flex-1 gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-pink-50 text-pink-700 border border-pink-200">
              Instagram Reel
            </span>
            <span className="text-xs text-zinc-500">Official Mix / Footage</span>
          </div>
          <h3 className="text-base font-bold text-zinc-950 group-hover:text-amber-600 transition-colors line-clamp-1">
            {title}
          </h3>
          <p className="text-xs text-zinc-600 mt-1 line-clamp-2 leading-relaxed">{description}</p>
        </div>

        <div className="pt-3 border-t border-zinc-100 flex items-center justify-between">
          <a
            href={postUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-pink-700 hover:text-pink-800 transition-colors"
          >
            <Instagram className="w-3.5 h-3.5" />
            <span>Watch on Instagram</span>
            <ExternalLink className="w-3 h-3 opacity-60" />
          </a>

          {!loadEmbed && (
            <button
              onClick={() => setLoadEmbed(true)}
              className="text-xs font-semibold text-zinc-900 hover:text-amber-600 transition-colors"
            >
              Load In-Page
            </button>
          )}
        </div>
      </div>
    </div>
  );
}