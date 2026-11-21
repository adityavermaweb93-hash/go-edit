import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import {
  getSiteDatabase,
  getSiteSettings,
  updateSiteSettings,
  saveSiteDatabase,
} from "@/lib/contentStore";

export const revalidate = 0;

export async function GET() {
  const db = await getSiteDatabase();
  return NextResponse.json({ settings: db.settings, seo: db.seo });
}

export async function PUT(req: NextRequest) {
  const auth = await requireAuth(req);
  if ("error" in auth) return auth.error;

  const body = await req.json();
  const settingsData = body.settings || (body.businessName ? body : null);

  let updatedSettings = null;
  if (settingsData) {
    updatedSettings = await updateSiteSettings(settingsData);
  }

  if (body.seo && Array.isArray(body.seo)) {
    const db = await getSiteDatabase();
    db.seo = body.seo;
    await saveSiteDatabase(db);
  }

  // Also attempt SQLite write as secondary backup
  try {
    if (updatedSettings) {
      await prisma.siteSetting.upsert({
        where: { id: "default" },
        update: {
          businessName: updatedSettings.businessName,
          tagline: updatedSettings.tagline,
          aboutShort: updatedSettings.aboutShort,
          aboutStory: updatedSettings.aboutStory,
          email: updatedSettings.email,
          phone: updatedSettings.phone,
          whatsappNumber: updatedSettings.whatsappNumber,
          address: updatedSettings.address,
          city: updatedSettings.city,
          state: updatedSettings.state,
          country: updatedSettings.country,
          instagramUrl: updatedSettings.instagramUrl,
          primaryColor: updatedSettings.primaryColor,
          accentColor: updatedSettings.accentColor,
        },
        create: {
          id: "default",
          businessName: updatedSettings.businessName,
          tagline: updatedSettings.tagline,
          aboutShort: updatedSettings.aboutShort,
          aboutStory: updatedSettings.aboutStory,
          email: updatedSettings.email,
          phone: updatedSettings.phone,
          whatsappNumber: updatedSettings.whatsappNumber,
          address: updatedSettings.address,
          city: updatedSettings.city,
          state: updatedSettings.state,
          country: updatedSettings.country,
          instagramUrl: updatedSettings.instagramUrl,
          primaryColor: updatedSettings.primaryColor,
          accentColor: updatedSettings.accentColor,
        },
      });
    }
  } catch (dbErr) {
    // Ignore SQLite file lock on serverless
  }

  return NextResponse.json({ success: true, settings: updatedSettings });
}
