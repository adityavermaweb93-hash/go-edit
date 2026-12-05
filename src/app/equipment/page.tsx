import type { Metadata } from "next";
import SdsEquipmentSection from "@/components/sds/SdsEquipmentSection";
import SdsQuoteForm from "@/components/sds/SdsQuoteForm";

export const metadata: Metadata = {
  title: "Our Equipment",
  description:
    "Explore Telescopic Cranes, Rough Terrain Cranes, JCBs, and Welding & Fabrication equipment available for rent from SDS Crane Services.",
};

export default function EquipmentPage() {
  return (
    <>
      <section className="bg-sds-black border-b border-sds-border py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <p className="text-sds-yellow text-xs font-bold uppercase tracking-widest mb-2">
            Fleet &amp; Machinery
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white uppercase mb-2">
            Equipment Catalogue
          </h1>
          <p className="text-sds-muted max-w-2xl">
            Telescopic cranes, rough terrain cranes, JCBs, and industrial
            fabrication units.
          </p>
        </div>
      </section>

      <section className="py-16 bg-sds-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SdsEquipmentSection />
        </div>
      </section>

      <section className="py-16 bg-sds-black border-t border-sds-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white uppercase mb-8">
            Request Equipment Availability
          </h2>
          <SdsQuoteForm />
        </div>
      </section>
    </>
  );
}
