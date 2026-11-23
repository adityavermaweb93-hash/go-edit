import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { getQuotations, createQuotation, logActivity } from "@/lib/contentStore";

export const revalidate = 0;

export async function GET(req: NextRequest) {
  const auth = await requireAuth(req);
  if ("error" in auth) return auth.error;

  const quotations = await getQuotations();
  return NextResponse.json({ success: true, quotations, total: quotations.length });
}

export async function POST(req: NextRequest) {
  const auth = await requireAuth(req);
  if ("error" in auth) return auth.error;

  try {
    const body = await req.json();

    if (!body.clientName || !body.clientPhone) {
      return NextResponse.json(
        { error: "Client name and client phone are required" },
        { status: 400 }
      );
    }

    if (!body.items || !Array.isArray(body.items) || body.items.length === 0) {
      return NextResponse.json(
        { error: "At least one quotation line item is required" },
        { status: 400 }
      );
    }

    const quotation = await createQuotation({
      bookingId: body.bookingId || null,
      customerId: body.customerId || null,
      clientName: body.clientName,
      clientPhone: body.clientPhone,
      clientEmail: body.clientEmail || null,
      eventName: body.eventName || null,
      eventDate: body.eventDate || null,
      eventVenue: body.eventVenue || null,
      subtotal: Number(body.subtotal) || 0,
      discount: Number(body.discount) || 0,
      transportFee: Number(body.transportFee) || 0,
      technicianFee: Number(body.technicianFee) || 0,
      taxRate: Number(body.taxRate) || 0,
      terms: body.terms || null,
      notes: body.notes || null,
      items: body.items.map((i: any) => ({
        itemType: i.itemType || "EQUIPMENT",
        description: i.description || "Audio Equipment",
        quantity: Number(i.quantity) || 1,
        unitPrice: Number(i.unitPrice) || 0,
      })),
    });

    await logActivity({
      adminId: auth.user.userId,
      action: "CREATE_QUOTATION",
      entity: "Quotation",
      entityId: quotation.id,
      description: `Created quotation ${quotation.quotationNumber} for ${quotation.clientName} (₹${quotation.totalAmount.toLocaleString("en-IN")})`,
    });

    return NextResponse.json({ success: true, quotation }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Failed to create quotation" }, { status: 500 });
  }
}