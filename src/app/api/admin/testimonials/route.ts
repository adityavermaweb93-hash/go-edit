import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { getAllTestimonialsAdmin, createTestimonial, logActivity } from "@/lib/contentStore";

export const revalidate = 0;

export async function GET(req: NextRequest) {
  const auth = await requireAuth(req);
  if ("error" in auth) return auth.error;

  const testimonials = await getAllTestimonialsAdmin();
  return NextResponse.json({ success: true, testimonials });
}

export async function POST(req: NextRequest) {
  const auth = await requireAuth(req);
  if ("error" in auth) return auth.error;

  try {
    const body = await req.json();

    if (!body.clientName || !body.content) {
      return NextResponse.json(
        { error: "Client name and content are required" },
        { status: 400 }
      );
    }

    const created = await createTestimonial({
      clientName: body.clientName,
      organization: body.organization || null,
      role: body.role || null,
      content: body.content,
      rating: Number(body.rating) || 5,
      isVerified: body.isVerified ?? true,
      isPublished: body.isPublished ?? true,
      displayOrder: Number(body.displayOrder) || 0,
    });

    await logActivity({
      adminId: auth.user.userId,
      action: "CREATE_TESTIMONIAL",
      entity: "Testimonial",
      entityId: created.id,
      description: `Added client review from ${created.clientName}`,
    });

    return NextResponse.json({ success: true, testimonial: created }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Failed to create testimonial" }, { status: 500 });
  }
}