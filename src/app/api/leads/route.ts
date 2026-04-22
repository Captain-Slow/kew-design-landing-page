import { NextRequest, NextResponse } from "next/server";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { drizzle } from "drizzle-orm/d1";
import { leads } from "@/db/schema";
import { leadSchema } from "@/lib/validations";

async function verifyTurnstile(
  token: string,
  secret: string,
): Promise<boolean> {
  try {
    const res = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ secret, response: token }).toString(),
      },
    );
    const data = (await res.json()) as { success: boolean };
    return data.success;
  } catch {
    return false;
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = leadSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid form data", details: parsed.error.flatten() },
        { status: 400 },
      );
    }

    const { turnstileToken, ...leadData } = parsed.data;
    const { env } = await getCloudflareContext({ async: true });

    // Verify Turnstile token (skipped in dev when secret is not set)
    if (env.TURNSTILE_SECRET_KEY) {
      const valid = await verifyTurnstile(
        turnstileToken,
        env.TURNSTILE_SECRET_KEY,
      );
      if (!valid) {
        return NextResponse.json(
          { error: "Security check failed. Please try again." },
          { status: 400 },
        );
      }
    }

    // Insert into D1 (skipped in dev when binding is not configured)
    if (env.DB) {
      const db = drizzle(env.DB);
      await db.insert(leads).values({
        name: leadData.name,
        email: leadData.email,
        phone: leadData.phone ?? null,
        projectType: leadData.projectType || null,
        budget: leadData.budget || null,
        message: leadData.message ?? null,
      });
    }

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (err) {
    console.error("Lead submission error:", err);
    return NextResponse.json(
      { error: "Failed to submit enquiry. Please try again." },
      { status: 500 },
    );
  }
}
