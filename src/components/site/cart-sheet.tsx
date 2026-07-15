"use client";

import * as React from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingBag, Plus, Minus, Trash2, Loader2, CheckCircle2, Tag, Clock, MapPin,
} from "lucide-react";
import {
  Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCart } from "@/store/cart";
import { formatCurrency } from "@/lib/format";
import { DELIVERY_FEE } from "@/lib/order-pricing";
import { toast } from "sonner";

interface Location {
  id: string;
  name: string;
  area: string;
}

export function CartSheet() {
  const { items, isOpen, close, updateQty, remove, total, clear } = useCart();
  const [locations, setLocations] = React.useState<Location[]>([]);
  const [step, setStep] = React.useState<"cart" | "checkout" | "done">("cart");
  const [orderCode, setOrderCode] = React.useState("");
  const [eta, setEta] = React.useState(25);
  const [submitting, setSubmitting] = React.useState(false);
  const [promoCode, setPromoCode] = React.useState("");
  const [promoApplied, setPromoApplied] = React.useState<number | null>(null);
  const [promoChecking, setPromoChecking] = React.useState(false);
  const [orderType, setOrderType] = React.useState<"pickup" | "delivery">("pickup");

  React.useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/locations", { cache: "no-store" });
        const data = await res.json();
        if (data.locations) {
          setLocations(data.locations.map((l: Location) => ({ id: l.id, name: l.name, area: l.area })));
        }
      } catch (e) {
        console.error(e);
      }
    })();
  }, []);

  React.useEffect(() => {
    if (!isOpen) {
      const t = setTimeout(() => {
        setStep("cart");
        setOrderType("pickup");
      }, 300);
      return () => clearTimeout(t);
    }
  }, [isOpen]);

  const subtotal = total();
  const discount = promoApplied ? (subtotal * promoApplied) / 100 : 0;
  const deliveryFee = orderType === "delivery" ? DELIVERY_FEE : 0;
  const finalTotal = Math.max(0, subtotal - discount + deliveryFee);

  const applyPromo = async () => {
    if (!promoCode.trim()) return;
    setPromoChecking(true);
    try {
      const res = await fetch(`/api/promo?code=${encodeURIComponent(promoCode.toUpperCase())}`, { cache: "no-store" });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Código no válido");
        setPromoApplied(null);
        return;
      }
      setPromoApplied(data.promo.discount);
      toast.success(`Promoción aplicada: ${data.promo.title}`, {
        description: `${data.promo.discount}% de descuento`,
      });
    } catch {
      toast.error("Error al validar código");
    } finally {
      setPromoChecking(false);
    }
  };

  const handleCheckout = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    const fd = new FormData(e.currentTarget);
    const payload = {
      customerName: fd.get("customerName"),
      customerPhone: fd.get("customerPhone"),
      locationId: fd.get("locationId"),
      type: orderType,
      promoCode: promoApplied ? promoCode.trim().toUpperCase() : undefined,
      notes: fd.get("notes") || null,
      items: items.map((item) =>
        item.customRecipe
          ? { kind: "custom" as const, quantity: item.quantity, recipe: item.customRecipe }
          : item.burgerId.startsWith("custom-")
            ? { kind: "custom" as const, quantity: item.quantity, recipeLabels: item.extras }
            : {
                kind: "catalog" as const,
                burgerId: item.burgerId,
                quantity: item.quantity,
                extras: item.extras,
              }
      ),
    };

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "No pudimos procesar tu orden");
        return;
      }
      setOrderCode(data.order.code);
      setEta(data.order.eta);
      setStep("done");
      clear();
      setPromoApplied(null);
      setPromoCode("");
      toast.success("Orden recibida", { description: `Código ${data.order.code}` });
    } catch {
      toast.error("Error de red");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Sheet open={isOpen} onOpenChange={close}>
      <SheetContent
        side="right"
        className="flex w-full flex-col gap-0 border-l-2 border-blood/30 bg-cream p-0 sm:max-w-md"
        style={{
          paddingTop: "env(safe-area-inset-top, 0px)",
          paddingBottom: "env(safe-area-inset-bottom, 0px)",
        }}
      >
        <SheetHeader className="border-b-2 border-ink/15 bg-cream py-4 pl-5 pr-16">
          <div className="flex items-center">
            <SheetTitle className="flex items-center gap-2 font-display text-3xl text-blood stroke-white-sm">
              <ShoppingBag className="h-6 w-6 text-blood" />
              {step === "cart" && "Tu carrito"}
              {step === "checkout" && "Checkout"}
              {step === "done" && "¡Listo!"}
            </SheetTitle>
          </div>
          <SheetDescription className="sr-only">Carrito de compras</SheetDescription>
        </SheetHeader>

        {/* CART STEP */}
        {step === "cart" && (
          <>
            <div className="flex-1 overflow-y-auto">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center px-8 text-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-blood/10">
                    <ShoppingBag className="h-9 w-9 text-blood/50" />
                  </div>
                  <h3 className="mt-6 font-display text-3xl text-blood">Tu carrito está vacío</h3>
                  <p className="mt-2 text-sm text-ink/60">Explora el menú y añade tus burgers favoritas.</p>
                  <Button asChild className="mt-6 h-11 rounded-full bg-blood text-cream hover:bg-ink">
                    <a href="#menu" onClick={close}>Ver el menú</a>
                  </Button>
                </div>
              ) : (
                <ul className="divide-y-2 divide-ink/10">
                  <AnimatePresence>
                    {items.map((item) => (
                      <motion.li
                        key={item.id}
                        layout
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20, height: 0 }}
                        className="flex gap-3 p-4"
                      >
                        <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-white">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className="object-cover"
                            sizes="96px"
                            style={{ mixBlendMode: "multiply" }}
                          />
                        </div>
                        <div className="flex flex-1 flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="font-display text-xl text-blood leading-none">{item.name}</h4>
                            <button
                              onClick={() => remove(item.id)}
                              aria-label={`Eliminar ${item.name}`}
                              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-ink/40 transition-colors hover:bg-blood/10 hover:text-blood"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                          {item.extras.length > 0 && (
                            <p className="mt-0.5 text-xs text-ink/50">+ {item.extras.length} extra{item.extras.length > 1 ? "s" : ""}</p>
                          )}
                          <div className="mt-auto flex items-center justify-between pt-2">
                            <div className="flex items-center gap-2">
                              <button onClick={() => updateQty(item.id, item.quantity - 1)} aria-label="Disminuir" className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink/20 hover:border-blood hover:text-blood">
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="w-6 text-center font-mono font-bold">{item.quantity}</span>
                              <button onClick={() => updateQty(item.id, item.quantity + 1)} aria-label="Aumentar" className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink/20 hover:border-blood hover:text-blood">
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                            <span className="font-mono text-lg font-bold text-blood">
                              {formatCurrency(item.price * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t-2 border-ink/15 bg-cream p-4">
                <div className="mb-4 flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" />
                    <Input
                      placeholder="Código de promoción"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      className="h-11 rounded-full border-2 border-ink/15 pl-9 text-sm"
                    />
                  </div>
                  <Button onClick={applyPromo} disabled={promoChecking || !promoCode.trim()} variant="outline" size="sm" className="h-11 rounded-full border-2 border-ink/20">
                    {promoChecking ? <Loader2 className="h-4 w-4 animate-spin" /> : "Aplicar"}
                  </Button>
                </div>

                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-ink/70">
                    <span>Subtotal</span>
                    <span className="font-mono">{formatCurrency(subtotal)}</span>
                  </div>
                  {promoApplied && (
                    <div className="flex justify-between text-blood">
                      <span>Descuento ({promoApplied}%)</span>
                      <span className="font-mono">-{formatCurrency(discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between border-t-2 border-ink/10 pt-2 text-lg font-bold">
                    <span>Total</span>
                    <span className="font-mono text-blood">{formatCurrency(finalTotal)}</span>
                  </div>
                </div>

                <Button onClick={() => setStep("checkout")} className="mt-4 h-12 w-full rounded-full bg-blood text-cream hover:bg-ink">
                  Continuar al checkout
                </Button>
              </div>
            )}
          </>
        )}

        {/* CHECKOUT STEP */}
        {step === "checkout" && (
          <form onSubmit={handleCheckout} className="flex flex-1 flex-col overflow-hidden">
            <div className="flex-1 space-y-4 overflow-y-auto p-5">
              <div className="space-y-1.5">
                <Label htmlFor="customerName" className="text-xs uppercase tracking-wide text-ink/70">Nombre</Label>
                <Input id="customerName" name="customerName" required minLength={2} placeholder="Tu nombre" className="h-11 rounded-xl border-2 border-ink/15 bg-white/50" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="customerPhone" className="text-xs uppercase tracking-wide text-ink/70">Teléfono</Label>
                <Input id="customerPhone" name="customerPhone" type="tel" required placeholder="+52 55 ..." className="h-11 rounded-xl border-2 border-ink/15 bg-white/50" />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="locationId" className="text-xs uppercase tracking-wide text-ink/70">
                  <MapPin className="mr-1 inline h-3 w-3" />Sucursal
                </Label>
                <select id="locationId" name="locationId" required defaultValue="" className="h-11 w-full rounded-xl border-2 border-ink/15 bg-white/50 px-3 focus:border-blood focus:outline-none">
                  <option value="" disabled>Elige sucursal</option>
                  {locations.map((l) => <option key={l.id} value={l.id}>{l.name} — {l.area}</option>)}
                </select>
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs uppercase tracking-wide text-ink/70">Tipo de entrega</Label>
                <div className="grid grid-cols-2 gap-2">
                  <label className="flex cursor-pointer items-center gap-2 rounded-xl border-2 border-ink/15 bg-white/50 p-3 has-[:checked]:border-blood has-[:checked]:bg-blood/10">
                    <input
                      type="radio"
                      name="type"
                      value="pickup"
                      checked={orderType === "pickup"}
                      onChange={() => setOrderType("pickup")}
                      className="accent-blood"
                    />
                    <div>
                      <div className="text-sm font-bold">Recoger</div>
                      <div className="text-[11px] text-ink/60">25 min · sin costo</div>
                    </div>
                  </label>
                  <label className="flex cursor-pointer items-center gap-2 rounded-xl border-2 border-ink/15 bg-white/50 p-3 has-[:checked]:border-blood has-[:checked]:bg-blood/10">
                    <input
                      type="radio"
                      name="type"
                      value="delivery"
                      checked={orderType === "delivery"}
                      onChange={() => setOrderType("delivery")}
                      className="accent-blood"
                    />
                    <div>
                      <div className="text-sm font-bold">Domicilio</div>
                      <div className="text-[11px] text-ink/60">40 min · $35</div>
                    </div>
                  </label>
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="notes" className="text-xs uppercase tracking-wide text-ink/70">Notas</Label>
                <Input id="notes" name="notes" placeholder="Cocción, alergias..." className="h-11 rounded-xl border-2 border-ink/15 bg-white/50" />
              </div>

              <div className="rounded-2xl bg-blood/10 p-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-ink/70">Artículos</span>
                  <span className="font-mono">{items.reduce((s, i) => s + i.quantity, 0)}</span>
                </div>
                {promoApplied && (
                  <div className="mt-1 flex items-center justify-between text-sm text-blood">
                    <span>Descuento ({promoApplied}%)</span>
                    <span className="font-mono">-{formatCurrency(discount)}</span>
                  </div>
                )}
                {deliveryFee > 0 && (
                  <div className="mt-1 flex items-center justify-between text-sm text-ink/70">
                    <span>Entrega</span>
                    <span className="font-mono">{formatCurrency(deliveryFee)}</span>
                  </div>
                )}
                <div className="mt-2 flex items-center justify-between border-t-2 border-blood/20 pt-2 text-lg font-bold">
                  <span>Total</span>
                  <span className="font-mono text-blood">{formatCurrency(finalTotal)}</span>
                </div>
              </div>
            </div>

            <div className="flex gap-2 border-t-2 border-ink/15 p-4">
              <Button type="button" variant="outline" onClick={() => setStep("cart")} className="h-12 rounded-full border-2 border-ink/20">
                Volver
              </Button>
              <Button type="submit" disabled={submitting} className="h-12 flex-1 rounded-full bg-blood text-cream hover:bg-ink">
                {submitting ? (
                  <><Loader2 className="mr-2 h-5 w-5 animate-spin" />Enviando...</>
                ) : (
                  `Confirmar · ${formatCurrency(finalTotal)}`
                )}
              </Button>
            </div>
          </form>
        )}

        {/* DONE STEP */}
        {step === "done" && (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", duration: 0.6 }}>
              <CheckCircle2 className="h-24 w-24 text-blood" strokeWidth={1.5} />
            </motion.div>
            <h3 className="mt-6 font-display text-4xl text-blood stroke-white-sm">¡Orden confirmada!</h3>
            <p className="mt-3 text-sm text-ink/70">
              Tu pedido ha sido recibido. Te avisaremos por WhatsApp cuando esté listo.
            </p>

            <div className="mt-6 w-full space-y-2 rounded-2xl border-2 border-ink/15 bg-white/50 p-4 text-left">
              <div className="flex items-center justify-between text-sm">
                <span className="text-ink/60">Código</span>
                <span className="font-mono font-bold text-blood">{orderCode}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-ink/60">Tiempo estimado</span>
                <span className="flex items-center gap-1 font-bold">
                  <Clock className="h-4 w-4 text-blood" />
                  {eta} min
                </span>
              </div>
            </div>

            <Button onClick={() => { setStep("cart"); close(); }} className="mt-8 h-11 rounded-full bg-blood text-cream hover:bg-ink">
              Seguir explorando
            </Button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
