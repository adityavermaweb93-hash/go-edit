import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { getServices, saveService } from "@/lib/contentStore";

export const revalidate = 0;

export async function GET() {
  const services = await getServices();
  return NextResponse.json({ services });
}

export async function POST(req: NextRequest) {
  const auth = await requireAuth(req);
  if ("error" in auth) return auth.error;

  const body = await req.json();
  const service = await saveService(body);

  return NextResponse.json({ success: true, service }, { status: 201 });
}
