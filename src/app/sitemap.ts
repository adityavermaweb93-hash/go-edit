import { MetadataRoute } from "next";
import { getEquipmentList, getProjects } from "@/lib/contentStore";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL && !process.env.NEXT_PUBLIC_SITE_URL.includes("localhost")
    ? process.env.NEXT_PUBLIC_SITE_URL
    : process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://ud-sounds.vercel.app";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = [
    { path: "", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/services", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/services/sound-system-rental", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/services/church-audio-workshops", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/services/custom-flight-cases", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/services/foh-audio-engineering", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/equipment", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/gallery", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/videos", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/about", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/quote", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/privacy", priority: 0.3, changeFrequency: "yearly" as const },
    { path: "/terms", priority: 0.3, changeFrequency: "yearly" as const },
  ];

  const [equipment, projects] = await Promise.all([
    getEquipmentList(),
    getProjects(),
  ]);

  const dynamicRoutes = [
    ...equipment.map((eq) => ({
      url: `${SITE_URL}/equipment/${eq.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...projects.map((proj) => ({
      url: `${SITE_URL}/projects/${proj.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];

  return [
    ...staticRoutes.map((r) => ({
      url: `${SITE_URL}${r.path}`,
      lastModified: new Date(),
      changeFrequency: r.changeFrequency,
      priority: r.priority,
    })),
    ...dynamicRoutes,
  ];
}
