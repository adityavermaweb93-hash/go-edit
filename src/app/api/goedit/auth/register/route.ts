import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import prisma from "@/lib/prisma";
import {
  hashPassword,
  signGoEditToken,
  setSessionCookie,
} from "@/lib/goedit/auth";

const registerSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters"),
  email: z.string().trim().email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  churchName: z.string().trim().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = registerSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid input" },
        { status: 400 }
      );
    }

    const email = parsed.data.email.toLowerCase();
    const existing = await prisma.goEditUser.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json(
        { error: "An account with this email already exists" },
        { status: 409 }
      );
    }

    const passwordHash = await hashPassword(parsed.data.password);
    const user = await prisma.goEditUser.create({
      data: {
        name: parsed.data.name,
        email,
        passwordHash,
        churchName: parsed.data.churchName || null,
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        churchName: true,
        avatarUrl: true,
        createdAt: true,
      },
    });

    const token = await signGoEditToken({
      userId: user.id,
      email: user.email,
      name: user.name,
    });
    await setSessionCookie(token);

    return NextResponse.json({ user }, { status: 201 });
  } catch (err) {
    console.error("[goedit/register]", err);
    return NextResponse.json(
      { error: "Unable to create account" },
      { status: 500 }
    );
  }
}
