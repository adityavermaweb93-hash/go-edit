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
      <section className="bg-sds-black border-b border-sds-border py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <p className="text-sds-yellow text-xs font-bold uppercase tracking-widest mb-2">
            Capabilities
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white uppercase mb-2">
            Our Services
          </h1>
          <p className="text-sds-muted max-w-2xl">
            Heavy lifting, earthmoving, and industrial fabrication across Lucknow
            and Uttar Pradesh.
          </p>
        </div>
      </section>

      <section className="py-16 bg-sds-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
          {SDS_SERVICES.map((svc, idx) => (
            <article
              key={svc.slug}
              className="bg-sds-charcoal border border-sds-border rounded-sm overflow-hidden grid grid-cols-1 md:grid-cols-12"
            >
              <div
                className={`md:col-span-5 aspect-[16/10] md:aspect-auto bg-sds-black ${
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
                <h2 className="text-2xl font-extrabold text-white mb-3">
                  {svc.title}
                </h2>
                <p className="text-sds-muted leading-relaxed mb-6">
                  {svc.fullDesc}
                </p>
                <a
                  href="#sds-quote-form"
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-sm bg-sds-yellow hover:bg-sds-yellowHover text-sds-black font-extrabold text-xs uppercase tracking-wider self-start transition-colors"
                >
                  Request Quote
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="py-16 bg-sds-black border-t border-sds-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white uppercase mb-8">
            Request a Service Quotation
          </h2>
          <SdsQuoteForm />
        </div>
      </section>
    </>
  );
}
