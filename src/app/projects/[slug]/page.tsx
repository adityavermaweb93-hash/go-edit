import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { getProjectBySlug, getProjects } from "@/lib/contentStore";
import {
  ChevronRight,
  MapPin,
  Calendar,
  CheckCircle2,
  ShieldCheck,
  Radio,
  ArrowRight,
  Camera,
} from "lucide-react";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found | UD Sounds" };

  return {
    title: `${project.title} | Live Sound Case Study Nagaland`,
    description: project.description.slice(0, 160),
    openGraph: {
      title: `${project.title} | UD Sounds Case Study`,
      description: project.description.slice(0, 160),
      images: [project.coverImage],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  let highlightsList: string[] = [];
  try {
    highlightsList = JSON.parse(project.highlights);
  } catch (e) {
    highlightsList = [];
  }

  let galleryList: string[] = [];
  try {
    galleryList = JSON.parse(project.galleryImages);
  } catch (e) {
    galleryList = [];
  }

  const allProjects = await getProjects();
  const otherProjects = allProjects.filter((p) => p.id !== project.id).slice(0, 2);

  return (
    <div className="pt-28 pb-20 bg-white text-zinc-900 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex items-center gap-2 text-xs text-zinc-500">
            <li>
              <Link href="/" className="hover:text-zinc-900 transition-colors">
                Home
              </Link>
            </li>
            <ChevronRight className="w-3.5 h-3.5 text-zinc-400" />
            <li>
              <Link href="/gallery" className="hover:text-zinc-900 transition-colors">
                Gallery & Projects
              </Link>
            </li>
            <ChevronRight className="w-3.5 h-3.5 text-zinc-400" />
            <li className="font-semibold text-zinc-900 truncate max-w-[200px]" aria-current="page">
              {project.title}
            </li>
          </ol>
        </nav>

        {/* Hero Section */}
        <div className="relative rounded-3xl overflow-hidden border border-zinc-200 bg-zinc-950 text-white mb-14 shadow-xl">
          <div className="relative aspect-[21/9] sm:aspect-[2.5/1] w-full">
            <Image
              src={project.coverImage}
              alt={project.title}
              fill
              className="object-cover opacity-60"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
          </div>

          <div className="absolute bottom-0 inset-x-0 p-6 sm:p-10 lg:p-12 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/90 text-black text-xs font-mono font-bold uppercase tracking-wider mb-3">
              <Radio className="w-3.5 h-3.5" />
              <span>{project.category}</span>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight">
              {project.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 mt-3 text-xs sm:text-sm text-zinc-300 font-mono">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-amber-400" />
                <span>{project.location}</span>
              </div>
              {project.eventDate && (
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-amber-400" />
                  <span>{project.eventDate}</span>
                </div>
              )}
              {project.clientOrChurch && (
                <div className="flex items-center gap-1.5 text-zinc-300">
                  <span>Host: {project.clientOrChurch}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Story & Highlights Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 mb-20 text-left">
          <div className="lg:col-span-7">
            <span className="text-xs font-mono uppercase tracking-wider text-amber-600 font-semibold block mb-2">
              Event Production Overview
            </span>
            <h2 className="text-2xl font-black text-zinc-950 mb-4">
              Acoustic Strategy & Live Sound Deployment
            </h2>
            <div className="space-y-4 text-sm sm:text-base text-zinc-600 leading-relaxed">
              <p>{project.description}</p>
              <p>
                Live audio in regional venues across Nagaland requires careful attention to room geometry, high ceiling slapback, and ambient noise floors. UD Sounds engineered this deployment with disciplined gain staging, high-headroom line arrays, and calibrated stage monitor wedges.
              </p>
            </div>

            {/* Action CTA */}
            <div className="mt-8 pt-6 border-t border-zinc-200 flex items-center gap-4">
              <a
                href="#rent-sound"
                data-rent-sound="true"
                className="px-6 py-3 rounded-full text-xs font-bold text-white bg-zinc-950 hover:bg-zinc-800 transition-all cursor-pointer"
              >
                Book Similar Setup
              </a>
              <Link
                href="/services"
                className="text-xs font-semibold text-zinc-700 hover:text-zinc-950 flex items-center gap-1"
              >
                <span>Explore Services</span>
                <span>&rarr;</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="p-7 rounded-3xl bg-zinc-50 border border-zinc-200">
              <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-zinc-950 mb-4 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Production Highlights</span>
              </h3>

              <div className="space-y-3">
                {highlightsList.map((h, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs text-zinc-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0 mt-1.5" />
                    <span className="leading-relaxed">{h}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Gallery Photography */}
        {galleryList.length > 0 && (
          <div className="mb-20 text-left">
            <div className="flex items-center gap-2 mb-6">
              <Camera className="w-5 h-5 text-amber-500" />
              <h3 className="text-xl font-black text-zinc-950">Field Photography</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {galleryList.map((img, idx) => (
                <div key={idx} className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-200 shadow-xs">
                  <Image src={img} alt={`${project.title} photo ${idx + 1}`} fill className="object-cover" />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Other Projects */}
        {otherProjects.length > 0 && (
          <div className="pt-12 border-t border-zinc-200 text-left">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 mb-6">
              More Verified Deployments
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {otherProjects.map((p) => (
                <Link
                  key={p.id}
                  href={`/projects/${p.slug}`}
                  className="group rounded-2xl bg-zinc-50 border border-zinc-200 overflow-hidden shadow-xs hover:border-zinc-300 transition-all flex flex-col sm:flex-row"
                >
                  <div className="relative aspect-[16/10] sm:w-48 bg-zinc-900 shrink-0">
                    <Image src={p.coverImage} alt={p.title} fill className="object-cover" />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-mono uppercase text-amber-700">{p.category}</span>
                      <h3 className="text-sm font-bold text-zinc-950 mt-1 line-clamp-1 group-hover:text-amber-600 transition-colors">
                        {p.title}
                      </h3>
                      <p className="text-xs text-zinc-600 mt-1 line-clamp-2">{p.description}</p>
                    </div>
                    <div className="mt-3 text-[11px] font-mono text-zinc-500 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-amber-500" />
                      <span>{p.location}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
