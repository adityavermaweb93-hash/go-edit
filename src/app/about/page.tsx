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
      <section className="bg-sds-black border-b border-sds-border py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <p className="text-sds-yellow text-xs font-bold uppercase tracking-widest mb-2">
            Company Profile
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white uppercase mb-2">
            About SDS Crane Services
          </h1>
          <p className="text-sds-muted max-w-2xl">{SDS_COMPANY.tagline}</p>
        </div>
      </section>

      <section className="py-16 bg-sds-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white uppercase">
              Powering Projects with Reliable Lifting Solutions
            </h2>
            <p className="text-sds-light/85 leading-relaxed text-base">
              {SDS_COMPANY.aboutText}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="bg-sds-charcoal p-5 rounded-sm border border-sds-border">
                <h3 className="font-bold text-sds-yellow uppercase text-xs tracking-wider mb-1.5">
                  Our Vision
                </h3>
                <p className="text-sm text-sds-muted">
                  To be the first choice for safe, reliable &amp; professional
                  lifting solutions.
                </p>
              </div>
              <div className="bg-sds-charcoal p-5 rounded-sm border border-sds-border">
                <h3 className="font-bold text-sds-yellow uppercase text-xs tracking-wider mb-1.5">
                  Our Mission
                </h3>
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
              className="w-full rounded-sm border border-sds-border object-cover max-h-[420px]"
            />
          </div>
        </div>
      </section>

      <section className="py-16 bg-sds-charcoal border-y border-sds-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white uppercase mb-8">
            Leadership &amp; Operations Team
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {SDS_TEAM.map((member) => (
              <div
                key={member.name}
                className="bg-sds-dark border border-sds-border rounded-sm overflow-hidden"
              >
                <div className="aspect-[4/3] bg-sds-black overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    loading="lazy"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold text-white">{member.name}</h3>
                  <p className="text-xs uppercase tracking-wider text-sds-yellow font-bold mb-2">
                    {member.role}
                  </p>
                  <a
                    href={`tel:${member.phone.replace(/[^0-9+]/g, "")}`}
                    className="text-sm font-semibold text-sds-light hover:text-sds-yellow"
                  >
                    {member.phone}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-sds-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
            {SDS_WHY_CHOOSE.map((p, i) => (
              <div
                key={p.title}
                className="bg-sds-charcoal border border-sds-border rounded-sm p-6"
              >
                <span className="text-sds-yellow font-black text-sm block mb-2">
                  0{i + 1}
                </span>
                <h3 className="font-bold text-white mb-1.5">{p.title}</h3>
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
