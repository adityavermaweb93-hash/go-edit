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
    <div className="group relative flex flex-col bg-zinc-900/60 border border-white/10 rounded-2xl overflow-hidden hover:border-sky-500/30 transition-all duration-300 hover:shadow-2xl hover:shadow-sky-500/5">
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
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/20" />

            {/* No Auto Play badge */}
            <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-[11px] text-zinc-300">
              <VolumeX className="w-3 h-3 text-amber-400" />
              <span>Click to Load Reel</span>
            </div>

            {duration && (
              <span className="absolute top-3 right-3 px-2 py-0.5 rounded bg-black/60 backdrop-blur-md border border-white/10 text-[11px] font-mono text-zinc-300">
                {duration}
              </span>
            )}

            {/* Play Button Trigger */}
            <button
              onClick={() => setLoadEmbed(true)}
              className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-gradient-to-tr from-sky-500 to-sky-400 text-zinc-950 flex items-center justify-center shadow-xl shadow-sky-500/30 group-hover:scale-110 active:scale-95 transition-all duration-300"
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
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-zinc-950 bg-sky-400 hover:bg-sky-300 transition-colors"
                >
                  <Instagram className="w-4 h-4" />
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
            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-pink-500/15 text-pink-400 border border-pink-500/20">
              Instagram Reel
            </span>
            <span className="text-xs text-zinc-500">Official Mix / Footage</span>
          </div>
          <h3 className="text-base font-bold text-white group-hover:text-sky-400 transition-colors line-clamp-1">
            {title}
          </h3>
          <p className="text-xs text-zinc-400 mt-1 line-clamp-2 leading-relaxed">{description}</p>
        </div>

        <div className="pt-3 border-t border-white/5 flex items-center justify-between">
          <a
            href={postUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-pink-300 hover:text-pink-200 transition-colors"
          >
            <Instagram className="w-3.5 h-3.5" />
            <span>Watch on Instagram</span>
            <ExternalLink className="w-3 h-3 opacity-60" />
          </a>

          {!loadEmbed && (
            <button
              onClick={() => setLoadEmbed(true)}
              className="text-xs font-medium text-sky-400 hover:text-sky-300 transition-colors"
            >
              Load In-Page
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
