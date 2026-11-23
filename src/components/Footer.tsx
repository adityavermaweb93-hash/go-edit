import React from "react";
import Link from "next/link";
import Image from "next/image";
import { getSiteSettings } from "@/lib/contentStore";
import { Instagram, MapPin, Radio, Shield, Phone, Mail, MessageCircle } from "lucide-react";

export default async function Footer() {
  const settings = await getSiteSettings();

  const businessName = settings?.businessName || "UD Sounds";
  const aboutText =
    settings?.aboutShort ||
    "Professional live sound reinforcement, custom equipment flight cases, and specialized 2-day Sound System Management workshops for churches and institutions in Dimapur, Medziphema, Kohima, and Nagaland.";
  const phone = settings?.phone || "+91 94360 12345";
  const whatsapp = settings?.whatsappNumber || "919436012345";
  const email = settings?.email || "adityavermaweb93@gmail.com";
  const location = `${settings?.city || "Dimapur"}, ${settings?.state || "Nagaland"}`;
  const instagramUrl = settings?.instagramUrl || "https://www.instagram.com/ud_sounds/";

  return (
    <footer className="relative bg-zinc-50 border-t border-zinc-200 text-zinc-600 overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-32 bg-amber-500/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          {/* Column 1: Brand & Bio */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-3 group w-fit">
              <div className="relative w-10 h-10 rounded-full overflow-hidden border border-zinc-300 bg-white shadow-sm">
                <Image
                  src="/media/logo/ud-sounds-logo.jpg"
                  alt={businessName}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-black tracking-wider text-zinc-950 uppercase group-hover:text-amber-600 transition-colors">
                  {businessName}
                </span>
                <span className="text-[10px] tracking-widest uppercase text-zinc-500 font-semibold">
                  Audio Engineering & Workshops
                </span>
              </div>
            </Link>

            <p className="text-sm text-zinc-600 leading-relaxed max-w-sm">
              {aboutText}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium text-pink-700 bg-pink-50 border border-pink-200 hover:bg-pink-100 transition-colors"
              >
                <Instagram className="w-3.5 h-3.5" />
                <span>@ud_sounds on Instagram</span>
              </a>

              {whatsapp && (
                <a
                  href={`https://wa.me/${whatsapp.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
                    "Hi UD Sounds! I would like to inquire about renting sound / booking an event."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
              )}
            </div>
          </div>

          {/* Column 2: Core Services */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-bold tracking-widest uppercase text-zinc-950">Services</h4>
            <ul className="flex flex-col gap-2 text-sm">
              <li>
                <Link href="/services/sound-system-rental" className="hover:text-zinc-950 transition-colors">
                  Sound System Rental
                </Link>
              </li>
              <li>
                <Link
                  href="/services/church-audio-workshops"
                  className="hover:text-zinc-950 transition-colors"
                >
                  Church Audio Workshops
                </Link>
              </li>
              <li>
                <Link
                  href="/services/custom-flight-cases"
                  className="hover:text-zinc-950 transition-colors"
                >
                  Custom Flight Cases
                </Link>
              </li>
              <li>
                <Link
                  href="/services/foh-audio-engineering"
                  className="hover:text-zinc-950 transition-colors"
                >
                  FOH Audio Engineering
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-bold tracking-widest uppercase text-zinc-950">Explore</h4>
            <ul className="flex flex-col gap-2 text-sm">
              <li>
                <Link href="/equipment" className="hover:text-zinc-950 transition-colors">
                  Equipment Catalogue
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-zinc-950 transition-colors">
                  Concert Gallery & Projects
                </Link>
              </li>
              <li>
                <Link href="/videos" className="hover:text-zinc-950 transition-colors">
                  Reels & Video Mixes
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-zinc-950 transition-colors">
                  About {businessName}
                </Link>
              </li>
              <li>
                <Link href="/quote" className="hover:text-zinc-950 transition-colors">
                  Request a Quotation
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Location & Operating Region */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-bold tracking-widest uppercase text-zinc-950">Region & Contact</h4>
            <div className="flex flex-col gap-2.5 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-zinc-500 shrink-0 mt-0.5" />
                <span className="text-zinc-700">{location}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-500 shrink-0" />
                <a href={`tel:${phone.replace(/\s+/g, "")}`} className="text-zinc-700 hover:text-zinc-950">
                  {phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-500 shrink-0" />
                <a href={`mailto:${email}`} className="text-zinc-700 hover:text-zinc-950 truncate max-w-[180px]">
                  {email}
                </a>
              </div>
              <div className="pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-950 hover:text-amber-600 transition-colors"
                >
                  <span>Submit an Event Enquiry</span>
                  <span>&rarr;</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom divider and sub-footer */}
        <div className="mt-14 pt-8 border-t border-zinc-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} {businessName}. Authentic brand identity sourced from @ud_sounds.</p>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="hover:text-zinc-900 transition-colors">
              Privacy Policy
            </Link>
            <span className="text-zinc-300">•</span>
            <Link href="/terms" className="hover:text-zinc-900 transition-colors">
              Terms & Conditions
            </Link>
            <span className="text-zinc-300">•</span>
            <Link
              href="/admin/login"
              className="inline-flex items-center gap-1 text-zinc-500 hover:text-zinc-900 transition-colors"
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