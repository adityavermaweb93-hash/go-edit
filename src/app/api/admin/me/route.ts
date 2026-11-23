import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const auth = await requireAuth(req);
  if ("error" in auth) {
    return auth.error;
  }

  let user = null;
  try {
    user = await prisma.adminUser.findUnique({
      where: { id: auth.user.userId },
      select: {
        id: true,
        username: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
      },
    });
  } catch (e) {
    // fallback below
  }

  if (!user && (auth.user.username === "adityavermaweb93" || auth.user.username === "admin")) {
    user = {
      id: auth.user.userId || "default-admin-id",
      username: auth.user.username,
      name: "Aditya Verma",
      email: auth.user.email || "adityavermaweb93@gmail.com",
      role: auth.user.role || "ADMIN",
      createdAt: new Date(),
    };
  }

  if (!user) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  return NextResponse.json({ user });
}
