import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

const JWT_SECRET = process.env.JWT_SECRET || "ud_sounds_production_super_secure_jwt_secret_key_2026_xyz";
const key = new TextEncoder().encode(JWT_SECRET);
export const COOKIE_NAME = "ud_sounds_admin_session";

export interface AdminPayload {
  userId: string;
  username: string;
  email: string;
  role: string;
}

export async function createSessionToken(payload: AdminPayload): Promise<string> {
  return await new SignJWT({ ...payload })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(key);
}

export async function verifySessionToken(token: string): Promise<AdminPayload | null> {
  try {
    const { payload } = await jwtVerify(token, key, {
      algorithms: ["HS256"],
    });
    return payload as unknown as AdminPayload;
  } catch (err) {
    return null;
  }
}

export async function getAdminSession(): Promise<AdminPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return null;
  return await verifySessionToken(token);
}

export async function setAdminSessionCookie(token: string) {
  const cookieStore = await cookies();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "";
  const isHttps = siteUrl.startsWith("https://") || process.env.NODE_ENV === "production" || process.env.VERCEL === "1";

  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: isHttps,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });
}

export async function clearAdminSessionCookie() {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}

export async function requireAuth(req?: NextRequest): Promise<{ user: AdminPayload } | { error: NextResponse }> {
  let token: string | undefined;

  // 1. Check req.cookies if NextRequest
  if (req) {
    token = req.cookies.get(COOKIE_NAME)?.value;
    // 2. Check Authorization Header Bearer token
    if (!token) {
      const authHeader = req.headers.get("authorization");
      if (authHeader && authHeader.startsWith("Bearer ")) {
        token = authHeader.substring(7);
      }
    }
  }

  // 3. Fallback to cookies() from next/headers
  if (!token) {
    try {
      const cookieStore = await cookies();
      token = cookieStore.get(COOKIE_NAME)?.value;
    } catch (e) {
      // not in request scope
    }
  }

  if (!token) {
    return {
      error: NextResponse.json({ error: "Unauthorized: Admin session required" }, { status: 401 }),
    };
  }

  const payload = await verifySessionToken(token);
  if (!payload || !["ADMIN", "SUPERADMIN", "MANAGER"].includes(payload.role)) {
    return {
      error: NextResponse.json({ error: "Unauthorized: Invalid or expired session" }, { status: 401 }),
    };
  }

  return { user: payload };
}
