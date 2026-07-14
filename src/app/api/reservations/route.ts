import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { z } from "zod";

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

export async function GET() {
  const reservations = await db.reservation.findMany({
    orderBy: { createdAt: "desc" },
    take: 50,
    include: { location: true },
  });
  return NextResponse.json({ reservations });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = ReservationSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
    }

    const location = await db.location.findUnique({ where: { id: parsed.data.locationId } });
    if (!location) {
      return NextResponse.json({ error: "Sucursal no encontrada" }, { status: 404 });
    }

    // Anti-spam: max 20 reservas por día por sucursal (simulación de alta concurrencia)
    const dayReservations = await db.reservation.count({
      where: {
        locationId: parsed.data.locationId,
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
      data: { ...parsed.data, status: "confirmed" },
      include: { location: true },
    });

    return NextResponse.json({ reservation }, { status: 201 });
  } catch (e) {
    return NextResponse.json({ error: "Error interno" }, { status: 500 });
  }
}
