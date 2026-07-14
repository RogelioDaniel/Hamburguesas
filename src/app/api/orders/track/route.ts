import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get("code");

  if (!code) {
    return NextResponse.json({ error: "Código requerido" }, { status: 400 });
  }

  const order = await db.order.findFirst({
    where: { code: code.toUpperCase() },
    include: {
      items: { include: { burger: true } },
      location: true,
    },
  });

  if (!order) {
    return NextResponse.json({ error: "Orden no encontrada" }, { status: 404 });
  }

  // Simulate status progression based on time elapsed
  const elapsed = Date.now() - order.createdAt.getTime();
  let status = order.status;
  if (status === "received" && elapsed > 30_000) status = "preparing";
  if (status === "preparing" && elapsed > 60_000) status = "ready";
  if (status === "ready" && elapsed > 120_000) status = "completed";

  return NextResponse.json({
    order: {
      ...order,
      status,
      items: order.items.map((item) => ({
        ...item,
        extras: JSON.parse(item.extras),
      })),
    },
  });
}
