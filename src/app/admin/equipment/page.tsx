import React from "react";
import { getEquipmentCategories, getEquipmentList } from "@/lib/contentStore";
import EquipmentAdminClient from "./EquipmentAdminClient";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata = {
  title: "Equipment Inventory ‹ UD Sounds — Admin",
  description: "Manage pro audio equipment, line arrays, digital consoles, quantities, and rental availability.",
};

export default async function AdminEquipmentPage() {
  const [categories, equipment] = await Promise.all([
    getEquipmentCategories(),
    getEquipmentList(),
  ]);

  return <EquipmentAdminClient initialEquipment={equipment} categories={categories} />;
}
