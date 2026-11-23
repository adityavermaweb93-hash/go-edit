import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { getSiteDatabase, saveSiteDatabase, logActivity } from "@/lib/contentStore";

export const revalidate = 0;

export async function GET(req: NextRequest) {
  const auth = await requireAuth(req);
  if ("error" in auth) return auth.error;

  const db = await getSiteDatabase();

  await logActivity({
    adminId: auth.user.userId,
    action: "DATABASE_EXPORT",
    entity: "System",
    description: "Exported full JSON snapshot of database",
  });

  return new NextResponse(JSON.stringify(db, null, 2), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
      "Content-Disposition": `attachment; filename="ud-sounds-backup-${new Date().toISOString().split("T")[0]}.json"`,
    },
  });
}

export async function POST(req: NextRequest) {
  const auth = await requireAuth(req);
  if ("error" in auth) return auth.error;

  try {
    const body = await req.json();

    if (!body.services || !body.enquiries || !body.settings) {
      return NextResponse.json(
        { error: "Invalid backup file schema. Missing core database arrays." },
        { status: 400 }
      );
    }

    await saveSiteDatabase(body);

    await logActivity({
      adminId: auth.user.userId,
      action: "DATABASE_RESTORE",
      entity: "System",
      description: "Restored database from uploaded JSON snapshot",
    });

    return NextResponse.json({ success: true, message: "Database restored successfully!" });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Failed to restore backup" }, { status: 500 });
  }
}