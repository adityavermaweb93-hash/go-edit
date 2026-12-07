import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import prisma from "@/lib/prisma";
import {
  hashPassword,
  signGoEditToken,
  setSessionCookie,
} from "@/lib/goedit/auth";
import { ensureCmsSeeded } from "@/lib/goedit/cmsSeed";

export async function GET() {
  await ensureCmsSeeded();
  const adminCount = await prisma.goEditUser.count({
    where: { role: { in: ["ADMIN", "EDITOR"] } },
  });
  return NextResponse.json({ hasAdmin: adminCount > 0 });
}

const setupSchema = z.object({
  name: z.string().trim().min(2),
  email: z.string().trim().email(),
  password: z.string().min(6),
  churchName: z.string().trim().optional(),
});

export async function POST(req: NextRequest) {
  await ensureCmsSeeded();
  const adminCount = await prisma.goEditUser.count({
    where: { role: "ADMIN" },
  });
  if (adminCount > 0) {
    return NextResponse.json(
      { error: "An administrator account already exists. Please sign in." },
      { status: 403 }
    );
  }

  const body = await req.json();
  const parsed = setupSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid input" },
      { status: 400 }
    );
  }

  const email = parsed.data.email.toLowerCase();
  const passwordHash = await hashPassword(parsed.data.password);

  const existing = await prisma.goEditUser.findUnique({ where: { email } });
  const user = existing
    ? await prisma.goEditUser.update({
        where: { id: existing.id },
        data: { role: "ADMIN", name: parsed.data.name, passwordHash },
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
          churchName: true,
        },
      })
    : await prisma.goEditUser.create({
        data: {
          name: parsed.data.name,
          email,
          passwordHash,
          role: "ADMIN",
          churchName: parsed.data.churchName || "Go-edit Studio",
        },
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
          churchName: true,
        },
      });

  const token = await signGoEditToken({
    userId: user.id,
    email: user.email,
    name: user.name,
  });
  await setSessionCookie(token);

  return NextResponse.json({ user }, { status: 201 });
}
