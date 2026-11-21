import React from "react";
import { getAdminSession } from "@/lib/auth";
import { getSiteDatabase } from "@/lib/contentStore";
import WordPressAdminShell from "@/components/WordPressAdminShell";

export const metadata = {
  title: "Dashboard ‹ UD Sounds — WordPress",
  description: "Administrative control panel for UD Sounds live audio reinforcement and event production.",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getAdminSession();
  const db = await getSiteDatabase();

  const counts = {
    enquiries: db.enquiries.length,
    newEnquiries: db.enquiries.filter((e) => e.status === "NEW").length,
    services: db.services.length,
    projects: db.projects.length,
    videos: db.videos.length,
  };

  return (
    <WordPressAdminShell
      user={{
        username: session?.username || "admin",
        email: session?.email || "admin@udsounds.in",
        name: "UD Sounds Admin",
      }}
      counts={counts}
    >
      {children}
    </WordPressAdminShell>
  );
}
