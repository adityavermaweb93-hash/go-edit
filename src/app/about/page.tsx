import type { Metadata } from "next";
import { SDS_COMPANY, SDS_TEAM, SDS_WHY_CHOOSE } from "@/lib/sdsData";
import SdsQuoteForm from "@/components/sds/SdsQuoteForm";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about SDS Crane Services in Lucknow, Uttar Pradesh — reliable crane rentals, JCB services, and steel fabrication.",
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-sds-navy text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-2">About Us</h1>
          <p className="text-white/80 max-w-2xl">
            {SDS_COMPANY.tagline}
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="text-3xl font-extrabold text-sds-navy">
              Powering Projects with Reliable Lifting Solutions
            </h2>
            <p className="text-sds-charcoal leading-relaxed text-base sm:text-lg">
              {SDS_COMPANY.aboutText}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="bg-sds-grey p-5 rounded-lg border border-sds-border">
                <h3 className="font-bold text-sds-navy mb-1">Our Vision</h3>
                <p className="text-sm text-sds-muted">
                  To be the first choice for safe, reliable &amp; professional
                  lifting solutions.
                </p>
              </div>
              <div className="bg-sds-grey p-5 rounded-lg border border-sds-border">
                <h3 className="font-bold text-sds-navy mb-1">Our Mission</h3>
                <p className="text-sm text-sds-muted">
                  To deliver a full-service solution from initial contact to
                  safe crane hire, lifting, and moving solutions.
                </p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-5">
            <img
              src={SDS_COMPANY.aboutImage}
              alt="SDS Crane Services operations"
              className="w-full rounded-xl shadow-lg object-cover max-h-[440px]"
            />
          </div>
        </div>
      </section>

      <section className="py-16 bg-sds-grey">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-extrabold text-sds-navy text-center mb-10">
            Our Team
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {SDS_TEAM.map((member) => (
              <div
                key={member.name}
                className="bg-white border border-sds-border rounded-xl overflow-hidden shadow-sm text-center"
              >
                <div className="aspect-[4/3] bg-sds-grey overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    loading="lazy"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold text-sds-navy">{member.name}</h3>
                  <p className="text-sm text-sds-muted mb-2">{member.role}</p>
                  <a
                    href={`tel:${member.phone.replace(/[^0-9+]/g, "")}`}
                    className="text-sm font-bold text-sds-navy hover:text-sds-yellowHover"
                  >
                    {member.phone}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-extrabold text-sds-navy text-center mb-10">
            Why Choose Us
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
            {SDS_WHY_CHOOSE.map((p) => (
              <div
                key={p.title}
                className="bg-sds-grey border border-sds-border rounded-xl p-6"
              >
                <h3 className="font-bold text-sds-navy mb-2">{p.title}</h3>
                <p className="text-sm text-sds-muted">{p.desc}</p>
              </div>
            ))}
          </div>
          <div className="max-w-3xl mx-auto">
            <SdsQuoteForm />
          </div>
        </div>
      </section>
    </>
  );
}
