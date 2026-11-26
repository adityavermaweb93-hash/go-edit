import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getServices, getSiteSettings } from "@/lib/contentStore";
import {
  Volume2,
  CheckCircle2,
  Sliders,
  ArrowRight,
  HelpCircle,
  Calendar,
  ShieldCheck,
  MapPin,
  ChevronRight,
  MessageCircle,
} from "lucide-react";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL && !process.env.NEXT_PUBLIC_SITE_URL.includes("localhost")
    ? process.env.NEXT_PUBLIC_SITE_URL
    : process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://ud-sounds.vercel.app";

export const metadata: Metadata = {
  title: "Sound System Rentals & Church Audio Workshops in Nagaland",
  description:
    "Explore professional audio services by UD Sounds in Nagaland: Live concert sound system rentals, 2-Day Church Sound System Management Workshops, custom flight cases, and FOH live audio engineering across Dimapur, Medziphema & Kohima.",
  keywords: [
    "sound system rental Nagaland",
    "sound system rental Dimapur",
    "sound system rental Kohima",
    "church sound system management workshop",
    "church sound workshop Nagaland",
    "basic sound system management",
    "custom flight cases Nagaland",
    "road cases Dimapur",
    "Yamaha TF digital mixer rental",
    "live sound reinforcement Nagaland",
    "FOH mixing engineer Dimapur",
    "concert audio production Nagaland",
  ],
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "Professional Sound System Rental & Church Audio Workshops | UD Sounds",
    description:
      "Tour-grade concert audio rentals, church sound management workshops, custom flight cases, and FOH mixing across Dimapur, Kohima, and Nagaland.",
    url: "/services",
    images: [
      {
        url: "/media/gallery/town-baptist-youth-golden-jubilee.jpg",
        width: 1200,
        height: 630,
        alt: "UD Sounds Live Sound Production in Nagaland",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Audio Services & Sound System Rental | UD Sounds Nagaland",
    description:
      "Concert sound rentals, church sound workshops, custom flight cases, and pro live audio mixing across Nagaland.",
    images: ["/media/gallery/town-baptist-youth-golden-jubilee.jpg"],
  },
};

const faqs = [
  {
    question: "What sound system equipment does UD Sounds provide for events in Nagaland?",
    answer:
      "UD Sounds supplies tour-grade line arrays, point-source speaker clusters, high-headroom subwoofers, digital mixing consoles (including the Yamaha TF series), stage monitoring systems, multi-channel wireless microphones, and certified sound engineers for live concerts, church jubilees, conferences, and outdoor ceremonies across Dimapur, Kohima, and Medziphema.",
  },
  {
    question: "What is included in the 2-Day Church Sound System Management Workshop?",
    answer:
      "Our signature 2-Day intensive training is conducted directly at your church sanctuary or hall. We train choir coordinators, audio ministry volunteers, and sound technicians on digital console operation (gain staging, parametric EQ, compression), feedback prevention, choir micing techniques, cabling hygiene, and venue-specific room acoustic tuning.",
  },
  {
    question: "Do you manufacture custom road/flight cases for audio mixers and delicate gear?",
    answer:
      "Yes. UD Sounds designs and fabricates heavy-duty custom flight cases using industrial aluminum extrusions, recessed steel butterfly latches, shock-absorbing high-density EVA foam, and heavy-duty casters. We build tailored cases for digital mixers (Yamaha TF, Allen & Heath, Behringer), 19-inch amplifier racks, wireless mic vaults, and snake cables.",
  },
  {
    question: "Can UD Sounds provide Front-of-House (FOH) engineers for our event?",
    answer:
      "Yes. In addition to renting audio gear, UD Sounds provides experienced live audio engineers and stage technicians who manage multitrack board recordings, dynamic frequency balance, stage monitoring, and live FOH mixing for touring bands, choir festivals, and regional jubilees.",
  },
  {
    question: "How can I book sound services or inquire about workshop availability?",
    answer:
      "You can submit an online request through our Contact page, or reach out directly on WhatsApp (+91 98620 00000) or Instagram (@ud_sounds). We provide tailored quotations based on your event date, venue location, and estimated audience scale.",
  },
];

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function ServicesPage() {
  const allServices = await getServices();
  const services = allServices.filter((s) => s.isPublished);

  // Schema.org Structured Data
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": SITE_URL,
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Services",
        "item": `${SITE_URL}/services`,
      },
    ],
  };

  const servicesJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Professional Audio Services by UD Sounds",
    "description":
      "Concert sound system rentals, 2-day church sound workshops, custom flight cases, and live audio engineering in Nagaland.",
    "itemListElement": services.map((service: any, index: number) => ({
      "@type": "ListItem",
      "position": index + 1,
      "item": {
        "@type": "Service",
        "name": service.title,
        "description": service.shortDesc || service.fullDesc,
        "provider": {
          "@type": "LocalBusiness",
          "name": "UD Sounds",
          "url": SITE_URL,
          "telephone": "+919862000000",
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "Dimapur",
            "addressRegion": "Nagaland",
            "addressCountry": "IN",
          },
        },
        "areaServed": [
          { "@type": "City", "name": "Dimapur" },
          { "@type": "City", "name": "Kohima" },
          { "@type": "City", "name": "Medziphema" },
          { "@type": "AdministrativeArea", "name": "Nagaland" },
        ],
      },
    })),
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer,
      },
    })),
  };

  return (
    <div className="pt-28 pb-20 bg-white text-zinc-900 min-h-screen">
      {/* Schema.org Structured Data Injection */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Header */}
      <section className="relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-16 text-left">
        {/* Breadcrumb visual navigation */}
        <nav aria-label="Breadcrumb" className="mb-4">
          <ol className="flex items-center gap-2 text-xs text-zinc-500">
            <li>
              <Link href="/" className="hover:text-zinc-900 transition-colors">
                Home
              </Link>
            </li>
            <ChevronRight className="w-3.5 h-3.5 text-zinc-400" />
            <li className="font-semibold text-zinc-900" aria-current="page">
              Services
            </li>
          </ol>
        </nav>

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-100 border border-zinc-200 text-xs font-semibold text-zinc-800 mb-4 shadow-xs">
          <Sliders className="w-3.5 h-3.5 text-amber-500" />
          <span>Professional Audio Offerings • Nagaland</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-black text-zinc-950 tracking-tight">
          Sound System Rental & Audio Engineering Services
        </h1>
        <p className="text-zinc-600 text-base sm:text-lg mt-3 max-w-3xl leading-relaxed">
          From full concert stage reinforcement at church jubilees to specialized 2-Day Church Sound System Management Workshops and custom road cases across Dimapur, Medziphema, and Kohima.
        </p>
      </section>

      {/* Services List */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16 mb-24">
        {/* NEW LAUNCH SPOTLIGHT: The Jam Room */}
        <div className="rounded-3xl bg-gradient-to-r from-zinc-950 via-zinc-900 to-zinc-950 text-white p-6 sm:p-10 border border-amber-500/30 shadow-xl overflow-hidden relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center text-left">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-400 text-xs font-bold uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                <span>Newly Launched Facility</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">
                THE <span className="text-red-500">JAM ROOM</span> BY UD SOUNDS
              </h2>
              <p className="text-amber-400 font-semibold text-xs sm:text-sm">
                Rehearse • Record • Perform — The Courtyard, Kuda Village (Near Greenwood School), Dimapur
              </p>
              <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed">
                Professional private rehearsal & studio recording room featuring calibrated sound system equipment, pro mic setup, Pearl acoustic drums, Yamaha digital mixing desk, and comfortable acoustic treatment. Perfect for live bands, church worship teams, and gospel choirs.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href="#jam-room"
                  data-jam-room="true"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold text-zinc-950 bg-amber-400 hover:bg-amber-300 transition-all cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Open Jam Room Pop-up & Details</span>
                </a>
                <a
                  href="https://wa.me/919436012345?text=Hi%20UD%20Sounds!%20I%20am%20interested%20in%20booking%20a%20slot%20at%20THE%20JAM%20ROOM%20(Kuda%20Village)."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-500 transition-all"
                >
                  <MessageCircle className="w-4 h-4 fill-white text-emerald-600" />
                  <span>WhatsApp Inquiry</span>
                </a>
              </div>
            </div>
            <div className="lg:col-span-5 flex justify-center">
              <a
                href="#jam-room"
                data-jam-room="true"
                className="relative w-full max-w-xs aspect-[4/5] rounded-2xl overflow-hidden border border-amber-500/40 shadow-lg group cursor-pointer block"
              >
                <Image
                  src="/media/jam-room/the-jam-room-poster.jpg"
                  alt="The Jam Room Launch Poster"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="320px"
                />
              </a>
            </div>
          </div>
        </div>
        {services.map((service: any, index: number) => {
          let features: string[] = [];
          try {
            features = JSON.parse(service.features);
          } catch (e) {
            features = [];
          }

          const isEven = index % 2 === 0;

          return (
            <div
              key={service.id}
              id={service.slug}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center p-6 sm:p-10 rounded-3xl bg-zinc-50/70 border border-zinc-200 shadow-sm ${
                isEven ? "" : "lg:flex-row-reverse"
              }`}
            >
              {/* Image side */}
              <div className={`lg:col-span-5 ${isEven ? "" : "lg:order-2"}`}>
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-zinc-100 border border-zinc-200 shadow-md group">
                  <Image
                    src={service.imageUrl}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 500px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <span className="absolute bottom-4 left-4 text-xs font-mono text-white bg-black/70 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                    UD Sounds Official Work
                  </span>
                </div>
              </div>

              {/* Content side */}
              <div className={`lg:col-span-7 flex flex-col gap-5 text-left ${isEven ? "" : "lg:order-1"}`}>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-amber-700 uppercase tracking-widest px-2.5 py-1 rounded bg-amber-50 border border-amber-200">
                    Service {index + 1}
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-bold text-zinc-950 tracking-tight">
                  {service.title}
                </h2>

                <p className="text-zinc-600 text-sm sm:text-base leading-relaxed">
                  {service.fullDesc}
                </p>

                {features.length > 0 && (
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-3">
                      Key Deliverables & Specifications:
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {features.map((feat, i) => (
                        <div key={i} className="flex items-start gap-2.5 text-xs text-zinc-700">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="pt-3 flex flex-wrap items-center gap-4">
                  {service.slug === "sound-system-rental" && (
                    <Link
                      href="/services/sound-system-rental"
                      className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full text-xs font-bold text-zinc-950 bg-amber-500/10 border border-amber-500/20 hover:bg-amber-500/20 transition-all text-amber-900"
                    >
                      <span>Dedicated Rental Specs</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                  {service.slug === "church-sound-system-management-workshop" && (
                    <Link
                      href="/services/church-audio-workshops"
                      className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full text-xs font-bold text-zinc-950 bg-amber-500/10 border border-amber-500/20 hover:bg-amber-500/20 transition-all text-amber-900"
                    >
                      <span>Complete Workshop Syllabus</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                  {service.slug === "sound-system-flight-cases-dealing" && (
                    <Link
                      href="/services/custom-flight-cases"
                      className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full text-xs font-bold text-zinc-950 bg-amber-500/10 border border-amber-500/20 hover:bg-amber-500/20 transition-all text-amber-900"
                    >
                      <span>Custom Flight Case Fabrication</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                  {service.slug === "foh-live-mixing-audio-engineering" && (
                    <Link
                      href="/services/foh-audio-engineering"
                      className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full text-xs font-bold text-zinc-950 bg-amber-500/10 border border-amber-500/20 hover:bg-amber-500/20 transition-all text-amber-900"
                    >
                      <span>FOH Engineering Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  )}

                  <a
                    href="#rent-sound"
                    data-rent-sound="true"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold text-white bg-zinc-950 hover:bg-zinc-800 transition-all shadow-md active:scale-95 cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4 text-amber-400" />
                    <span>Request a Quote for This Service</span>
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* Workshop Highlight Section */}
      <section className="py-16 bg-zinc-100/70 border-t border-zinc-200 mb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 sm:p-12 rounded-3xl bg-white border border-zinc-200 shadow-xl flex flex-col lg:flex-row items-center justify-between gap-10">
            <div className="max-w-2xl text-left">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-600 mb-2 block">
                Churches & Institutions Special
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-zinc-950">
                Book a 2-Day Basic Sound System Management Workshop
              </h3>
              <p className="text-zinc-600 text-sm mt-3 leading-relaxed">
                Empower your church choir, sound operators, and audio ministry volunteers with practical, hands-on
                training. We bring the curriculum to your sanctuary, coaching your team directly on your mixers (such as Yamaha TF series)
                and addressing your venue&apos;s specific acoustic challenges.
              </p>
              <div className="flex flex-wrap gap-3 mt-4 text-xs font-mono text-zinc-700">
                <span className="bg-zinc-100 px-3 py-1 rounded border border-zinc-200">✓ 2 Full Days of Training</span>
                <span className="bg-zinc-100 px-3 py-1 rounded border border-zinc-200">✓ Console & Gain Staging Drills</span>
                <span className="bg-zinc-100 px-3 py-1 rounded border border-zinc-200">✓ Feedback Elimination</span>
              </div>
            </div>

            <Link
              href="/contact?service=Sound%20System%20Management%20Workshop%20for%20Churches%20%26%20Institutions"
              className="px-8 py-4 rounded-full text-sm font-bold text-white bg-zinc-950 hover:bg-zinc-800 transition-all shrink-0 shadow-lg active:scale-95"
            >
              Inquire About Workshop Dates
            </Link>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions (SEO & Customer Confidence) */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto mb-20 text-left">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-100 border border-zinc-200 text-xs font-semibold text-zinc-800 mb-4 shadow-xs">
          <HelpCircle className="w-3.5 h-3.5 text-amber-500" />
          <span>Frequently Asked Questions</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-black text-zinc-950 tracking-tight mb-4">
          Frequently Asked Questions About Our Audio Services
        </h2>
        <p className="text-zinc-600 text-sm sm:text-base mb-10 max-w-2xl leading-relaxed">
          Everything you need to know about sound system rentals, custom flight cases, church workshops, and live event engineering across Nagaland.
        </p>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <details
              key={index}
              className="group p-6 rounded-2xl bg-zinc-50 border border-zinc-200 transition-colors open:bg-white open:border-zinc-300 open:shadow-md cursor-pointer"
            >
              <summary className="flex items-center justify-between font-bold text-base sm:text-lg text-zinc-950 list-none">
                <span>{faq.question}</span>
                <span className="ml-4 shrink-0 text-zinc-400 group-open:rotate-180 transition-transform">
                  ▼
                </span>
              </summary>
              <p className="mt-4 text-sm sm:text-base text-zinc-600 leading-relaxed pt-2 border-t border-zinc-100">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* Ready to Book Bottom Call to Action */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="p-8 sm:p-12 rounded-3xl bg-zinc-950 text-white text-center flex flex-col items-center">
          <span className="text-xs font-mono text-amber-400 uppercase tracking-widest mb-3">
            Ready to Partner With UD Sounds?
          </span>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight max-w-2xl">
            Book Audio Equipment or Schedule a Church Workshop Today
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base max-w-xl mt-3 mb-8">
            Tell us about your event, venue dimensions, and audio requirements for a customized quote.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="px-8 py-3.5 rounded-full text-xs font-bold text-zinc-950 bg-amber-400 hover:bg-amber-300 transition-colors shadow-lg active:scale-95"
            >
              Get Free Quotation
            </Link>
            <Link
              href="/gallery"
              className="px-8 py-3.5 rounded-full text-xs font-semibold text-white bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 transition-colors"
            >
              View Our Recent Work
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
