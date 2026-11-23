import { NextRequest, NextResponse } from "next/server";
import { EnquirySchema } from "@/lib/validation";
import { createBooking } from "@/lib/contentStore";

export const revalidate = 0;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // 1. Check anti-spam honeypot
    if (body.website_honeypot && body.website_honeypot.trim() !== "") {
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
      startTime,
      endTime,
      eventLocation,
      venue,
      city,
      estimatedAudience,
      estimatedBudget,
      message,
    } = parsed.data;

    // Capture client IP for rate limiting / audit
    const ipAddress =
      req.headers.get("x-forwarded-for")?.split(",")[0] ||
      req.headers.get("x-real-ip") ||
      "127.0.0.1";

    // 3. Save Enquiry via persistent contentStore (backed by Neon PostgreSQL + Vercel Blob)
    const booking = await createBooking({
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      serviceType: serviceType.trim(),
      eventDate: eventDate || null,
      startTime: startTime || null,
      endTime: endTime || null,
      venue: venue || eventLocation || null,
      eventLocation: eventLocation || venue || null,
      city: city || "Dimapur",
      estimatedAudience: estimatedAudience || null,
      estimatedBudget: estimatedBudget ? estimatedBudget.trim() : null,
      message: message.trim(),
      status: "NEW",
      ipAddress: ipAddress,
    });

    console.log(`[BOOKING CREATED] Ref: ${booking.referenceNumber || booking.id} from ${booking.fullName} (${booking.serviceType})`);

    return NextResponse.json(
      {
        success: true,
        enquiryId: booking.id,
        referenceNumber: booking.referenceNumber || `UDS-${booking.id.slice(0, 8).toUpperCase()}`,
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
