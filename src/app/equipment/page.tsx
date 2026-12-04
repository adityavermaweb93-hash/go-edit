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
      <section className="bg-sds-navy text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-2">
            Equipment Catalogue
          </h1>
          <p className="text-white/80 max-w-2xl">
            Browse our telescopic cranes, rough terrain cranes, JCBs, and
            industrial fabrication equipment.
          </p>
        </div>
      </section>

      <section className="py-16 bg-sds-grey">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SdsEquipmentSection />
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-extrabold text-sds-navy text-center mb-8">
            Request Equipment Availability &amp; Quote
          </h2>
          <SdsQuoteForm />
        </div>
      </section>
    </>
  );
}
