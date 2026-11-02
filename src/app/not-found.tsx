import React from "react";
import Link from "next/link";
import { VolumeX, ArrowLeft, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 bg-audio-grid">
      <div className="max-w-md w-full text-center p-8 rounded-3xl bg-zinc-900/80 border border-white/10 shadow-2xl backdrop-blur-xl">
        <div className="w-16 h-16 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 flex items-center justify-center mx-auto mb-6 shadow-lg shadow-red-500/10">
          <VolumeX className="w-8 h-8" />
        </div>

        <span className="text-xs font-mono font-bold uppercase tracking-widest text-sky-400 px-3 py-1 rounded bg-sky-500/10 border border-sky-500/20">
          Error 404 • Channel Muted
        </span>

        <h1 className="text-3xl font-black text-white mt-4 mb-2">Track Not Found</h1>
        <p className="text-sm text-zinc-400 leading-relaxed mb-8">
          The page or audio resource you are seeking does not exist on the UD Sounds console or may have been relocated.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-xs font-bold text-zinc-950 bg-sky-400 hover:bg-sky-300 transition-all shadow-md active:scale-95"
          >
            <Home className="w-4 h-4" />
            <span>Return to Home</span>
          </Link>
          <Link
            href="/services"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-xs font-semibold text-zinc-300 bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
          >
            <span>Explore Services</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
