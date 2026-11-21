import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { getProjects, saveProject } from "@/lib/contentStore";

export const revalidate = 0;

export async function GET() {
  const projects = await getProjects();
  return NextResponse.json({ projects });
}

export async function POST(req: NextRequest) {
  const auth = await requireAuth(req);
  if ("error" in auth) return auth.error;

  const body = await req.json();
  const project = await saveProject(body);

  return NextResponse.json({ success: true, project }, { status: 201 });
}
