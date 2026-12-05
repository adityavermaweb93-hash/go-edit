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
      <section className="bg-sds-black border-b border-sds-border py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <p className="text-sds-yellow text-xs font-bold uppercase tracking-widest mb-2">
            Field Operations
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white uppercase mb-2">
            Project Gallery
          </h1>
          <p className="text-sds-muted max-w-2xl">
            Real project sites, crane deployments, and fabrication work across
            Lucknow and Uttar Pradesh.
          </p>
        </div>
      </section>

      <section className="py-16 bg-sds-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SdsGallerySection />
        </div>
      </section>
    </>
  );
}
