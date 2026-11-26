"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Instagram, Calendar } from "lucide-react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Equipment", href: "/equipment" },
  { name: "Gallery", href: "/gallery" },
  { name: "Videos", href: "/videos" },
  { name: "About", href: "/about" },
  { name: "Quote", href: "/quote" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const isAdminRoute = pathname.startsWith("/admin");

  if (isAdminRoute) {
    return null; // Admin has its own dedicated navigation
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 w-full z-50 transition-all duration-300 ${
        scrolled || isOpen
          ? "bg-white/98 border-b border-zinc-200 shadow-sm"
          : "bg-white/95 backdrop-blur-md border-b border-zinc-100"
      }`}
    >
      {/* Top Mini Announcement Bar for Jam Room */}
      <div className="bg-gradient-to-r from-zinc-950 via-zinc-900 to-zinc-950 text-white text-[11px] sm:text-xs py-1.5 px-3 sm:px-4 border-b border-amber-500/25 flex items-center justify-center gap-2">
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
          <span className="px-1.5 py-0.2 rounded text-[9px] font-black uppercase tracking-wider bg-amber-500 text-zinc-950">
            NEW
          </span>
        </div>
        <p className="truncate text-zinc-300 font-medium">
          <strong className="text-white">The Jam Room</strong> by UD Sounds is now open at Kuda Village, Dimapur!
        </p>
        <button
          type="button"
          onClick={() => {
            if (typeof window !== "undefined") {
              window.dispatchEvent(new CustomEvent("open-jam-room-modal"));
            }
          }}
          className="ml-1 text-amber-400 hover:text-amber-300 font-bold underline underline-offset-2 shrink-0 cursor-pointer text-[11px]"
        >
          View & Book &rarr;
        </button>
      </div>

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 sm:py-3">
        <div className="flex items-center justify-between gap-4">
          {/* Brand Logo & Name */}
          <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group shrink-0">
            <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden border border-zinc-200 bg-zinc-100 shadow-sm group-hover:border-amber-500 transition-colors shrink-0">
              <Image
                src="/media/logo/ud-sounds-logo.jpg"
                alt="UD Sounds Official Logo"
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="flex flex-col text-left">
              <div className="flex items-center gap-1.5">
                <span className="text-sm sm:text-lg font-black tracking-wider text-zinc-950 uppercase group-hover:text-amber-600 transition-colors">
                  UD Sounds
                </span>
                <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-amber-500 shrink-0" />
              </div>
              <span className="text-[9px] sm:text-[10px] font-mono tracking-widest uppercase text-zinc-500">
                PRO AUDIO • NAGALAND
              </span>
            </div>
          </Link>

          {/* Desktop Nav Items: Centered Oval Container */}
          <nav className="hidden md:flex items-center gap-1 bg-zinc-100/90 border border-zinc-200/80 rounded-full px-2 py-1.5 shadow-inner">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-sm px-4 py-1.5 rounded-full transition-all duration-200 ${
                    isActive
                      ? "bg-white text-zinc-950 font-bold border border-zinc-300 shadow-xs"
                      : "text-zinc-600 hover:text-zinc-950 font-medium hover:bg-zinc-200/60"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right Actions: Instagram + Get a Quote */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <a
              href="https://www.instagram.com/ud_sounds/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl bg-pink-50 border border-pink-200 text-pink-600 hover:text-pink-700 hover:bg-pink-100 transition-all"
              title="Visit @ud_sounds on Instagram"
              aria-label="Instagram profile"
            >
              <Instagram className="w-5 h-5" />
            </a>

            <a
              href="#rent-sound"
              data-rent-sound="true"
              className="relative inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full text-sm font-bold text-white bg-zinc-950 hover:bg-zinc-800 shadow-md transition-all duration-200 active:scale-95 cursor-pointer"
            >
              {/* Waveform Equalizer Icon */}
              <svg
                className="w-4 h-4 text-amber-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              >
                <line x1="4" y1="9" x2="4" y2="15" />
                <line x1="8" y1="6" x2="8" y2="18" />
                <line x1="12" y1="3" x2="12" y2="21" />
                <line x1="16" y1="6" x2="16" y2="18" />
                <line x1="20" y1="9" x2="20" y2="15" />
              </svg>
              <span>Rent Sound</span>
            </a>
          </div>

          {/* Mobile Actions: Quote + Hamburger Menu */}
          <div className="flex md:hidden items-center gap-2 shrink-0">
            <a
              href="#rent-sound"
              data-rent-sound="true"
              className="px-3 py-1.5 rounded-full text-xs font-bold text-white bg-zinc-950 hover:bg-zinc-800 transition-colors cursor-pointer"
            >
              Rent Sound
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-1.5 rounded-lg text-zinc-700 hover:text-zinc-950 hover:bg-zinc-100 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Backdrop & Solid White Dropdown Menu */}
      {isOpen && (
        <>
          <div
            className="md:hidden fixed inset-0 top-[60px] sm:top-[70px] bg-black/40 backdrop-blur-xs z-40 transition-opacity"
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
          />
          <div className="md:hidden fixed inset-x-0 top-[60px] sm:top-[70px] bg-white text-zinc-900 border-b border-zinc-200 shadow-2xl px-5 sm:px-6 py-6 transition-all z-50 max-h-[calc(100vh-70px)] overflow-y-auto rounded-b-3xl">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`text-base font-semibold px-4 py-3.5 rounded-xl transition-all flex items-center justify-between ${
                      isActive
                        ? "bg-amber-50 text-amber-800 font-bold border border-amber-200 shadow-xs"
                        : "text-zinc-800 hover:text-zinc-950 hover:bg-zinc-100"
                    }`}
                  >
                    <span>{link.name}</span>
                    {isActive ? (
                      <span className="w-2 h-2 rounded-full bg-amber-500" />
                    ) : (
                      <span className="text-zinc-400 text-xs font-mono">&rarr;</span>
                    )}
                  </Link>
                );
              })}

              <div className="pt-4 mt-2 border-t border-zinc-200 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    if (typeof window !== "undefined") {
                      window.dispatchEvent(new CustomEvent("open-jam-room-modal"));
                    }
                  }}
                  className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-bold text-amber-950 bg-amber-400 hover:bg-amber-300 shadow-sm active:scale-[0.98] transition-transform cursor-pointer"
                >
                  <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
                  <span>The Jam Room (Kuda Village)</span>
                  <span className="px-1.5 py-0.5 rounded text-[10px] font-black uppercase tracking-wider bg-black text-white">
                    NEW
                  </span>
                </button>

                <a
                  href="https://www.instagram.com/ud_sounds/"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold text-pink-700 bg-pink-50 border border-pink-200 active:scale-[0.98] transition-transform"
                >
                  <Instagram className="w-4 h-4 text-pink-600" />
                  <span>Follow @ud_sounds on Instagram</span>
                </a>

                <a
                  href="#rent-sound"
                  data-rent-sound="true"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center gap-2 px-4 py-3.5 rounded-full text-sm font-bold text-white bg-zinc-950 hover:bg-zinc-800 shadow-lg shadow-zinc-950/20 active:scale-[0.98] transition-transform cursor-pointer"
                >
                  <Calendar className="w-4 h-4 text-amber-400" />
                  <span>Rent Your Sound Now</span>
                </a>
              </div>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
