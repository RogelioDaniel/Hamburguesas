import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { cacheGet, cacheSet } from "@/lib/format";
import { FALLBACK_PROMOS } from "@/lib/catalog-fallback";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get("code");
  const cacheKey = `promos:${code ?? "all"}`;
  const cached = cacheGet(cacheKey);
  if (cached) return NextResponse.json(cached);

  try {
    if (code) {
      const promo = await db.promo.findFirst({
        where: { code: code.toUpperCase(), active: true },
      });
      if (promo) {
        if (promo.validUntil && promo.validUntil < new Date()) {
          return NextResponse.json({ error: "Promoción expirada" }, { status: 410 });
        }
        const result = { promo };
        cacheSet(cacheKey, result, 30_000);
        return NextResponse.json(result, { headers: { "x-carne-viva-source": "database" } });
      }
    }

    const promos = await db.promo.findMany({ where: { active: true }, orderBy: { discount: "desc" } });
    if (promos.length > 0 && !code) {
      const result = { promos };
      cacheSet(cacheKey, result, 30_000);
      return NextResponse.json(result, { headers: { "x-carne-viva-source": "database" } });
    }
  } catch {
    // Vercel does not persist the local SQLite file; the packaged catalog is the read fallback.
  }

  if (code) {
    const promo = FALLBACK_PROMOS.find((item) => item.code === code.toUpperCase() && item.active);
    if (!promo) return NextResponse.json({ error: "Código no válido" }, { status: 404 });
    const result = { promo };
    cacheSet(cacheKey, result, 30_000);
    return NextResponse.json(result, { headers: { "x-carne-viva-source": "catalog" } });
  }

  const result = { promos: FALLBACK_PROMOS };
  cacheSet(cacheKey, result, 30_000);
  return NextResponse.json(result, { headers: { "x-carne-viva-source": "catalog" } });
}
