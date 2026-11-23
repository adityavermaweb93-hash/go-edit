import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { getInvoices, createInvoice, logActivity } from "@/lib/contentStore";

export const revalidate = 0;

export async function GET(req: NextRequest) {
  const auth = await requireAuth(req);
  if ("error" in auth) return auth.error;

  const invoices = await getInvoices();
  return NextResponse.json({ success: true, invoices, total: invoices.length });
}

export async function POST(req: NextRequest) {
  const auth = await requireAuth(req);
  if ("error" in auth) return auth.error;

  try {
    const body = await req.json();

    if (!body.clientName || !body.clientPhone || body.totalAmount === undefined) {
      return NextResponse.json(
        { error: "Client name, phone, and total amount are required" },
        { status: 400 }
      );
    }

    const invoice = await createInvoice({
      quotationId: body.quotationId || null,
      bookingId: body.bookingId || null,
      customerId: body.customerId || null,
      clientName: body.clientName,
      clientPhone: body.clientPhone,
      clientEmail: body.clientEmail || null,
      totalAmount: Number(body.totalAmount) || 0,
      amountPaid: Number(body.amountPaid) || 0,
      dueDate: body.dueDate || null,
      paymentMethod: body.paymentMethod || null,
      notes: body.notes || null,
    });

    await logActivity({
      adminId: auth.user.userId,
      action: "CREATE_INVOICE",
      entity: "Invoice",
      entityId: invoice.id,
      description: `Issued invoice ${invoice.invoiceNumber} for ${invoice.clientName} (Total: ₹${invoice.totalAmount.toLocaleString("en-IN")})`,
    });

    return NextResponse.json({ success: true, invoice }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Failed to create invoice" }, { status: 500 });
  }
}