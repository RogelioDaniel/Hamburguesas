import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { FALLBACK_LOCATIONS } from "@/lib/catalog-fallback";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const locations = await db.location.findMany({
      orderBy: [{ isFlagship: "desc" }, { name: "asc" }],
    });
    const result = locations.length > 0 ? locations : FALLBACK_LOCATIONS;
    return NextResponse.json(
      { locations: result },
      { headers: { "x-carne-viva-source": locations.length > 0 ? "database" : "catalog" } }
    );
  } catch {
    return NextResponse.json(
      { locations: FALLBACK_LOCATIONS },
      { headers: { "x-carne-viva-source": "catalog" } }
    );
  }
}
