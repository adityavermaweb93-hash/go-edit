import Link from "next/link";
import { Phone, MessageCircle, MapPin, ArrowRight } from "lucide-react";
import {
  SDS_COMPANY,
  SDS_WHY_CHOOSE,
  SDS_STATS,
} from "@/lib/sdsData";
import SdsEquipmentSection from "@/components/sds/SdsEquipmentSection";
import SdsGallerySection from "@/components/sds/SdsGallerySection";
import SdsFaqSection from "@/components/sds/SdsFaqSection";
import SdsQuoteForm from "@/components/sds/SdsQuoteForm";
import SdsBookButton from "@/components/sds/SdsBookButton";
import SdsAnimations from "@/components/sds/SdsAnimations";
import SdsTestimonialsSlider from "@/components/sds/SdsTestimonialsSlider";

const MARQUEE_ITEMS = [
  "Telescopic Cranes",
  "Rough Terrain Cranes",
  "JCB Earthmoving Services",
  "Steel Work & Fabrication",
  "Lucknow & Uttar Pradesh",
];

export default function HomePage() {
  const telHref = `tel:${SDS_COMPANY.phonePrimary.replace(/[^0-9+]/g, "")}`;
  const waHref = `https://wa.me/${SDS_COMPANY.whatsappNumber}?text=${encodeURIComponent(
    SDS_COMPANY.whatsappMessage
  )}`;

  return (
    <>
      <SdsAnimations />

      {/* 1. Hero Section */}
      <section className="sds-hero relative min-h-[62vh] sm:min-h-[75vh] flex items-center overflow-hidden bg-sds-black">
        <div
          className="sds-hero__bg absolute inset-0 bg-cover bg-center will-change-transform"
          style={{ backgroundImage: `url('${SDS_COMPANY.heroImage}')` }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(95deg, rgba(7, 9, 12, 0.92) 0%, rgba(7, 9, 12, 0.72) 55%, rgba(7, 9, 12, 0.4) 100%)",
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-3 sm:px-6 py-16 sm:py-28">
          <div className="max-w-3xl">
            <p className="text-sds-yellow font-bold text-xs sm:text-sm uppercase tracking-[0.2em] mb-4">
              SDS Crane Services &bull; Lucknow, Uttar Pradesh
            </p>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.05] text-white uppercase mb-5">
              POWERING PROJECTS.{" "}
              <span className="text-sds-yellow block sm:inline">
                LIFTING POSSIBILITIES.
              </span>
            </h1>
            <p className="text-sm sm:text-lg text-sds-light/85 max-w-lg mb-6 leading-relaxed">
              Cranes, JCB &amp; steel fabrication across Lucknow and UP.
            </p>
            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href="#equipment"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-sm bg-sds-yellow hover:bg-sds-yellowHover text-sds-black font-extrabold text-xs sm:text-sm uppercase tracking-wider transition-colors"
              >
                <span>Explore Equipment</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <SdsBookButton
                label="Request a Quote"
                className="px-6 py-3.5 rounded-sm border border-white/60 text-white hover:border-sds-yellow hover:text-sds-yellow font-bold text-xs sm:text-sm uppercase tracking-wider transition-colors"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Moving Horizontal Service Text Strip */}
      <div className="sds-marquee-wrap w-full max-w-full bg-sds-yellow text-sds-black py-3 overflow-hidden border-y border-sds-yellowHover">
        <div className="sds-marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex items-center gap-6 px-6 text-xs sm:text-sm font-black uppercase tracking-widest whitespace-nowrap"
            >
              <span>{item}</span>
              <span aria-hidden="true">&bull;</span>
            </span>
          ))}
        </div>
      </div>

      {/* 3. Equipment Section */}
      <section className="py-10 sm:py-18 bg-sds-dark w-full overflow-hidden" id="equipment">
        <div className="w-full max-w-7xl mx-auto px-3 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 border-b border-sds-border pb-6">
            <div>
              <p className="text-sds-yellow text-xs font-bold uppercase tracking-widest mb-2">
                Heavy Fleet &amp; Fabrication
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white uppercase tracking-tight">
                Our Equipment &amp; Services
              </h2>
            </div>
            <Link
              href="/equipment"
              className="text-xs font-bold uppercase tracking-wider text-sds-yellow hover:underline shrink-0"
            >
              Full Equipment Catalogue &rarr;
            </Link>
          </div>
          <SdsEquipmentSection />
        </div>
      </section>

      {/* 4. Why Choose Us (Industrial Split Layout) */}
      <section className="py-10 sm:py-18 bg-sds-charcoal border-y border-sds-border w-full overflow-hidden" id="why-us">
        <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5 sds-reveal">
            <p className="text-sds-yellow text-xs font-bold uppercase tracking-widest mb-2">
              Industrial Standards
            </p>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white uppercase tracking-tight mb-3">
              Built for Heavy Site Demands
            </h2>
            <p className="hidden sm:block text-sm sm:text-base text-sds-muted leading-relaxed mb-6">
              {SDS_COMPANY.aboutText}
            </p>
            <img
              src={SDS_COMPANY.aboutImage}
              alt="SDS Crane Services site operations"
              loading="lazy"
              className="w-full h-48 sm:h-72 object-cover rounded-sm border border-sds-border"
            />
          </div>

          <div className="lg:col-span-7 divide-y divide-sds-border border-y border-sds-border">
            {SDS_WHY_CHOOSE.slice(0, 5).map((item, idx) => (
              <div
                key={item.title}
                className="sds-reveal py-3.5 sm:py-5 flex items-start gap-4 group"
              >
                <span className="text-sds-yellow font-black text-base sm:text-lg tabular-nums shrink-0 pt-0.5">
                  0{idx + 1}
                </span>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-sds-yellow transition-colors">
                    {item.title}
                  </h3>
                  <p className="hidden sm:block text-sm text-sds-muted leading-relaxed mt-1">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Project Gallery */}
      <section className="py-10 sm:py-18 bg-sds-dark w-full overflow-hidden" id="projects">
        <div className="w-full max-w-7xl mx-auto px-3 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7 border-b border-sds-border pb-4">
            <div>
              <p className="text-sds-yellow text-xs font-bold uppercase tracking-widest mb-1">
                Field Proven
              </p>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white uppercase tracking-tight">
                Project Gallery
              </h2>
            </div>
            <Link
              href="/projects"
              className="text-xs font-bold uppercase tracking-wider text-sds-yellow hover:underline shrink-0"
            >
              View All Projects &rarr;
            </Link>
          </div>
          <SdsGallerySection limit={6} />
        </div>
      </section>

      {/* 6. Animated Statistics Strip */}
      <section className="py-12 bg-sds-black border-y border-sds-border w-full overflow-hidden" id="stats">
        <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          {SDS_STATS.map((st) => (
            <div key={st.label} className="border-l border-sds-border first:border-l-0 pl-4">
              <div className="sds-stat-num text-3xl sm:text-4xl font-black text-sds-yellow mb-1">
                {st.value}
              </div>
              <div className="text-xs uppercase tracking-wider font-semibold text-sds-muted">
                {st.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Client Reviews */}
      <section className="py-12 sm:py-20 bg-sds-dark border-b border-sds-border w-full overflow-hidden" id="testimonials">
        <div className="w-full max-w-7xl mx-auto px-3 sm:px-6">
          <div className="mb-8">
            <p className="text-sds-yellow text-xs font-bold uppercase tracking-widest mb-2">
              Verified Feedback
            </p>
            <h2 className="text-3xl font-extrabold text-white uppercase tracking-tight">
              Client Reviews
            </h2>
          </div>
          <SdsTestimonialsSlider />
        </div>
      </section>

      {/* 8. Contact & Quotation Section */}
      <section className="py-12 sm:py-20 bg-sds-black w-full overflow-hidden" id="quote">
        <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-sds-yellow text-xs font-bold uppercase tracking-widest mb-2">
                Direct Dispatch Desk
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white uppercase tracking-tight mb-3">
                Request a Quotation
              </h2>
              <p className="text-sm sm:text-base text-sds-muted leading-relaxed">
                Need a crane, JCB, or fabrication crew on site? Call us directly
                or submit your project requirements.
              </p>
            </div>

            <div className="space-y-4 border-t border-sds-border pt-6 text-sm">
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-sds-yellow shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-white uppercase text-xs tracking-wider mb-1">
                    Call 24/7 (Mon–Sat)
                  </strong>
                  <a href={telHref} className="text-sds-yellow font-bold text-base hover:underline">
                    {SDS_COMPANY.phonePrimary}
                  </a>{" "}
                  <span className="text-sds-muted">/ {SDS_COMPANY.phoneSecondary}</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MessageCircle className="w-5 h-5 text-[#25D366] shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-white uppercase text-xs tracking-wider mb-1">
                    WhatsApp Enquiry
                  </strong>
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-sds-yellow font-semibold underline"
                  >
                    Message us on WhatsApp &rarr;
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-sds-yellow shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-white uppercase text-xs tracking-wider mb-1">
                    Yard &amp; Office
                  </strong>
                  <p className="text-sds-muted leading-relaxed">
                    {SDS_COMPANY.address}
                  </p>
                </div>
              </div>
            </div>

            <div className="hidden lg:block pt-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
                Quick Answers
              </h3>
              <SdsFaqSection />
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
