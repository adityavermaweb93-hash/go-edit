import React from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import EnquiriesClient from "./EnquiriesClient";
import { Inbox } from "lucide-react";

export const revalidate = 0;

export default async function AdminEnquiriesPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  let enquiries: any[] = [];
  try {
    enquiries = await prisma.enquiry.findMany({
      orderBy: { createdAt: "desc" },
    });
  } catch (err) {
    console.warn("[ADMIN ENQUIRIES DB FALLBACK]:", err);
  }

  // Convert dates to ISO strings for client component
  const serialized = enquiries.map((e) => ({
    ...e,
    createdAt: e.createdAt instanceof Date ? e.createdAt.toISOString() : String(e.createdAt || new Date()),
    updatedAt: e.updatedAt instanceof Date ? e.updatedAt.toISOString() : String(e.updatedAt || new Date()),
  }));

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Inbox className="w-4 h-4 text-amber-400" />
            <span className="text-xs font-mono uppercase text-zinc-400">Database Record</span>
          </div>
          <h1 className="text-2xl font-black text-white">Customer Enquiries & Bookings</h1>
          <p className="text-xs text-zinc-400 mt-1">
            Review event dates, venue acoustics, phone numbers, and manage quote status.
          </p>
        </div>
      </div>

      <EnquiriesClient initialEnquiries={serialized} />
    </div>
  );
}
