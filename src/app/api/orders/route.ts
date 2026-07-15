import { NextRequest, NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { z } from "zod";
import { db } from "@/lib/db";
import { orderCode } from "@/lib/format";
import { authorizeOrderAdmin } from "@/lib/order-admin";
import {
  DELIVERY_FEE,
  customRecipeFromLabels,
  priceBurgerExtras,
  priceCustomRecipe,
  validateCustomRecipe,
  type CustomBurgerRecipe,
} from "@/lib/order-pricing";
import {
  FALLBACK_BURGERS,
  FALLBACK_LOCATIONS,
  FALLBACK_PROMOS,
  type CatalogBurger,
  type CatalogLocation,
} from "@/lib/catalog-fallback";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const CustomRecipeSchema = z.object({
  pan: z.string().min(1).max(40),
  carne: z.string().min(1).max(40),
  queso: z.string().min(1).max(40),
  toppings: z.array(z.string().min(1).max(40)).max(7),
  salsas: z.array(z.string().min(1).max(40)).max(5),
});

const CatalogOrderItemSchema = z.object({
  kind: z.literal("catalog"),
  burgerId: z.string().min(1).max(80),
  quantity: z.number().int().min(1).max(10),
  extras: z.array(z.string().min(1).max(40)).max(6).default([]),
});

const CustomOrderItemSchema = z
  .object({
    kind: z.literal("custom"),
    quantity: z.number().int().min(1).max(10),
    recipe: CustomRecipeSchema.optional(),
    // Only used to upgrade carts persisted before canonical recipe IDs were stored.
    recipeLabels: z.array(z.string().min(1).max(80)).max(20).optional(),
  })
  .refine((item) => Boolean(item.recipe || item.recipeLabels?.length), {
    message: "La burger personalizada necesita una receta",
  });

const OrderSchema = z.object({
  customerName: z.string().trim().min(2).max(120),
  customerPhone: z
    .string()
    .trim()
    .min(8)
    .max(24)
    .refine((phone) => phone.replace(/\D/g, "").length >= 10, "Teléfono incompleto"),
  locationId: z.string().trim().min(1).max(80),
  type: z.enum(["pickup", "delivery"]),
  promoCode: z.string().trim().min(3).max(40).transform((code) => code.toUpperCase()).optional(),
  notes: z.string().trim().max(500).optional().nullable(),
  items: z.array(z.union([CatalogOrderItemSchema, CustomOrderItemSchema])).min(1).max(30),
});

class OrderRequestError extends Error {
  constructor(public readonly status: number, message: string) {
    super(message);
  }
}

type OrderWithDetails = Prisma.OrderGetPayload<{
  include: {
    items: { include: { burger: true } };
    location: true;
    statusEvents: true;
  };
}>;

function money(value: number) {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

function parseExtras(value: string) {
  try {
    const parsed: unknown = JSON.parse(value);
    return Array.isArray(parsed) && parsed.every((entry) => typeof entry === "string") ? parsed : [];
  } catch {
    return [];
  }
}

function serializeOrder(order: OrderWithDetails) {
  return {
    ...order,
    subtotal: Number(order.subtotal),
    discount: Number(order.discount),
    deliveryFee: Number(order.deliveryFee),
    total: Number(order.total),
    items: order.items.map((item) => ({
      ...item,
      unitPrice: Number(item.unitPrice),
      extras: parseExtras(item.extras),
    })),
  };
}

async function resolveLocation(tx: Prisma.TransactionClient, requestedId: string) {
  const stored = await tx.location.findUnique({ where: { id: requestedId } });
  if (stored) return stored;

  const fallback = FALLBACK_LOCATIONS.find(
    (location) => location.id === requestedId || location.slug === requestedId
  );
  if (!fallback) throw new OrderRequestError(404, "Sucursal no encontrada");

  const bySlug = await tx.location.findUnique({ where: { slug: fallback.slug } });
  if (bySlug) return bySlug;
  return tx.location.create({ data: locationCreateData(fallback) });
}

function locationCreateData(location: CatalogLocation) {
  return {
    id: location.id,
    slug: location.slug,
    name: location.name,
    area: location.area,
    address: location.address,
    phone: location.phone,
    hours: location.hours,
    lat: location.lat,
    lng: location.lng,
    capacity: location.capacity,
    image: location.image,
    isFlagship: location.isFlagship,
  };
}

async function resolveBurger(tx: Prisma.TransactionClient, requestedId: string) {
  const stored = await tx.burger.findUnique({ where: { id: requestedId } });
  if (stored) return stored;

  const fallback = FALLBACK_BURGERS.find(
    (burger) => burger.id === requestedId || burger.slug === requestedId
  );
  if (!fallback) throw new OrderRequestError(404, "Una de las burgers ya no existe");

  const bySlug = await tx.burger.findUnique({ where: { slug: fallback.slug } });
  if (bySlug) return bySlug;
  return tx.burger.create({ data: burgerCreateData(fallback) });
}

function burgerCreateData(burger: CatalogBurger) {
  return {
    id: burger.id,
    slug: burger.slug,
    name: burger.name,
    tagline: burger.tagline,
    description: burger.description,
    price: burger.price,
    category: burger.category,
    protein: burger.protein,
    spiceLevel: burger.spiceLevel,
    kcal: burger.kcal,
    weight: burger.weight,
    hero: burger.hero,
    signature: burger.signature,
    available: burger.available,
    image: burger.image,
    tags: JSON.stringify(burger.tags),
    ingredients: JSON.stringify(burger.ingredients),
    rating: burger.rating,
    reviewCount: burger.reviewCount,
  };
}

async function resolvePromo(tx: Prisma.TransactionClient, code?: string) {
  if (!code) return null;
  const stored = await tx.promo.findFirst({ where: { code, active: true } });
  if (stored) {
    if (stored.validUntil && stored.validUntil < new Date()) {
      throw new OrderRequestError(410, "La promoción expiró");
    }
    return { code: stored.code, discount: stored.discount };
  }

  const fallback = FALLBACK_PROMOS.find((promo) => promo.code === code && promo.active);
  if (!fallback) throw new OrderRequestError(404, "Código de promoción no válido");
  if (fallback.validUntil && new Date(fallback.validUntil) < new Date()) {
    throw new OrderRequestError(410, "La promoción expiró");
  }
  return { code: fallback.code, discount: fallback.discount };
}

export async function GET(req: NextRequest) {
  const auth = authorizeOrderAdmin(req);
  if (auth === "missing-config") {
    return NextResponse.json({ error: "Administración de órdenes no configurada" }, { status: 503 });
  }
  if (auth !== "authorized") {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  try {
    const orders = await db.order.findMany({
      orderBy: { createdAt: "desc" },
      take: 50,
      include: {
        items: { include: { burger: true } },
        location: true,
        statusEvents: { orderBy: { createdAt: "asc" } },
      },
    });
    return NextResponse.json({ orders: orders.map(serializeOrder) });
  } catch (error) {
    console.error("[orders:list] database unavailable", error);
    return NextResponse.json({ error: "Servicio de órdenes no disponible" }, { status: 503 });
  }
}

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "El cuerpo debe ser JSON válido" }, { status: 400 });
  }

  const parsed = OrderSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Revisa los datos de la orden", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const totalUnits = parsed.data.items.reduce((total, item) => total + item.quantity, 0);
  if (totalUnits > 50) {
    return NextResponse.json({ error: "La orden excede el máximo de 50 artículos" }, { status: 400 });
  }

  try {
    const order = await db.$transaction(async (tx) => {
      const location = await resolveLocation(tx, parsed.data.locationId);
      const promo = await resolvePromo(tx, parsed.data.promoCode);
      const pricedItems: Array<{
        burgerId?: string;
        kind: "catalog" | "custom";
        itemName: string;
        itemImage?: string;
        quantity: number;
        unitPrice: number;
        labels: string[];
        configuration: Prisma.InputJsonValue;
      }> = [];

      for (const item of parsed.data.items) {
        if (item.kind === "catalog") {
          const burger = await resolveBurger(tx, item.burgerId);
          if (!burger.available) throw new OrderRequestError(409, `${burger.name} no está disponible`);
          let extras;
          try {
            extras = priceBurgerExtras(item.extras);
          } catch (error) {
            throw new OrderRequestError(400, error instanceof Error ? error.message : "Extras inválidos");
          }
          pricedItems.push({
            burgerId: burger.id,
            kind: "catalog",
            itemName: burger.name,
            itemImage: burger.image,
            quantity: item.quantity,
            unitPrice: money(burger.price + extras.price),
            labels: extras.labels,
            configuration: { extras: item.extras },
          });
          continue;
        }

        const recipe = item.recipe ?? customRecipeFromLabels(item.recipeLabels ?? []);
        if (!recipe) throw new OrderRequestError(400, "La receta personalizada no es válida");
        const recipeError = validateCustomRecipe(recipe as CustomBurgerRecipe);
        if (recipeError) throw new OrderRequestError(400, recipeError);
        const custom = priceCustomRecipe(recipe as CustomBurgerRecipe);
        pricedItems.push({
          kind: "custom",
          itemName: "Mi Burger Custom",
          itemImage: "/images/burger-toreada.png",
          quantity: item.quantity,
          unitPrice: custom.price,
          labels: custom.labels,
          configuration: {
            pan: recipe.pan,
            carne: recipe.carne,
            queso: recipe.queso,
            toppings: recipe.toppings,
            salsas: recipe.salsas,
          },
        });
      }

      const subtotal = money(
        pricedItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0)
      );
      const discount = money(subtotal * ((promo?.discount ?? 0) / 100));
      const deliveryFee = parsed.data.type === "delivery" ? DELIVERY_FEE : 0;
      const total = money(subtotal - discount + deliveryFee);
      const eta = parsed.data.type === "delivery" ? 40 : 25;

      return tx.order.create({
        data: {
          code: orderCode(),
          customerName: parsed.data.customerName,
          customerPhone: parsed.data.customerPhone,
          locationId: location.id,
          type: parsed.data.type,
          status: "received",
          subtotal: new Prisma.Decimal(subtotal),
          discount: new Prisma.Decimal(discount),
          deliveryFee: new Prisma.Decimal(deliveryFee),
          total: new Prisma.Decimal(total),
          promoCode: promo?.code ?? null,
          eta,
          notes: parsed.data.notes || null,
          items: {
            create: pricedItems.map((item) => ({
              burgerId: item.burgerId,
              kind: item.kind,
              itemName: item.itemName,
              itemImage: item.itemImage,
              quantity: item.quantity,
              unitPrice: new Prisma.Decimal(item.unitPrice),
              extras: JSON.stringify(item.labels),
              configuration: item.configuration,
            })),
          },
          statusEvents: { create: { status: "received", note: "Orden recibida" } },
        },
        include: {
          items: { include: { burger: true } },
          location: true,
          statusEvents: { orderBy: { createdAt: "asc" } },
        },
      });
    });

    return NextResponse.json({ order: serializeOrder(order) }, { status: 201 });
  } catch (error) {
    if (error instanceof OrderRequestError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    console.error("[orders:create] database unavailable", error);
    return NextResponse.json(
      { error: "No pudimos guardar tu orden. Intenta de nuevo en unos minutos." },
      { status: 503 }
    );
  }
}
