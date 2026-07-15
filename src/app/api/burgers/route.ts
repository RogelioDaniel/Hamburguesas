import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { cacheGet, cacheSet } from "@/lib/format";
import { FALLBACK_BURGERS, type CatalogBurger } from "@/lib/catalog-fallback";

export const dynamic = "force-dynamic";

export async function GET() {
  const cacheKey = "burgers:all";
  const cached = cacheGet<CatalogBurger[]>(cacheKey);
  if (cached) {
    return NextResponse.json({ burgers: cached });
  }

  try {
    const burgers = await db.burger.findMany({
      where: { available: true },
      orderBy: [{ hero: "desc" }, { signature: "desc" }, { price: "asc" }],
    });

    const mapped = burgers.map((burger) => ({
      ...burger,
      tags: JSON.parse(burger.tags) as string[],
      ingredients: JSON.parse(burger.ingredients) as string[],
    }));
    const result = mapped.length > 0 ? mapped : FALLBACK_BURGERS;

    cacheSet(cacheKey, result, 60_000);
    return NextResponse.json(
      { burgers: result },
      { headers: { "x-carne-viva-source": mapped.length > 0 ? "database" : "catalog" } }
    );
  } catch {
    cacheSet(cacheKey, FALLBACK_BURGERS, 60_000);
    return NextResponse.json(
      { burgers: FALLBACK_BURGERS },
      { headers: { "x-carne-viva-source": "catalog" } }
    );
  }
}
