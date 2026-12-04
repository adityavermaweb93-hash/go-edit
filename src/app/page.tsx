import Link from "next/link";
import {
  SDS_COMPANY,
  SDS_SERVICES,
  SDS_WHY_CHOOSE,
  SDS_PROJECTS,
  SDS_STATS,
  SDS_TESTIMONIALS,
} from "@/lib/sdsData";
import SdsEquipmentSection from "@/components/sds/SdsEquipmentSection";
import SdsFaqSection from "@/components/sds/SdsFaqSection";
import SdsQuoteForm from "@/components/sds/SdsQuoteForm";
import SdsBookButton from "@/components/sds/SdsBookButton";

export default function HomePage() {
  const telHref = `tel:${SDS_COMPANY.phonePrimary.replace(/[^0-9+]/g, "")}`;
  const waHref = `https://wa.me/${SDS_COMPANY.whatsappNumber}?text=${encodeURIComponent(
    SDS_COMPANY.whatsappMessage
  )}`;

  return (
    <>
      {/* Section 1: Hero Section */}
      <section
        className="relative min-h-[75vh] flex items-center bg-cover bg-center text-white py-20"
        style={{ backgroundImage: `url('${SDS_COMPANY.heroImage}')` }}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(105deg, rgba(16, 28, 44, 0.92) 0%, rgba(16, 28, 44, 0.74) 55%, rgba(16, 28, 44, 0.45) 100%)",
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full">
          <div className="max-w-3xl">
            <span className="inline-block bg-sds-yellow/15 text-sds-yellow border border-sds-yellow/40 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-5">
              Lucknow &amp; Uttar Pradesh &bull; Crane Rental &amp; Fabrication
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-white mb-5">
              HEAVY LIFTING. RELIABLE SOLUTIONS.
            </h1>
            <p className="text-lg sm:text-xl text-white/90 max-w-2xl mb-8 leading-relaxed">
              Your trusted partner for crane rentals, JCB services and industrial
              fabrication solutions.
            </p>
            <div className="flex flex-wrap gap-3.5">
              <SdsBookButton label="Book Now" />
              <a
                href="#services"
                className="px-7 py-3.5 rounded-md border-2 border-white/80 text-white hover:bg-white hover:text-sds-navy font-bold text-base transition-all"
              >
                Explore Our Services
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Company Introduction */}
      <section className="py-16 sm:py-20 bg-white" id="about">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <span className="inline-block bg-sds-yellow/20 text-sds-navy px-3 py-1 rounded text-xs font-extrabold uppercase tracking-wider mb-3">
              About SDS Crane Services
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-sds-navy mb-5 leading-tight">
              Powering Projects with Reliable Lifting Solutions
            </h2>
            <p className="text-sds-charcoal text-base sm:text-lg leading-relaxed mb-7">
              {SDS_COMPANY.aboutText}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/about"
                className="px-6 py-3 rounded-md bg-sds-navy hover:bg-sds-navyLight text-white font-bold text-sm transition-colors"
              >
                Learn More
              </Link>
              <a
                href={telHref}
                className="px-6 py-3 rounded-md bg-sds-yellow hover:bg-sds-yellowHover text-sds-navy font-bold text-sm transition-colors"
              >
                Call {SDS_COMPANY.phonePrimary}
              </a>
            </div>
          </div>
          <div className="lg:col-span-5">
            <img
              src={SDS_COMPANY.aboutImage}
              alt="SDS Crane Services heavy lifting site operations"
              loading="lazy"
              className="w-full max-h-[440px] object-cover rounded-xl shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* Section 3: Our Services */}
      <section className="py-16 sm:py-20 bg-sds-grey" id="services">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block bg-sds-yellow/25 text-sds-navy px-3 py-1 rounded text-xs font-extrabold uppercase tracking-wider mb-3">
              What We Do
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-sds-navy mb-3">
              Our Services
            </h2>
            <p className="text-sds-muted text-base">
              Reliable crane rental, earthmoving, and custom steel fabrication
              across Lucknow and Uttar Pradesh.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SDS_SERVICES.map((svc) => (
              <article
                key={svc.slug}
                className="bg-white border border-sds-border rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col group"
              >
                <div className="aspect-[16/10] bg-sds-grey overflow-hidden">
                  <img
                    src={svc.image}
                    alt={svc.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-bold text-sds-navy mb-2.5">
                    {svc.title}
                  </h3>
                  <p className="text-sm text-sds-muted leading-relaxed mb-5 flex-1">
                    {svc.shortDesc}
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Link
                      href="/services"
                      className="px-5 py-2.5 rounded-md bg-sds-navy hover:bg-sds-navyLight text-white font-bold text-sm transition-colors"
                    >
                      Learn More
                    </Link>
                    <SdsBookButton
                      label="Book Now"
                      service={svc.title}
                      className="px-5 py-2.5 rounded-md bg-sds-yellow hover:bg-sds-yellowHover text-sds-navy font-bold text-sm transition-colors"
                    />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Why Choose SDS Crane Services? */}
      <section className="py-16 sm:py-20 bg-white" id="why-us">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block bg-sds-yellow/25 text-sds-navy px-3 py-1 rounded text-xs font-extrabold uppercase tracking-wider mb-3">
              Our Commitment
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-sds-navy">
              Why Choose SDS Crane Services?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SDS_WHY_CHOOSE.map((item, idx) => (
              <div
                key={item.title}
                className="bg-sds-grey border border-sds-border rounded-xl p-6 hover:border-sds-yellow transition-colors"
              >
                <span className="inline-block bg-sds-yellow text-sds-navy text-xs font-extrabold px-2.5 py-1 rounded mb-3">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="text-lg font-bold text-sds-navy mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-sds-muted leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Our Equipment */}
      <section className="py-16 sm:py-20 bg-sds-grey" id="equipment">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block bg-sds-yellow/25 text-sds-navy px-3 py-1 rounded text-xs font-extrabold uppercase tracking-wider mb-3">
              Fleet &amp; Machinery
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-sds-navy mb-3">
              Our Equipment
            </h2>
            <p className="text-sds-muted text-base">
              Explore our cranes, JCBs, and fabrication capabilities available
              for project deployment.
            </p>
          </div>
          <SdsEquipmentSection />
        </div>
      </section>

      {/* Section 6: Our Projects */}
      <section className="py-16 sm:py-20 bg-white" id="projects">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block bg-sds-yellow/25 text-sds-navy px-3 py-1 rounded text-xs font-extrabold uppercase tracking-wider mb-3">
              Proven Track Record
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-sds-navy mb-3">
              Our Successful Projects
            </h2>
            <p className="text-sds-muted text-base">
              Delivering lifting and industrial support for infrastructure,
              government, and private sector projects.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SDS_PROJECTS.slice(0, 6).map((proj) => (
              <article
                key={proj.slug}
                className="bg-white border border-sds-border rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col group"
              >
                <div className="relative aspect-[16/10] bg-sds-grey overflow-hidden">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-3 left-3 bg-sds-navy text-sds-yellow text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded">
                    {proj.location}
                  </span>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-lg font-bold text-sds-navy mb-1">
                    {proj.title}
                  </h3>
                  {proj.client !== proj.title && (
                    <p className="text-xs font-semibold text-sds-charcoal mb-2">
                      Client: {proj.client}
                    </p>
                  )}
                  <p className="text-sm text-sds-muted leading-relaxed">
                    {proj.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/projects"
              className="inline-flex px-6 py-3 rounded-md bg-sds-navy hover:bg-sds-navyLight text-white font-bold text-sm transition-colors"
            >
              View All {SDS_PROJECTS.length} Projects
            </Link>
          </div>
        </div>
      </section>

      {/* Section 7: Company Statistics */}
      <section className="py-14 bg-sds-navy text-white" id="stats">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-2 lg:grid-cols-4 gap-5">
          {SDS_STATS.map((st) => (
            <div
              key={st.label}
              className="bg-white/5 border border-white/15 rounded-xl p-6 text-center"
            >
              <div className="text-3xl sm:text-4xl font-extrabold text-sds-yellow mb-1.5">
                {st.value}
              </div>
              <div className="text-sm text-white/90 font-medium">{st.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 8: Customer Testimonials */}
      <section className="py-16 sm:py-20 bg-sds-grey" id="testimonials">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block bg-sds-yellow/25 text-sds-navy px-3 py-1 rounded text-xs font-extrabold uppercase tracking-wider mb-3">
              Client Feedback
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-sds-navy mb-3">
              Customer Testimonials
            </h2>
            <p className="text-sds-muted text-base">
              Rated 4.9/5 on Google Reviews by contractors and industrial clients.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SDS_TESTIMONIALS.map((rev) => (
              <article
                key={rev.name}
                className="bg-white border border-sds-border rounded-xl p-6 shadow-sm flex flex-col"
              >
                <div
                  className="text-sds-yellow text-lg mb-3"
                  aria-label={`${rev.rating} out of 5 stars`}
                >
                  {"★".repeat(rev.rating)}
                </div>
                <blockquote className="text-sds-charcoal italic text-sm sm:text-base leading-relaxed mb-5 flex-1">
                  “{rev.text}”
                </blockquote>
                <div className="text-sm">
                  <strong className="block text-sds-navy">{rev.name}</strong>
                  <span className="text-xs text-sds-muted">{rev.source}</span>
                </div>
              </article>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/gallery"
              className="inline-flex px-6 py-3 rounded-md bg-sds-navy hover:bg-sds-navyLight text-white font-bold text-sm transition-colors"
            >
              View Project Gallery &amp; More
            </Link>
          </div>
        </div>
      </section>

      {/* Section 9: Frequently Asked Questions */}
      <section className="py-16 sm:py-20 bg-white" id="faq">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <span className="inline-block bg-sds-yellow/25 text-sds-navy px-3 py-1 rounded text-xs font-extrabold uppercase tracking-wider mb-3">
              Common Questions
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-sds-navy">
              Frequently Asked Questions
            </h2>
          </div>
          <SdsFaqSection />
        </div>
      </section>

      {/* Quick Quotation Form */}
      <section className="py-16 sm:py-20 bg-sds-grey" id="quote">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <span className="inline-block bg-sds-yellow/25 text-sds-navy px-3 py-1 rounded text-xs font-extrabold uppercase tracking-wider mb-3">
              Fast Response
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-sds-navy mb-2">
              Request a Quick Quotation
            </h2>
            <p className="text-sds-muted text-base">
              Tell us about your lifting or fabrication requirement and our team
              will get back to you promptly.
            </p>
          </div>
          <SdsQuoteForm />
        </div>
      </section>

      {/* Section 10: Final Call to Action */}
      <section className="py-16 sm:py-20 bg-sds-navy text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Need Reliable Crane Rental Services for Your Next Project?
          </h2>
          <p className="text-white/85 text-lg mb-8">
            Contact SDS Crane Services today and discuss your project
            requirements.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={telHref}
              className="px-7 py-3.5 rounded-md bg-sds-yellow hover:bg-sds-yellowHover text-sds-navy font-bold text-base transition-colors"
            >
              Call Now
            </a>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3.5 rounded-md border-2 border-white/80 text-white hover:bg-white hover:text-sds-navy font-bold text-base transition-colors"
            >
              WhatsApp Us
            </a>
            <SdsBookButton
              label="Book Now"
              className="px-7 py-3.5 rounded-md border-2 border-white/80 text-white hover:bg-white hover:text-sds-navy font-bold text-base transition-colors"
            />
          </div>
        </div>
      </section>
    </>
  );
}
