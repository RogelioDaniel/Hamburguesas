import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { cacheGet, cacheSet } from "@/lib/format";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get("code");
  const cacheKey = `promos:${code ?? "all"}`;
  const cached = cacheGet(cacheKey);
  if (cached) return NextResponse.json(cached);

  let promos;
  if (code) {
    promos = await db.promo.findFirst({
      where: { code: code.toUpperCase(), active: true },
    });
    if (!promos) {
      return NextResponse.json({ error: "Código no válido" }, { status: 404 });
    }
    if (promos.validUntil && promos.validUntil < new Date()) {
      return NextResponse.json({ error: "Promoción expirada" }, { status: 410 });
    }
    const result = { promo: promos };
    cacheSet(cacheKey, result, 30_000);
    return NextResponse.json(result);
  }

  promos = await db.promo.findMany({ where: { active: true }, orderBy: { discount: "desc" } });
  const result = { promos };
  cacheSet(cacheKey, result, 30_000);
  return NextResponse.json(result);
}
