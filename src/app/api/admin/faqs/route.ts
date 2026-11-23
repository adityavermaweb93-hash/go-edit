import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { getAllFaqsAdmin, createFaq, logActivity } from "@/lib/contentStore";

export const revalidate = 0;

export async function GET(req: NextRequest) {
  const auth = await requireAuth(req);
  if ("error" in auth) return auth.error;

  const faqs = await getAllFaqsAdmin();
  return NextResponse.json({ success: true, faqs });
}

export async function POST(req: NextRequest) {
  const auth = await requireAuth(req);
  if ("error" in auth) return auth.error;

  try {
    const body = await req.json();

    if (!body.question || !body.answer) {
      return NextResponse.json(
        { error: "Question and answer are required" },
        { status: 400 }
      );
    }

    const created = await createFaq({
      question: body.question,
      answer: body.answer,
      category: body.category || "General",
      displayOrder: Number(body.displayOrder) || 0,
      isPublished: body.isPublished ?? true,
    });

    await logActivity({
      adminId: auth.user.userId,
      action: "CREATE_FAQ",
      entity: "FAQ",
      entityId: created.id,
      description: `Added FAQ: ${created.question.slice(0, 40)}...`,
    });

    return NextResponse.json({ success: true, faq: created }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Failed to create FAQ" }, { status: 500 });
  }
}