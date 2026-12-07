import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import bcrypt from "bcryptjs";
import prisma from "@/lib/prisma";

export const GOEDIT_COOKIE_NAME = "goedit_session";

function getSecretKey(): Uint8Array {
  const secret =
    process.env.GOEDIT_JWT_SECRET ||
    process.env.JWT_SECRET ||
    "goedit-dev-secret-change-in-production-32ch";
  return new TextEncoder().encode(secret);
}

export interface GoEditTokenPayload {
  userId: string;
  email: string;
  name: string;
}

export async function signGoEditToken(payload: GoEditTokenPayload): Promise<string> {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("30d")
    .sign(getSecretKey());
}

export async function verifyGoEditToken(
  token: string
): Promise<GoEditTokenPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getSecretKey());
    if (!payload.userId || !payload.email) return null;
    return {
      userId: String(payload.userId),
      email: String(payload.email),
      name: String(payload.name || ""),
    };
  } catch {
    return null;
  }
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

export async function verifyPassword(
  password: string,
  hash: string
): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export async function getSessionUser() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(GOEDIT_COOKIE_NAME)?.value;
    if (!token) return null;
    const payload = await verifyGoEditToken(token);
    if (!payload) return null;

    const user = await prisma.goEditUser.findUnique({
      where: { id: payload.userId },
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
    return user;
  } catch {
    return null;
  }
}

export async function getAdminSessionUser() {
  const user = await getSessionUser();
  if (!user) return null;
  if (user.role !== "ADMIN" && user.role !== "EDITOR") return null;
  return user;
}

export async function setSessionCookie(token: string) {
  const cookieStore = await cookies();
  cookieStore.set(GOEDIT_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30, // 30 days
  });
}

export async function clearSessionCookie() {
  const cookieStore = await cookies();
  cookieStore.delete(GOEDIT_COOKIE_NAME);
}
