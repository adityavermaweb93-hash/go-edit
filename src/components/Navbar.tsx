"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Volume2, ShieldCheck, Instagram, ChevronRight } from "lucide-react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Gallery", href: "/gallery" },
  { name: "Videos / Reels", href: "/videos" },
  { name: "Contact & Booking", href: "/contact" },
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
        scrolled
          ? "bg-[#090a0f]/90 backdrop-blur-md border-b border-white/10 shadow-2xl py-3"
          : "bg-transparent py-3.5 sm:py-5"
      }`}
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo & Name */}
          <Link href="/" className="flex items-center gap-2.5 sm:gap-3.5 group shrink-0">
            <div className="relative w-8 h-8 sm:w-10 sm:h-10 rounded-full overflow-hidden border border-sky-400/40 bg-zinc-900 shadow-[0_0_15px_rgba(56,189,248,0.25)] group-hover:border-sky-400 transition-colors">
              <Image
                src="/media/logo/ud-sounds-logo.jpg"
                alt="UD Sounds Official Logo"
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="text-base sm:text-xl font-black tracking-wider text-white uppercase group-hover:text-sky-400 transition-colors">
                  UD Sounds
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
              </div>
              <span className="text-[9px] sm:text-[10px] font-medium tracking-widest uppercase text-zinc-400">
                Pro Audio • Nagaland
              </span>
            </div>
          </Link>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center gap-1 bg-zinc-900/60 border border-white/5 rounded-full px-4 py-1.5 backdrop-blur-md">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-medium px-3.5 py-1.5 rounded-full transition-all duration-200 ${
                    isActive
                      ? "text-sky-400 bg-white/10 shadow-sm"
                      : "text-zinc-300 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="https://www.instagram.com/ud_sounds/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full text-zinc-400 hover:text-white hover:bg-white/5 border border-transparent hover:border-white/10 transition-colors"
              title="Visit @ud_sounds on Instagram"
              aria-label="Instagram profile"
            >
              <Instagram className="w-5 h-5 text-pink-400" />
            </a>

            <Link
              href="/contact"
              className="relative inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-zinc-950 bg-gradient-to-r from-sky-400 to-sky-300 hover:from-sky-300 hover:to-sky-200 shadow-[0_0_20px_rgba(56,189,248,0.3)] transition-all duration-200 active:scale-95"
            >
              <Volume2 className="w-4 h-4" />
              <span>Get a Quote</span>
            </Link>
          </div>

          {/* Mobile Actions: Quote + Hamburger Menu */}
          <div className="flex md:hidden items-center gap-2 shrink-0">
            <Link
              href="/contact"
              className="px-2.5 py-1 rounded-full text-[11px] font-bold text-zinc-950 bg-sky-400 hover:bg-sky-300 transition-colors"
            >
              Quote
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-1.5 rounded-lg text-zinc-300 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden fixed inset-x-0 top-[72px] bg-[#090a0f]/98 backdrop-blur-xl border-b border-white/10 shadow-2xl px-6 py-6 transition-all">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                    isActive
                      ? "text-sky-400 bg-sky-500/10 border border-sky-500/20"
                      : "text-zinc-300 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <span>{link.name}</span>
                  <ChevronRight className="w-4 h-4 opacity-50" />
                </Link>
              );
            })}

            <div className="pt-4 mt-2 border-t border-white/10 flex flex-col gap-3">
              <a
                href="https://www.instagram.com/ud_sounds/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-medium text-pink-300 bg-pink-500/10 border border-pink-500/20 hover:bg-pink-500/20 transition-colors"
              >
                <Instagram className="w-4 h-4" />
                <span>Follow @ud_sounds on Instagram</span>
              </a>

              <Link
                href="/contact"
                className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-bold text-zinc-950 bg-sky-400 hover:bg-sky-300 shadow-[0_0_15px_rgba(56,189,248,0.4)]"
              >
                <Volume2 className="w-4 h-4" />
                <span>Request Booking / Quote</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
