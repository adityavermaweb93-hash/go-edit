import React from "react";
import AdminNav from "@/components/AdminNav";

export const metadata = {
  title: "Admin Dashboard | UD Sounds Management Portal",
  description: "Secure administrative dashboard for managing UD Sounds services, gallery, bookings, and website content.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#07090e] text-zinc-100 selection:bg-sky-500 selection:text-black">
      <AdminNav />
      <main className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">{children}</main>
    </div>
  );
}
