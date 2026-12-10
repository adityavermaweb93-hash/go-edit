import { NextResponse } from "next/server";
import { readFacilitiesData } from "@/lib/facilities";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const data = await readFacilitiesData();
    return NextResponse.json({ data }, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (err) {
    console.error("[facilities GET]", err);
    return NextResponse.json(
      { error: "Failed to load facilities" },
      { status: 500 }
    );
  }
}
