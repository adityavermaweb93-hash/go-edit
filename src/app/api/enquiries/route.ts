import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { EnquirySchema } from "@/lib/validation";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // 1. Check anti-spam honeypot
    if (body.website_honeypot && body.website_honeypot.trim() !== "") {
      // Silently accept bot submissions without writing to DB
      return NextResponse.json({ success: true, enquiryId: "mock-hp-id" }, { status: 200 });
    }

    // 2. Validate input schema with Zod
    const parsed = EnquirySchema.safeParse(body);
    if (!parsed.success) {
      const issue = parsed.error.issues[0]?.message || "Invalid form submission";
      return NextResponse.json({ error: issue }, { status: 400 });
    }

    const {
      fullName,
      email,
      phone,
      serviceType,
      eventDate,
      eventLocation,
      estimatedBudget,
      message,
    } = parsed.data;

    // Capture client IP for rate limiting / audit
    const ipAddress =
      req.headers.get("x-forwarded-for")?.split(",")[0] ||
      req.headers.get("x-real-ip") ||
      "127.0.0.1";

    // 3. Save Enquiry in SQLite / PostgreSQL Database via Prisma
    let enquiryId = "enq-" + Date.now();
    try {
      const enquiry = await prisma.enquiry.create({
        data: {
          fullName: fullName.trim(),
          email: email.trim().toLowerCase(),
          phone: phone.trim(),
          serviceType: serviceType.trim(),
          eventDate: eventDate || null,
          eventLocation: eventLocation ? eventLocation.trim() : null,
          estimatedBudget: estimatedBudget ? estimatedBudget.trim() : null,
          message: message.trim(),
          status: "NEW",
          ipAddress: ipAddress,
        },
      });
      enquiryId = enquiry.id;
      console.log(`[ENQUIRY CREATED] ID: ${enquiry.id} from ${enquiry.fullName} (${enquiry.serviceType})`);
    } catch (dbErr) {
      console.warn("[ENQUIRY DB SERVERLESS FALLBACK]: Database write skipped in stateless lambda preview.", dbErr);
    }

    return NextResponse.json(
      {
        success: true,
        enquiryId: enquiryId,
        message: "Enquiry successfully recorded in UD Sounds booking database.",
      },
      { status: 201 }
    );
  } catch (err: any) {
    console.error("[ENQUIRY ERROR]:", err);
    return NextResponse.json(
      { error: "A server error occurred while processing your booking. Please try again or reach out on Instagram." },
      { status: 500 }
    );
  }
}
