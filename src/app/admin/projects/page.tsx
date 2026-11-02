import React from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { fallbackProjects } from "@/lib/fallbackData";
import ProjectsAdminClient from "./ProjectsAdminClient";
import { FolderGit2 } from "lucide-react";

export const revalidate = 0;

export default async function AdminProjectsPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  let projects: any = fallbackProjects;
  try {
    const dbProjects = await prisma.project.findMany({
      orderBy: { displayOrder: "asc" },
    });
    if (dbProjects && dbProjects.length > 0) {
      projects = dbProjects;
    }
  } catch (err) {
    console.warn("[ADMIN PROJECTS DB FALLBACK]:", err);
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <FolderGit2 className="w-4 h-4 text-amber-400" />
            <span className="text-xs font-mono uppercase text-zinc-400">Portfolio Case Studies</span>
          </div>
          <h1 className="text-2xl font-black text-white">Documented Projects & Workshops</h1>
          <p className="text-xs text-zinc-400 mt-1">
            Manage stage productions, church jubilees, sound clinics, and acoustic setups.
          </p>
        </div>
      </div>

      <ProjectsAdminClient initialProjects={projects} />
    </div>
  );
}
