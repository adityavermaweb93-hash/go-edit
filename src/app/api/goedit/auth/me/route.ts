import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import prisma from "@/lib/prisma";
import { getSessionUser, hashPassword, verifyPassword } from "@/lib/goedit/auth";

export async function GET() {
  const user = await getSessionUser();
  return NextResponse.json({ user });
}

const updateProfileSchema = z.object({
  name: z.string().trim().min(2).optional(),
  churchName: z.string().trim().nullable().optional(),
  currentPassword: z.string().optional(),
  newPassword: z.string().min(6).optional(),
});

export async function PATCH(req: NextRequest) {
  const sessionUser = await getSessionUser();
  if (!sessionUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const parsed = updateProfileSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid input" },
        { status: 400 }
      );
    }

    const updateData: {
      name?: string;
      churchName?: string | null;
      passwordHash?: string;
    } = {};

    if (parsed.data.name) updateData.name = parsed.data.name;
    if (parsed.data.churchName !== undefined) {
      updateData.churchName = parsed.data.churchName || null;
    }

    if (parsed.data.newPassword) {
      if (!parsed.data.currentPassword) {
        return NextResponse.json(
          { error: "Current password is required to set a new password" },
          { status: 400 }
        );
      }
      const fullUser = await prisma.goEditUser.findUnique({
        where: { id: sessionUser.id },
      });
      if (!fullUser) {
        return NextResponse.json({ error: "User not found" }, { status: 404 });
      }
      const valid = await verifyPassword(
        parsed.data.currentPassword,
        fullUser.passwordHash
      );
      if (!valid) {
        return NextResponse.json(
          { error: "Current password is incorrect" },
          { status: 400 }
        );
      }
      updateData.passwordHash = await hashPassword(parsed.data.newPassword);
    }

    const updated = await prisma.goEditUser.update({
      where: { id: sessionUser.id },
      data: updateData,
      select: {
        id: true,
        name: true,
        email: true,
        churchName: true,
        avatarUrl: true,
        createdAt: true,
      },
    });

    return NextResponse.json({ user: updated });
  } catch (err) {
    console.error("[goedit/me PATCH]", err);
    return NextResponse.json(
      { error: "Failed to update profile" },
      { status: 500 }
    );
  }
}
