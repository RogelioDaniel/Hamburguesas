import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { z } from "zod";

export const dynamic = "force-dynamic";

const NewsletterSchema = z.object({
  email: z.string().email(),
  name: z.string().max(120).optional().nullable(),
  source: z.string().max(40).default("footer"),
});

export async function GET() {
  const subs = await db.newsletter.count();
  return NextResponse.json({ count: subs });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = NewsletterSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
    }

    const existing = await db.newsletter.findUnique({ where: { email: parsed.data.email } });
    if (existing) {
      return NextResponse.json({ ok: true, already: true });
    }

    const sub = await db.newsletter.create({ data: parsed.data });
    return NextResponse.json({ ok: true, sub }, { status: 201 });
  } catch (e) {
    return NextResponse.json({ error: "Error interno" }, { status: 500 });
  }
}
