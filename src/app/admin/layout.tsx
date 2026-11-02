import React from "react";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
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

  let counts = {
    enquiries: 3,
    newEnquiries: 2,
    services: 4,
    projects: 3,
    videos: 3,
  };

  try {
    const [eCount, newECount, sCount, pCount, vCount] = await Promise.all([
      prisma.enquiry.count(),
      prisma.enquiry.count({ where: { status: "NEW" } }),
      prisma.service.count(),
      prisma.project.count(),
      prisma.video.count(),
    ]);

    counts = {
      enquiries: eCount,
      newEnquiries: newECount,
      services: sCount,
      projects: pCount,
      videos: vCount,
    };
  } catch (e) {
    // Graceful fallback counts
  }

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
