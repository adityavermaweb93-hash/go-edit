import React from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { getServices } from "@/lib/contentStore";
import ServicesClient from "./ServicesClient";

export const revalidate = 0;

export default async function AdminServicesPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const services = await getServices();

  return (
    <div className="space-y-8">
      <ServicesClient initialServices={services} />
    </div>
  );
}
