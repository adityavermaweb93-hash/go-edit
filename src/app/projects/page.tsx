import type { Metadata } from "next";
import { SDS_PROJECTS } from "@/lib/sdsData";
import SdsQuoteForm from "@/components/sds/SdsQuoteForm";

export const metadata: Metadata = {
  title: "Our Projects",
  description:
    "View completed crane rental and industrial lifting projects by SDS Crane Services across Lucknow and Uttar Pradesh.",
};

export default function ProjectsPage() {
  return (
    <>
      <section className="bg-sds-navy text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-2">Our Projects</h1>
          <p className="text-white/80 max-w-2xl">
            Trusted by contractors, industries, and government infrastructure
            projects across Uttar Pradesh.
          </p>
        </div>
      </section>

      <section className="py-16 bg-sds-grey">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SDS_PROJECTS.map((proj) => (
            <article
              key={proj.slug}
              className="bg-white border border-sds-border rounded-xl overflow-hidden shadow-sm flex flex-col group"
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
                <h2 className="text-lg font-bold text-sds-navy mb-1">
                  {proj.title}
                </h2>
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
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-extrabold text-sds-navy text-center mb-8">
            Discuss Your Next Project
          </h2>
          <SdsQuoteForm />
        </div>
      </section>
    </>
  );
}
