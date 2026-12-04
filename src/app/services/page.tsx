import type { Metadata } from "next";
import { SDS_SERVICES } from "@/lib/sdsData";
import SdsQuoteForm from "@/components/sds/SdsQuoteForm";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Telescopic Crane Rental, Rough Terrain Crane Rental, JCB Services, and Steel Welding & Fabrication in Lucknow and Uttar Pradesh.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-sds-navy text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-2">Our Services</h1>
          <p className="text-white/80 max-w-2xl">
            Comprehensive heavy lifting, earthmoving, and industrial fabrication
            services across Lucknow and Uttar Pradesh.
          </p>
        </div>
      </section>

      <section className="py-16 bg-sds-grey">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          {SDS_SERVICES.map((svc, idx) => (
            <article
              key={svc.slug}
              className="bg-white border border-sds-border rounded-xl overflow-hidden shadow-sm grid grid-cols-1 md:grid-cols-12"
            >
              <div
                className={`md:col-span-5 aspect-[16/10] md:aspect-auto bg-sds-grey ${
                  idx % 2 === 1 ? "md:order-2" : ""
                }`}
              >
                <img
                  src={svc.image}
                  alt={svc.title}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-center">
                <h2 className="text-2xl font-extrabold text-sds-navy mb-3">
                  {svc.title}
                </h2>
                <p className="text-sds-charcoal leading-relaxed mb-5">
                  {svc.fullDesc}
                </p>
                <a
                  href="#sds-quote-form"
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-md bg-sds-yellow hover:bg-sds-yellowHover text-sds-navy font-bold text-sm self-start transition-colors"
                >
                  Enquire for {svc.title}
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-extrabold text-sds-navy text-center mb-8">
            Request a Service Quotation
          </h2>
          <SdsQuoteForm />
        </div>
      </section>
    </>
  );
}
