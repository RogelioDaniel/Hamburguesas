import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const ORDER_CODE = /^CV-\d{4}-[A-Z0-9]{5,12}$/;

function parseExtras(value: string) {
  try {
    const parsed: unknown = JSON.parse(value);
    return Array.isArray(parsed) && parsed.every((entry) => typeof entry === "string") ? parsed : [];
  } catch {
    return [];
  }
}

export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get("code")?.trim().toUpperCase();
  if (!code || !ORDER_CODE.test(code)) {
    return NextResponse.json({ error: "Ingresa un código de orden válido" }, { status: 400 });
  }

  try {
    const order = await db.order.findUnique({
      where: { code },
      include: {
        items: { include: { burger: true } },
        location: true,
        statusEvents: { orderBy: { createdAt: "asc" } },
      },
    });

    if (!order) {
      return NextResponse.json({ error: "Orden no encontrada" }, { status: 404 });
    }

    const customerDigits = order.customerPhone.replace(/\D/g, "");
    return NextResponse.json(
      {
        order: {
          id: order.id,
          code: order.code,
          customerName: order.customerName.split(/\s+/)[0],
          customerPhone: `••••${customerDigits.slice(-4)}`,
          type: order.type,
          status: order.status,
          subtotal: Number(order.subtotal),
          discount: Number(order.discount),
          deliveryFee: Number(order.deliveryFee),
          total: Number(order.total),
          eta: order.eta,
          notes: null,
          createdAt: order.createdAt,
          location: {
            name: order.location.name,
            area: order.location.area,
            address: order.location.address,
          },
          items: order.items.map((item) => ({
            id: item.id,
            quantity: item.quantity,
            unitPrice: Number(item.unitPrice),
            extras: parseExtras(item.extras),
            burger: {
              name: item.itemName || item.burger?.name || "Burger",
              image: item.itemImage || item.burger?.image || "/images/burger-toreada.png",
            },
          })),
          statusEvents: order.statusEvents.map((event) => ({
            status: event.status,
            note: event.note,
            createdAt: event.createdAt,
          })),
        },
      },
      { headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  } catch (error) {
    console.error("[orders:track] database unavailable", error);
    return NextResponse.json({ error: "Rastreo temporalmente no disponible" }, { status: 503 });
  }
}
