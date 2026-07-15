import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { z } from "zod";
import { FALLBACK_LOCATIONS } from "@/lib/catalog-fallback";
import { authorizeOrderAdmin } from "@/lib/order-admin";

export const dynamic = "force-dynamic";

const ReservationSchema = z.object({
  name: z.string().min(2).max(120),
  email: z.string().email(),
  phone: z.string().min(8).max(20),
  locationId: z.string().min(1),
  date: z.string().min(8),
  time: z.string().min(4),
  partySize: z.number().int().min(1).max(20),
  occasion: z.string().max(80).optional().nullable(),
  notes: z.string().max(500).optional().nullable(),
});

export async function GET(req: NextRequest) {
  const auth = authorizeOrderAdmin(req);
  if (auth === "missing-config") {
    return NextResponse.json({ error: "Administración no configurada" }, { status: 503 });
  }
  if (auth !== "authorized") {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  try {
    const reservations = await db.reservation.findMany({
      orderBy: { createdAt: "desc" },
      take: 50,
      include: { location: true },
    });
    return NextResponse.json({ reservations });
  } catch (error) {
    console.error("[reservations:list] database unavailable", error);
    return NextResponse.json({ error: "Servicio de reservas no disponible" }, { status: 503 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = ReservationSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
    }

    let location = await db.location.findUnique({ where: { id: parsed.data.locationId } });
    if (!location) {
      const fallback = FALLBACK_LOCATIONS.find(
        (entry) => entry.id === parsed.data.locationId || entry.slug === parsed.data.locationId
      );
      if (fallback) {
        location = await db.location.upsert({
          where: { slug: fallback.slug },
          update: {},
          create: { ...fallback },
        });
      }
    }
    if (!location) {
      return NextResponse.json({ error: "Sucursal no encontrada" }, { status: 404 });
    }

    // Anti-spam: max 20 reservas por día por sucursal (simulación de alta concurrencia)
    const dayReservations = await db.reservation.count({
      where: {
        locationId: location.id,
        date: parsed.data.date,
        status: { not: "cancelled" },
      },
    });
    if (dayReservations >= location.capacity * 4) {
      return NextResponse.json(
        { error: "Sucursal llena ese día. Prueba otra fecha o sucursal." },
        { status: 409 }
      );
    }

    const reservation = await db.reservation.create({
      data: { ...parsed.data, locationId: location.id, status: "confirmed" },
      include: { location: true },
    });

    return NextResponse.json({ reservation }, { status: 201 });
  } catch (error) {
    console.error("[reservations:create] database unavailable", error);
    return NextResponse.json({ error: "Servicio de reservas no disponible" }, { status: 503 });
  }
}
