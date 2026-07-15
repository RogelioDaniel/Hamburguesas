import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { z } from "zod";
import { FALLBACK_BURGERS, fallbackReviewsFor } from "@/lib/catalog-fallback";

export const dynamic = "force-dynamic";

const ReviewSchema = z.object({
  burgerId: z.string().min(1),
  name: z.string().min(2).max(80),
  rating: z.number().int().min(1).max(5),
  comment: z.string().min(5).max(500),
});

export async function GET(req: NextRequest) {
  const burgerId = req.nextUrl.searchParams.get("burgerId");
  const where = burgerId ? { burgerId, approved: true } : { approved: true };
  try {
    const reviews = await db.review.findMany({
      where,
      orderBy: { createdAt: "desc" },
      take: 50,
    });
    const result = reviews.length > 0 ? reviews : fallbackReviewsFor(burgerId);
    return NextResponse.json(
      { reviews: result },
      { headers: { "x-carne-viva-source": reviews.length > 0 ? "database" : "catalog" } }
    );
  } catch {
    return NextResponse.json(
      { reviews: fallbackReviewsFor(burgerId) },
      { headers: { "x-carne-viva-source": "catalog" } }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = ReviewSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
    }
    const { burgerId, rating } = parsed.data;
    let burger = await db.burger.findUnique({ where: { id: burgerId } });
    if (!burger) {
      const fallback = FALLBACK_BURGERS.find(
        (entry) => entry.id === burgerId || entry.slug === burgerId
      );
      if (fallback) {
        burger = await db.burger.upsert({
          where: { slug: fallback.slug },
          update: {},
          create: {
            ...fallback,
            tags: JSON.stringify(fallback.tags),
            ingredients: JSON.stringify(fallback.ingredients),
          },
        });
      }
    }
    if (!burger) {
      return NextResponse.json({ error: "Burger no encontrada" }, { status: 404 });
    }

    const review = await db.review.create({
      data: { ...parsed.data, burgerId: burger.id, approved: true },
    });

    // Recalcular rating
    const agg = await db.review.aggregate({
      where: { burgerId: burger.id, approved: true },
      _avg: { rating: true },
      _count: { rating: true },
    });
    await db.burger.update({
      where: { id: burger.id },
      data: {
        rating: Number(agg._avg.rating?.toFixed(2)) || burger.rating,
        reviewCount: agg._count.rating || burger.reviewCount,
      },
    });

    return NextResponse.json({ review }, { status: 201 });
  } catch (error) {
    console.error("[reviews:create] database unavailable", error);
    return NextResponse.json({ error: "Servicio de reseñas no disponible" }, { status: 503 });
  }
}
