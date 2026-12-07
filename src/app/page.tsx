import Link from "next/link";
import { Phone, MessageCircle, MapPin } from "lucide-react";
import {
  SDS_COMPANY,
  SDS_EQUIPMENT,
  SDS_PROJECTS,
} from "@/lib/sdsData";
import SdsQuoteForm from "@/components/sds/SdsQuoteForm";
import SdsBookButton from "@/components/sds/SdsBookButton";

export default function HomePage() {
  const telHref = `tel:${SDS_COMPANY.phonePrimary.replace(/[^0-9+]/g, "")}`;
  const waHref = `https://wa.me/${SDS_COMPANY.whatsappNumber}?text=${encodeURIComponent(
    SDS_COMPANY.whatsappMessage
  )}`;

  return (
    <>
      {/* 1. Simple Hero */}
      <section className="relative min-h-[60vh] sm:min-h-[70vh] flex items-center overflow-hidden bg-sds-black">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${SDS_COMPANY.heroImage}')` }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(95deg, rgba(7, 9, 12, 0.90) 0%, rgba(7, 9, 12, 0.65) 60%, rgba(7, 9, 12, 0.35) 100%)",
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-3 sm:px-6 py-16 sm:py-24">
          <div className="max-w-2xl">
            <p className="text-sds-yellow font-bold text-xs uppercase tracking-widest mb-3">
              Lucknow &amp; Uttar Pradesh
            </p>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight text-white uppercase mb-4">
              Powering Projects.{" "}
              <span className="text-sds-yellow">Lifting Possibilities.</span>
            </h1>
            <p className="text-sm sm:text-lg text-sds-light/85 mb-7 max-w-lg">
              Crane rentals, JCB services, and industrial steel fabrication.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <SdsBookButton
                label="Book Now"
                className="px-6 py-3 rounded-sm bg-sds-yellow hover:bg-sds-yellowHover text-sds-black font-extrabold text-xs sm:text-sm uppercase tracking-wider transition-colors"
              />
              <a
                href={telHref}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-sm border border-white/60 text-white hover:border-sds-yellow hover:text-sds-yellow font-bold text-xs sm:text-sm uppercase tracking-wider transition-colors"
              >
                <Phone className="w-4 h-4" />
                {SDS_COMPANY.phonePrimary}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Core Equipment & Services (Simple 4-Card Grid) */}
      <section className="py-12 sm:py-16 bg-sds-dark w-full overflow-hidden" id="equipment">
        <div className="w-full max-w-7xl mx-auto px-3 sm:px-6">
          <div className="flex items-end justify-between gap-4 mb-7 border-b border-sds-border pb-4">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white uppercase tracking-tight">
              Equipment &amp; Services
            </h2>
            <Link
              href="/equipment"
              className="text-xs font-bold uppercase tracking-wider text-sds-yellow hover:underline shrink-0"
            >
              View All &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SDS_EQUIPMENT.map((item) => (
              <article
                key={item.id}
                className="relative h-64 sm:h-72 bg-sds-charcoal border border-sds-border hover:border-sds-yellow rounded-sm overflow-hidden group flex flex-col justify-end transition-colors"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, transparent 25%, rgba(7,9,12,0.92) 100%)",
                  }}
                />
                <div className="relative z-10 p-4">
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-sds-yellow mb-1">
                    {item.type}
                  </span>
                  <h3 className="text-base font-bold text-white mb-3">
                    {item.name}
                  </h3>
                  <SdsBookButton
                    label="Book Now"
                    equipment={item.name}
                    className="px-3.5 py-1.5 rounded-sm bg-sds-yellow hover:bg-sds-yellowHover text-sds-black font-extrabold text-xs uppercase tracking-wider transition-colors"
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Simple Highlights Strip */}
      <section className="py-8 bg-sds-charcoal border-y border-sds-border w-full overflow-hidden">
        <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-lg sm:text-xl font-extrabold text-sds-yellow">11+ Projects</div>
            <div className="text-xs text-sds-muted mt-0.5">Lucknow &amp; UP</div>
          </div>
          <div>
            <div className="text-lg sm:text-xl font-extrabold text-sds-yellow">4.9 ★ Rating</div>
            <div className="text-xs text-sds-muted mt-0.5">Google Reviews</div>
          </div>
          <div>
            <div className="text-lg sm:text-xl font-extrabold text-sds-yellow">Skilled Team</div>
            <div className="text-xs text-sds-muted mt-0.5">Experienced Operators</div>
          </div>
          <div>
            <div className="text-lg sm:text-xl font-extrabold text-sds-yellow">24/7 Support</div>
            <div className="text-xs text-sds-muted mt-0.5">Mon–Sat Dispatch</div>
          </div>
        </div>
      </section>

      {/* 4. Recent Projects (Simple 3-Card Row) */}
      <section className="py-12 sm:py-16 bg-sds-dark w-full overflow-hidden" id="projects">
        <div className="w-full max-w-7xl mx-auto px-3 sm:px-6">
          <div className="flex items-end justify-between gap-4 mb-7 border-b border-sds-border pb-4">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white uppercase tracking-tight">
              Recent Projects
            </h2>
            <Link
              href="/projects"
              className="text-xs font-bold uppercase tracking-wider text-sds-yellow hover:underline shrink-0"
            >
              All Projects &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {SDS_PROJECTS.slice(0, 3).map((proj) => (
              <article
                key={proj.slug}
                className="bg-sds-charcoal border border-sds-border rounded-sm overflow-hidden group"
              >
                <div className="aspect-[16/10] bg-sds-black overflow-hidden">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4 flex items-center justify-between gap-2">
                  <h3 className="text-sm sm:text-base font-bold text-white">
                    {proj.title}
                  </h3>
                  <span className="text-xs text-sds-muted shrink-0">
                    {proj.location}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Simple Contact & Quotation */}
      <section className="py-12 sm:py-16 bg-sds-black border-t border-sds-border w-full overflow-hidden" id="quote">
        <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-5">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white uppercase tracking-tight">
              Get a Quick Quote
            </h2>
            <p className="text-sm text-sds-muted">
              Call us directly or send your requirement below.
            </p>

            <div className="space-y-3 text-sm pt-2">
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-sds-yellow shrink-0" />
                <a href={telHref} className="text-white font-bold hover:text-sds-yellow">
                  {SDS_COMPANY.phonePrimary}
                </a>
                <span className="text-sds-muted">/ {SDS_COMPANY.phoneSecondary}</span>
              </div>

              <div className="flex items-center gap-3">
                <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0" />
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white font-semibold hover:text-sds-yellow underline"
                >
                  WhatsApp Us
                </a>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-sds-yellow shrink-0 mt-0.5" />
                <p className="text-sds-muted">{SDS_COMPANY.address}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <SdsQuoteForm />
          </div>
        </div>
      </section>
    </>
  );
}
