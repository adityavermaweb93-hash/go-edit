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
    <div className="space-y-6 text-[#c3c4c7] text-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-[#2c3338]">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Case Studies & Projects</h1>
          <p className="text-[11px] text-[#8c8f94] mt-0.5">
            Document live concert audio setups, church sound workshops, and custom flight case builds.
          </p>
        </div>
      </div>

      <ProjectsAdminClient initialProjects={projects} />
    </div>
  );
}
