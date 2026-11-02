import React from "react";
import Link from "next/link";
import { VolumeX, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 bg-white">
      <div className="max-w-md w-full text-center p-8 rounded-3xl bg-white border border-zinc-200 shadow-xl">
        <div className="w-16 h-16 rounded-full bg-red-50 border border-red-200 text-red-500 flex items-center justify-center mx-auto mb-6 shadow-sm">
          <VolumeX className="w-8 h-8" />
        </div>

        <span className="text-xs font-mono font-bold uppercase tracking-widest text-zinc-700 px-3 py-1 rounded bg-zinc-100 border border-zinc-200">
          Error 404 • Channel Muted
        </span>

        <h1 className="text-3xl font-black text-zinc-950 mt-4 mb-2">Track Not Found</h1>
        <p className="text-sm text-zinc-600 leading-relaxed mb-8">
          The page or audio resource you are seeking does not exist on the UD Sounds console or may have been relocated.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-xs font-bold text-white bg-zinc-950 hover:bg-zinc-800 transition-all shadow-md active:scale-95"
          >
            <Home className="w-4 h-4 text-amber-400" />
            <span>Return to Home</span>
          </Link>
          <Link
            href="/services"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-xs font-semibold text-zinc-800 bg-zinc-100 hover:bg-zinc-200 border border-zinc-200 transition-colors"
          >
            <span>Explore Services</span>
          </Link>
        </div>
      </div>
    </div>
  );
}