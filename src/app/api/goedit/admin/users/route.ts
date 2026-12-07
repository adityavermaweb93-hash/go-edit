import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import prisma from "@/lib/prisma";
import { getAdminSessionUser, hashPassword } from "@/lib/goedit/auth";

export async function GET() {
  const admin = await getAdminSessionUser();
  if (!admin) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const users = await prisma.goEditUser.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      churchName: true,
      createdAt: true,
      _count: { select: { designs: true, assets: true } },
    },
  });
  return NextResponse.json({ users });
}

const createUserSchema = z.object({
  name: z.string().trim().min(2),
  email: z.string().trim().email(),
  password: z.string().min(6),
  role: z.enum(["ADMIN", "EDITOR", "USER"]).default("USER"),
  churchName: z.string().trim().optional(),
});

export async function POST(req: NextRequest) {
  const admin = await getAdminSessionUser();
  if (!admin || admin.role !== "ADMIN") {
    return NextResponse.json({ error: "Admin role required" }, { status: 403 });
  }

  const body = await req.json();
  const parsed = createUserSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid user data" },
      { status: 400 }
    );
  }

  const email = parsed.data.email.toLowerCase();
  const existing = await prisma.goEditUser.findUnique({ where: { email } });
  if (existing) {
    return NextResponse.json({ error: "Email already in use" }, { status: 409 });
  }

  const passwordHash = await hashPassword(parsed.data.password);
  const user = await prisma.goEditUser.create({
    data: {
      name: parsed.data.name,
      email,
      passwordHash,
      role: parsed.data.role,
      churchName: parsed.data.churchName || null,
    },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      churchName: true,
      createdAt: true,
      _count: { select: { designs: true, assets: true } },
    },
  });

  return NextResponse.json({ user }, { status: 201 });
}

export async function PATCH(req: NextRequest) {
  const admin = await getAdminSessionUser();
  if (!admin || admin.role !== "ADMIN") {
    return NextResponse.json({ error: "Admin role required" }, { status: 403 });
  }

  const { id, role, name, churchName } = await req.json();
  if (!id) return NextResponse.json({ error: "Missing user id" }, { status: 400 });

  const user = await prisma.goEditUser.update({
    where: { id },
    data: {
      ...(role && ["ADMIN", "EDITOR", "USER"].includes(role) ? { role } : {}),
      ...(typeof name === "string" ? { name } : {}),
      ...(typeof churchName === "string" ? { churchName } : {}),
    },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      churchName: true,
      createdAt: true,
      _count: { select: { designs: true, assets: true } },
    },
  });
  return NextResponse.json({ user });
}

export async function DELETE(req: NextRequest) {
  const admin = await getAdminSessionUser();
  if (!admin || admin.role !== "ADMIN") {
    return NextResponse.json({ error: "Admin role required" }, { status: 403 });
  }

  const id = new URL(req.url).searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
  if (id === admin.id) {
    return NextResponse.json(
      { error: "Cannot delete your own admin account" },
      { status: 400 }
    );
  }

  await prisma.goEditUser.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
