import type { Metadata } from "next";
import SdsGallerySection from "@/components/sds/SdsGallerySection";

export const metadata: Metadata = {
  title: "Project Gallery",
  description:
    "View real crane lifting, JCB earthmoving, and steel fabrication project photographs by SDS Crane Services.",
};

export default function GalleryPage() {
  return (
    <>
      <section className="bg-sds-navy text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-2">
            Project Gallery
          </h1>
          <p className="text-white/80 max-w-2xl">
            Real project sites, crane deployments, and fabrication work across
            Lucknow and Uttar Pradesh.
          </p>
        </div>
      </section>

      <section className="py-16 bg-sds-grey">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SdsGallerySection />
        </div>
      </section>
    </>
  );
}
