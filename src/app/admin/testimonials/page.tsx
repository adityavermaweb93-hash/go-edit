import React from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { getAllTestimonialsAdmin } from "@/lib/contentStore";
import TestimonialsClient from "./TestimonialsClient";
import { MessageSquare } from "lucide-react";

export const revalidate = 0;

export default async function AdminTestimonialsPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const testimonials = await getAllTestimonialsAdmin();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#2c3338]">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <MessageSquare className="w-4 h-4 text-amber-400" />
            <span className="text-[11px] font-mono uppercase text-[#8c8f94]">Client Endorsements & Reviews</span>
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Testimonials Management</h1>
          <p className="text-xs text-[#8c8f94] mt-1">
            Publish authentic client reviews, church recommendations, and festival feedback to the public homepage.
          </p>
        </div>
      </div>

      <TestimonialsClient initialTestimonials={testimonials} />
    </div>
  );
}