import React from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { getProjects } from "@/lib/contentStore";
import ProjectsAdminClient from "./ProjectsAdminClient";

export const revalidate = 0;

export default async function AdminProjectsPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const rawProjects = await getProjects();
  const projects = rawProjects.map((p) => ({
    ...p,
    clientOrChurch: p.clientOrChurch || null,
    eventDate: p.eventDate || null,
  }));

  return (
    <div className="space-y-8">
      <ProjectsAdminClient initialProjects={projects} />
    </div>
  );
}
