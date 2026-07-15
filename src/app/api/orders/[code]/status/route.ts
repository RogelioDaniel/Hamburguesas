import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { authorizeOrderAdmin } from "@/lib/order-admin";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const StatusSchema = z.object({
  status: z.enum(["received", "preparing", "ready", "completed", "cancelled"]),
  note: z.string().trim().max(240).optional().nullable(),
});

const ALLOWED_TRANSITIONS: Record<string, readonly string[]> = {
  received: ["preparing", "cancelled"],
  preparing: ["ready", "cancelled"],
  ready: ["completed", "cancelled"],
  completed: [],
  cancelled: [],
};

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ code: string }> }
) {
  const auth = authorizeOrderAdmin(req);
  if (auth === "missing-config") {
    return NextResponse.json({ error: "Administración de órdenes no configurada" }, { status: 503 });
  }
  if (auth !== "authorized") {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  const parsed = StatusSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Estado inválido", details: parsed.error.flatten() }, { status: 400 });
  }

  const { code: rawCode } = await context.params;
  const code = rawCode.trim().toUpperCase();
  try {
    const existing = await db.order.findUnique({
      where: { code },
      select: { id: true, code: true, status: true, updatedAt: true },
    });
    if (!existing) return NextResponse.json({ error: "Orden no encontrada" }, { status: 404 });
    if (existing.status === parsed.data.status) {
      return NextResponse.json({ order: existing });
    }
    if (!ALLOWED_TRANSITIONS[existing.status]?.includes(parsed.data.status)) {
      return NextResponse.json(
        { error: `No se puede cambiar una orden de ${existing.status} a ${parsed.data.status}` },
        { status: 409 }
      );
    }

    const order = await db.$transaction(async (tx) => {
      const updated = await tx.order.update({
        where: { code },
        data: { status: parsed.data.status },
        select: { id: true, code: true, status: true, updatedAt: true },
      });
      await tx.orderStatusEvent.create({
        data: {
          orderId: existing.id,
          status: parsed.data.status,
          note: parsed.data.note || null,
        },
      });
      return updated;
    });
    return NextResponse.json({ order });
  } catch (error) {
    console.error("[orders:status] database unavailable", error);
    return NextResponse.json({ error: "No se pudo actualizar la orden" }, { status: 503 });
  }
}
