import type { Metadata } from "next";
import { SDS_COMPANY } from "@/lib/sdsData";
import SdsQuoteForm from "@/components/sds/SdsQuoteForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact SDS Crane Services in Chinhat, Lucknow for crane rentals, JCB hire, and industrial fabrication. Call +91 7607318849.",
};

export default function ContactPage() {
  const tel1 = `tel:${SDS_COMPANY.phonePrimary.replace(/[^0-9+]/g, "")}`;
  const tel2 = `tel:${SDS_COMPANY.phoneSecondary.replace(/[^0-9+]/g, "")}`;

  return (
    <>
      <section className="bg-sds-black border-b border-sds-border py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <p className="text-sds-yellow text-xs font-bold uppercase tracking-widest mb-2">
            Dispatch &amp; Support
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white uppercase mb-2">
            Contact Us
          </h1>
          <p className="text-sds-muted max-w-2xl">
            Reach out to SDS Crane Services for fast quotations, equipment
            availability, and site support.
          </p>
        </div>
      </section>

      <section className="py-16 bg-sds-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 bg-sds-charcoal border border-sds-border rounded-sm p-6 sm:p-8 space-y-5">
            <h2 className="text-xl font-extrabold text-white uppercase">
              Headquarters
            </h2>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-sds-yellow mb-1">
                Phone Numbers
              </h3>
              <p className="text-base font-bold text-white">
                <a href={tel1} className="hover:text-sds-yellow">
                  {SDS_COMPANY.phonePrimary}
                </a>{" "}
                /{" "}
                <a href={tel2} className="hover:text-sds-yellow">
                  {SDS_COMPANY.phoneSecondary}
                </a>
              </p>
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-sds-yellow mb-1">
                Email Address
              </h3>
              <p className="text-base font-semibold text-white">
                <a
                  href={`mailto:${SDS_COMPANY.email}`}
                  className="hover:text-sds-yellow"
                >
                  {SDS_COMPANY.email}
                </a>
              </p>
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-sds-yellow mb-1">
                Working Hours
              </h3>
              <p className="text-sm text-sds-light">{SDS_COMPANY.workingHours}</p>
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-sds-yellow mb-1">
                Office &amp; Yard Address
              </h3>
              <p className="text-sm text-sds-muted leading-relaxed">
                {SDS_COMPANY.address}
              </p>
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
