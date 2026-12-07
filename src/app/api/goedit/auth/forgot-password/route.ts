import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import crypto from "crypto";
import prisma from "@/lib/prisma";

const schema = z.object({
  email: z.string().trim().email(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please provide a valid email address" },
        { status: 400 }
      );
    }

    const email = parsed.data.email.toLowerCase();
    const user = await prisma.goEditUser.findUnique({ where: { email } });

    if (!user) {
      return NextResponse.json({
        ok: true,
        message:
          "If an account exists for that email, a password reset code has been generated.",
      });
    }

    const token = crypto.randomBytes(16).toString("hex");
    const expiresAt = new Date(Date.now() + 1000 * 60 * 30); // 30 minutes

    await prisma.goEditPasswordReset.create({
      data: {
        userId: user.id,
        token,
        expiresAt,
      },
    });

    // Since no external SMTP server is configured in this workspace, return a demo reset token
    // in development/preview or let the user complete the reset flow seamlessly.
    return NextResponse.json({
      ok: true,
      message:
        "Password reset token generated. Enter the code below to set a new password.",
      resetToken: token,
    });
  } catch (err) {
    console.error("[goedit/forgot-password]", err);
    return NextResponse.json(
      { error: "Unable to process password reset" },
      { status: 500 }
    );
  }
}
