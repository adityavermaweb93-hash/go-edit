import React from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { fallbackServices } from "@/lib/fallbackData";
import ServicesClient from "./ServicesClient";
import { Sliders } from "lucide-react";

export const revalidate = 0;

export default async function AdminServicesPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  let services: any = fallbackServices;
  try {
    const dbServices = await prisma.service.findMany({
      orderBy: { displayOrder: "asc" },
    });
    if (dbServices && dbServices.length > 0) {
      services = dbServices;
    }
  } catch (err) {
    console.warn("[ADMIN SERVICES DB FALLBACK]:", err);
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Sliders className="w-4 h-4 text-amber-400" />
            <span className="text-xs font-mono uppercase text-zinc-400">Content Management</span>
          </div>
          <h1 className="text-2xl font-black text-white">Services & Audio Offerings</h1>
          <p className="text-xs text-zinc-400 mt-1">
            Manage live sound rental packages, church workshops, flight case distribution, and deliverables.
          </p>
        </div>
      </div>

      <ServicesClient initialServices={services} />
    </div>
  );
}
