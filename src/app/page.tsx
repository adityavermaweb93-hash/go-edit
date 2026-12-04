import Link from "next/link";
import { Phone, ShieldCheck, Wrench, Clock, HardHat, CheckCircle2, Building2 } from "lucide-react";
import {
  SDS_COMPANY,
  SDS_SERVICES,
  SDS_WHY_CHOOSE,
  SDS_PROJECTS,
  SDS_STATS,
} from "@/lib/sdsData";
import SdsEquipmentSection from "@/components/sds/SdsEquipmentSection";
import SdsFaqSection from "@/components/sds/SdsFaqSection";
import SdsQuoteForm from "@/components/sds/SdsQuoteForm";
import SdsBookButton from "@/components/sds/SdsBookButton";
import SdsAnimations from "@/components/sds/SdsAnimations";
import SdsTestimonialsSlider from "@/components/sds/SdsTestimonialsSlider";

const PILLAR_ICONS = [Wrench, HardHat, Clock, Building2, ShieldCheck, CheckCircle2];

export default function HomePage() {
  const telHref = `tel:${SDS_COMPANY.phonePrimary.replace(/[^0-9+]/g, "")}`;
  const waHref = `https://wa.me/${SDS_COMPANY.whatsappNumber}?text=${encodeURIComponent(
    SDS_COMPANY.whatsappMessage
  )}`;

  return (
    <>
      <SdsAnimations />

      {/* Hero Section */}
      <section className="relative min-h-[68vh] flex items-center overflow-hidden text-white py-16 sm:py-24">
        <div
          className="sds-hero__bg absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${SDS_COMPANY.heroImage}')` }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(95deg, rgba(16, 28, 44, 0.88) 0%, rgba(16, 28, 44, 0.65) 55%, rgba(16, 28, 44, 0.35) 100%)",
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full">
          <div className="max-w-2xl">
            <p className="text-sds-yellow font-semibold text-sm tracking-wide uppercase mb-3">
              Chinhat, Lucknow &bull; Serving Uttar Pradesh
            </p>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight text-white mb-4">
              <span className="sds-hero__title-main">Heavy Lifting. </span>
              <span className="sds-hero__title-accent text-sds-yellow">
                Reliable Solutions.
              </span>
            </h1>
            <p className="sds-hero__subtitle text-base sm:text-lg text-white/90 mb-7 leading-relaxed">
              Your trusted partner for crane rentals, JCB services and industrial
              fabrication solutions.
            </p>
            <div className="sds-hero__actions flex flex-wrap items-center gap-3">
              <SdsBookButton
                label="Book Now"
                className="px-6 py-3 rounded bg-sds-yellow hover:bg-sds-yellowHover text-sds-navy font-bold text-sm sm:text-base transition-colors"
              />
              <a
                href={telHref}
                className="inline-flex items-center gap-2 px-6 py-3 rounded border border-white/75 text-white hover:bg-white hover:text-sds-navy font-semibold text-sm sm:text-base transition-colors"
              >
                <Phone className="w-4 h-4" />
                {SDS_COMPANY.phonePrimary}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="py-14 sm:py-18 bg-white border-b border-sds-border" id="about">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 sds-about-copy">
            <h2 className="text-2xl sm:text-3xl font-bold text-sds-navy mb-4 leading-snug">
              Powering Projects with Reliable Lifting Solutions
            </h2>
            <p className="text-sds-charcoal text-base leading-relaxed mb-6">
              {SDS_COMPANY.aboutText}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/about"
                className="px-5 py-2.5 rounded bg-sds-navy hover:bg-sds-navyLight text-white font-semibold text-sm transition-colors"
              >
                About Our Company
              </Link>
              <a
                href="#services"
                className="px-5 py-2.5 rounded border border-sds-border hover:border-sds-navy text-sds-navy font-semibold text-sm transition-colors"
              >
                Explore Services
              </a>
            </div>
          </div>
          <div className="lg:col-span-5 sds-about-media">
            <img
              src={SDS_COMPANY.aboutImage}
              alt="SDS Crane Services lifting operation on site"
              loading="lazy"
              className="w-full max-h-[380px] object-cover rounded-lg border border-sds-border"
            />
          </div>
        </div>
      </section>

      {/* Our Services */}
      <section className="py-14 sm:py-18 bg-sds-grey" id="services">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-sds-navy">
                Our Services
              </h2>
              <p className="text-sds-muted text-sm sm:text-base mt-1">
                Crane rental, JCB earthmoving, and custom steel fabrication across UP.
              </p>
            </div>
            <Link
              href="/services"
              className="text-sm font-semibold text-sds-navy hover:underline shrink-0"
            >
              View all services &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SDS_SERVICES.map((svc) => (
              <article
                key={svc.slug}
                className="sds-service-card bg-white border border-sds-border rounded-lg overflow-hidden hover:border-sds-navy/40 transition-all flex flex-col group"
              >
                <div className="aspect-[16/9] bg-sds-grey overflow-hidden">
                  <img
                    src={svc.image}
                    alt={svc.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <div className="p-5 sm:p-6 flex flex-col flex-1">
                  <h3 className="text-lg sm:text-xl font-bold text-sds-navy mb-2">
                    {svc.title}
                  </h3>
                  <p className="text-sm text-sds-muted leading-relaxed mb-5 flex-1">
                    {svc.shortDesc}
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <SdsBookButton
                      label="Book Now"
                      service={svc.title}
                      className="px-4 py-2 rounded bg-sds-yellow hover:bg-sds-yellowHover text-sds-navy font-bold text-sm transition-colors"
                    />
                    <Link
                      href="/services"
                      className="px-4 py-2 rounded border border-sds-border hover:border-sds-navy text-sds-navy font-semibold text-sm transition-colors"
                    >
                      Details
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose SDS Crane Services */}
      <section className="py-14 sm:py-16 bg-white border-y border-sds-border" id="why-us">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-sds-navy mb-8">
            Why Contractors Choose SDS Crane Services
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SDS_WHY_CHOOSE.map((item, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              return (
                <div
                  key={item.title}
                  className="sds-pillar-card flex items-start gap-3.5 p-4 rounded-lg border border-sds-border bg-white"
                >
                  <div className="w-10 h-10 rounded bg-sds-grey flex items-center justify-center shrink-0 text-sds-navy">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-sds-navy mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-sds-muted leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Equipment */}
      <section className="py-14 sm:py-18 bg-sds-grey" id="equipment">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-sds-navy">
                Our Equipment
              </h2>
              <p className="text-sds-muted text-sm sm:text-base mt-1">
                Well-maintained cranes, JCBs, and fabrication units ready for dispatch.
              </p>
            </div>
            <Link
              href="/equipment"
              className="text-sm font-semibold text-sds-navy hover:underline shrink-0"
            >
              Full catalogue &rarr;
            </Link>
          </div>
          <SdsEquipmentSection />
        </div>
      </section>

      {/* Projects */}
      <section className="py-14 sm:py-18 bg-white" id="projects">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-sds-navy">
                Recent Projects
              </h2>
              <p className="text-sds-muted text-sm sm:text-base mt-1">
                Infrastructure, government, and industrial sites across Lucknow &amp; UP.
              </p>
            </div>
            <Link
              href="/projects"
              className="text-sm font-semibold text-sds-navy hover:underline shrink-0"
            >
              All {SDS_PROJECTS.length} projects &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SDS_PROJECTS.slice(0, 6).map((proj) => (
              <article
                key={proj.slug}
                className="sds-project-card bg-white border border-sds-border rounded-lg overflow-hidden flex flex-col group"
              >
                <div className="aspect-[16/10] bg-sds-grey overflow-hidden">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h3 className="text-base font-bold text-sds-navy">
                      {proj.title}
                    </h3>
                    <span className="text-xs text-sds-muted shrink-0">
                      {proj.location}
                    </span>
                  </div>
                  <p className="text-sm text-sds-muted leading-relaxed">
                    {proj.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Strip */}
      <section className="py-10 bg-sds-navy text-white" id="stats">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          {SDS_STATS.map((st) => (
            <div key={st.label}>
              <div className="sds-stat-num text-2xl sm:text-3xl font-bold text-sds-yellow mb-1">
                {st.value}
              </div>
              <div className="text-xs sm:text-sm text-white/80">{st.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-14 sm:py-16 bg-sds-grey" id="testimonials">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-sds-navy">
                Client Reviews
              </h2>
              <p className="text-sds-muted text-sm sm:text-base mt-1">
                Rated 4.9/5 on Google Reviews.
              </p>
            </div>
            <Link
              href="/gallery"
              className="text-sm font-semibold text-sds-navy hover:underline shrink-0"
            >
              View project gallery &rarr;
            </Link>
          </div>
          <SdsTestimonialsSlider />
        </div>
      </section>

      {/* FAQs */}
      <section className="py-14 sm:py-16 bg-white border-t border-sds-border" id="faq">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-sds-navy mb-6">
            Frequently Asked Questions
          </h2>
          <SdsFaqSection />
        </div>
      </section>

      {/* Quote Form */}
      <section className="py-14 sm:py-16 bg-sds-grey" id="quote">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-sds-navy mb-2">
            Request a Quotation
          </h2>
          <p className="text-sds-muted text-sm sm:text-base mb-6">
            Share your project details or call {SDS_COMPANY.phonePrimary} for immediate availability.
          </p>
          <SdsQuoteForm />
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="py-12 bg-sds-navy text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-1.5">
              Need Reliable Crane Rental Services for Your Next Project?
            </h2>
            <p className="text-white/80 text-sm sm:text-base">
              Contact SDS Crane Services today to discuss your site requirements.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={telHref}
              className="px-5 py-3 rounded bg-sds-yellow hover:bg-sds-yellowHover text-sds-navy font-bold text-sm transition-colors"
            >
              Call Now
            </a>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded border border-white/75 text-white hover:bg-white hover:text-sds-navy font-semibold text-sm transition-colors"
            >
              WhatsApp Us
            </a>
            <SdsBookButton
              label="Book Now"
              className="px-5 py-3 rounded border border-white/75 text-white hover:bg-white hover:text-sds-navy font-semibold text-sm transition-colors"
            />
          </div>
        </div>
      </section>
    </>
  );
}
