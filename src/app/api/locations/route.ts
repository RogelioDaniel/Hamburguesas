import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  const locations = await db.location.findMany({
    orderBy: [{ isFlagship: "desc" }, { name: "asc" }],
  });
  return NextResponse.json({ locations });
}
