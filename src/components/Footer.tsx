import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Instagram, MapPin, Mail, Phone, Volume2, Shield, Radio, Sparkles } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-[#07080c] border-t border-white/10 text-zinc-400 overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-32 bg-sky-500/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          {/* Column 1: Brand & Bio */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-3 group w-fit">
              <div className="relative w-10 h-10 rounded-full overflow-hidden border border-sky-400/40 bg-zinc-900 shadow-md">
                <Image
                  src="/media/logo/ud-sounds-logo.jpg"
                  alt="UD Sounds"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-black tracking-wider text-white uppercase group-hover:text-sky-400 transition-colors">
                  UD Sounds
                </span>
                <span className="text-[10px] tracking-widest uppercase text-zinc-500 font-semibold">
                  Audio Engineering & Workshops
                </span>
              </div>
            </Link>

            <p className="text-sm text-zinc-400 leading-relaxed max-w-sm">
              Professional live sound reinforcement, custom equipment flight cases, and specialized 2-day
              Sound System Management workshops for churches and institutions in Dimapur, Medziphema, Kohima, and Nagaland.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://www.instagram.com/ud_sounds/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium text-pink-300 bg-pink-500/10 border border-pink-500/20 hover:bg-pink-500/20 transition-colors"
              >
                <Instagram className="w-3.5 h-3.5" />
                <span>@ud_sounds on Instagram</span>
              </a>
            </div>
          </div>

          {/* Column 2: Core Services */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-bold tracking-widest uppercase text-white">Services</h4>
            <ul className="flex flex-col gap-2 text-sm">
              <li>
                <Link href="/services#sound-system-rental" className="hover:text-sky-400 transition-colors">
                  Sound System Rental
                </Link>
              </li>
              <li>
                <Link
                  href="/services#church-sound-system-management-workshop"
                  className="hover:text-sky-400 transition-colors"
                >
                  Church Audio Workshops
                </Link>
              </li>
              <li>
                <Link
                  href="/services#sound-system-flight-cases-dealing"
                  className="hover:text-sky-400 transition-colors"
                >
                  Custom Flight Cases
                </Link>
              </li>
              <li>
                <Link
                  href="/services#foh-live-mixing-audio-engineering"
                  className="hover:text-sky-400 transition-colors"
                >
                  FOH Live Mixing
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-bold tracking-widest uppercase text-white">Explore</h4>
            <ul className="flex flex-col gap-2 text-sm">
              <li>
                <Link href="/services" className="hover:text-sky-400 transition-colors">
                  Audio Services & Equipment
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-sky-400 transition-colors">
                  About UD Sounds
                </Link>
              </li>
              <li>
                <Link href="/videos" className="hover:text-sky-400 transition-colors">
                  Reels & Video Mixes
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-sky-400 transition-colors">
                  Get a Quote / Booking
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Location & Operating Region */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-bold tracking-widest uppercase text-white">Region & Contact</h4>
            <div className="flex flex-col gap-2.5 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <span className="text-zinc-300">Dimapur, Medziphema & Kohima, Nagaland</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Radio className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="text-zinc-300">Live Audio & Church Sound</span>
              </div>
              <div className="pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400 hover:text-sky-300 transition-colors"
                >
                  <span>Submit an Event Enquiry</span>
                  <span>&rarr;</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom divider and sub-footer */}
        <div className="mt-14 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} UD Sounds. Authentic brand identity sourced from @ud_sounds.</p>
          <div className="flex items-center gap-4">
            <Link href="/contact" className="hover:text-zinc-400 transition-colors">
              Privacy & Inquiries
            </Link>
            <span className="text-zinc-700">•</span>
            <Link
              href="/admin/login"
              className="inline-flex items-center gap-1 text-zinc-500 hover:text-sky-400 transition-colors"
            >
              <Shield className="w-3 h-3" />
              <span>Admin Portal</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
