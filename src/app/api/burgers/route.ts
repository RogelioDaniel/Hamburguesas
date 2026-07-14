import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { cacheGet, cacheSet } from "@/lib/format";

export const dynamic = "force-dynamic";

export async function GET() {
  const cacheKey = "burgers:all";
  const cached = cacheGet<{ id: string; slug: string; name: string; tagline: string; description: string; price: number; category: string; protein: string; spiceLevel: number; kcal: number; weight: number; hero: boolean; signature: boolean; available: boolean; image: string; tags: string[]; ingredients: string[]; rating: number; reviewCount: number; }[]>(cacheKey);
  if (cached) {
    return NextResponse.json({ burgers: cached });
  }

  const burgers = await db.burger.findMany({
    where: { available: true },
    orderBy: [{ hero: "desc" }, { signature: "desc" }, { price: "asc" }],
  });

  const mapped = burgers.map((b) => ({
    ...b,
    tags: JSON.parse(b.tags),
    ingredients: JSON.parse(b.ingredients),
  }));

  cacheSet(cacheKey, mapped, 60_000);
  return NextResponse.json({ burgers: mapped });
}
