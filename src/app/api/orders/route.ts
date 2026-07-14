import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { z } from "zod";
import { orderCode } from "@/lib/format";

export const dynamic = "force-dynamic";

const OrderItemSchema = z.object({
  burgerId: z.string(),
  quantity: z.number().int().min(1).max(20),
  extras: z.array(z.string()).default([]),
});

const OrderSchema = z.object({
  customerName: z.string().min(2).max(120),
  customerPhone: z.string().min(8).max(20),
  locationId: z.string().min(1),
  type: z.enum(["pickup", "delivery"]),
  notes: z.string().max(500).optional().nullable(),
  items: z.array(OrderItemSchema).min(1),
});

export async function GET() {
  const orders = await db.order.findMany({
    orderBy: { createdAt: "desc" },
    take: 50,
    include: { items: { include: { burger: true } }, location: true },
  });
  return NextResponse.json({ orders });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = OrderSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
    }

    const burgerIds = parsed.data.items.map((i) => i.burgerId);
    const burgers = await db.burger.findMany({ where: { id: { in: burgerIds } } });
    if (burgers.length !== burgerIds.length) {
      return NextResponse.json({ error: "Una o más burgers no existen" }, { status: 404 });
    }

    let total = 0;
    const itemsData = parsed.data.items.map((it) => {
      const burger = burgers.find((b) => b.id === it.burgerId)!;
      const unit = burger.price;
      total += unit * it.quantity;
      return {
        burgerId: it.burgerId,
        quantity: it.quantity,
        unitPrice: unit,
        extras: JSON.stringify(it.extras),
      };
    });

    const eta = parsed.data.type === "delivery" ? 40 : 25;

    const order = await db.order.create({
      data: {
        code: orderCode(),
        customerName: parsed.data.customerName,
        customerPhone: parsed.data.customerPhone,
        locationId: parsed.data.locationId,
        type: parsed.data.type,
        status: "received",
        total,
        eta,
        notes: parsed.data.notes ?? null,
        items: { create: itemsData },
      },
      include: { items: { include: { burger: true } }, location: true },
    });

    return NextResponse.json({ order }, { status: 201 });
  } catch (e) {
    return NextResponse.json({ error: "Error interno" }, { status: 500 });
  }
}
