import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { promises as fs } from "fs";
import path from "path";

const QuoteSchema = z.object({
  customerName: z.string().trim().min(2, "Customer Name is required."),
  companyName: z.string().trim().optional().default(""),
  phone: z.string().trim().min(7, "Valid Phone Number is required."),
  email: z.string().trim().email("Valid Email Address is required."),
  serviceRequired: z.string().trim().min(2, "Please select a Service Required."),
  equipmentRequired: z.string().trim().optional().default(""),
  projectLocation: z.string().trim().min(2, "Project Location is required."),
  rentalDuration: z.string().trim().optional().default(""),
  requiredDate: z.string().trim().optional().default(""),
  projectDetails: z.string().trim().optional().default(""),
  websiteHoneypot: z.string().optional().default(""),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    if (body.websiteHoneypot && String(body.websiteHoneypot).trim() !== "") {
      return NextResponse.json({ success: true }, { status: 200 });
    }

    const parsed = QuoteSchema.safeParse(body);
    if (!parsed.success) {
      const msg = parsed.error.issues[0]?.message || "Please check all required fields.";
      return NextResponse.json({ error: msg }, { status: 400 });
    }

    const { websiteHoneypot: _hp, ...cleanData } = parsed.data;
    const record = {
      id: `SDS-${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: "NEW",
      ...cleanData,
    };

    const primaryDir = path.join(process.cwd(), "data");
    const fallbackDir = "/tmp";

    async function persistEnquiry(dir: string) {
      const filePath = path.join(dir, "sds-enquiries.json");
      await fs.mkdir(dir, { recursive: true });
      let existing: unknown[] = [];
      try {
        const raw = await fs.readFile(filePath, "utf-8");
        const parsedJson = JSON.parse(raw);
        if (Array.isArray(parsedJson)) existing = parsedJson;
      } catch {
        existing = [];
      }
      existing.unshift(record);
      await fs.writeFile(filePath, JSON.stringify(existing, null, 2), "utf-8");
    }

    try {
      await persistEnquiry(primaryDir);
    } catch {
      await persistEnquiry(fallbackDir);
    }

    return NextResponse.json(
      {
        success: true,
        id: record.id,
        message:
          "Thank you! Your quotation request has been received. Our team will contact you shortly.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to process request. Please call +91 7607318849." },
      { status: 500 }
    );
  }
}
