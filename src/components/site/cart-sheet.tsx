"use client";

import * as React from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingBag,
  X,
  Plus,
  Minus,
  Trash2,
  Loader2,
  CheckCircle2,
  Tag,
  Clock,
  MapPin,
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCart } from "@/store/cart";
import { formatCurrency } from "@/lib/format";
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

  // Reset step when cart opens/closes
  React.useEffect(() => {
    if (!isOpen) {
      const t = setTimeout(() => setStep("cart"), 300);
      return () => clearTimeout(t);
    }
  }, [isOpen]);

  const subtotal = total();
  const discount = promoApplied ? (subtotal * promoApplied) / 100 : 0;
  const finalTotal = Math.max(0, subtotal - discount);

  const applyPromo = async () => {
    if (!promoCode.trim()) return;
    setPromoChecking(true);
    try {
      const res = await fetch(`/api/promo?code=${encodeURIComponent(promoCode.toUpperCase())}`, {
        cache: "no-store",
      });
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
      type: fd.get("type"),
      notes: fd.get("notes") || null,
      items: items.map((i) => ({
        burgerId: i.burgerId,
        quantity: i.quantity,
        extras: i.extras,
      })),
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
      toast.success("Orden recibida", {
        description: `Código ${data.order.code}`,
      });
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
        className="flex w-full flex-col gap-0 border-l-2 border-oro/30 p-0 sm:max-w-md"
      >
        <SheetHeader className="border-b border-border bg-background px-5 py-4">
          <div className="flex items-center justify-between">
            <SheetTitle className="flex items-center gap-2 font-serif text-xl">
              <ShoppingBag className="h-5 w-5 text-oro" />
              {step === "cart" && "Tu carrito"}
              {step === "checkout" && "Checkout"}
              {step === "done" && "Orden confirmada"}
            </SheetTitle>
            <Button
              variant="ghost"
              size="icon"
              onClick={close}
              className="h-8 w-8 rounded-full"
              aria-label="Cerrar carrito"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
          <SheetDescription className="sr-only">
            Revisa tus artículos y completa tu pedido
          </SheetDescription>
        </SheetHeader>

        {/* CART STEP */}
        {step === "cart" && (
          <>
            <div className="flex-1 overflow-y-auto">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center px-8 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                    <ShoppingBag className="h-7 w-7 text-foreground/40" />
                  </div>
                  <h3 className="mt-6 font-serif text-xl">Tu carrito está vacío</h3>
                  <p className="mt-2 text-sm text-foreground/60">
                    Explora el menú y añade tus burgers favoritas.
                  </p>
                  <Button
                    onClick={close}
                    className="mt-6 rounded-full bg-sangre text-amate shadow-blood hover:bg-sangre-deep"
                  >
                    Ver el menú
                  </Button>
                </div>
              ) : (
                <ul className="divide-y divide-border">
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
                        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-carbon">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className="object-cover"
                            sizes="80px"
                          />
                        </div>
                        <div className="flex flex-1 flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="font-serif text-base font-semibold leading-tight">
                              {item.name}
                            </h4>
                            <button
                              onClick={() => remove(item.id)}
                              aria-label={`Eliminar ${item.name}`}
                              className="text-foreground/40 hover:text-sangre"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                          {item.extras.length > 0 && (
                            <p className="mt-0.5 text-[11px] text-foreground/50">
                              + {item.extras.length} extra{item.extras.length > 1 ? "s" : ""}
                            </p>
                          )}
                          <div className="mt-auto flex items-center justify-between pt-2">
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => updateQty(item.id, item.quantity - 1)}
                                aria-label="Disminuir"
                                className="flex h-7 w-7 items-center justify-center rounded-full border border-border hover:border-oro hover:text-oro"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="w-6 text-center font-mono text-sm font-semibold tabular">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateQty(item.id, item.quantity + 1)}
                                aria-label="Aumentar"
                                className="flex h-7 w-7 items-center justify-center rounded-full border border-border hover:border-oro hover:text-oro"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                            <span className="font-mono text-sm font-semibold text-oro tabular">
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
              <div className="border-t border-border bg-background p-4">
                {/* Promo */}
                <div className="mb-4 flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-foreground/40" />
                    <Input
                      placeholder="Código de promoción"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      className="h-9 rounded-full border-border pl-9 text-sm"
                    />
                  </div>
                  <Button
                    onClick={applyPromo}
                    disabled={promoChecking || !promoCode.trim()}
                    variant="outline"
                    size="sm"
                    className="h-9 rounded-full"
                  >
                    {promoChecking ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : "Aplicar"}
                  </Button>
                </div>

                {/* Totals */}
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-foreground/70">
                    <span>Subtotal</span>
                    <span className="tabular">{formatCurrency(subtotal)}</span>
                  </div>
                  {promoApplied && (
                    <div className="flex justify-between text-cilantro">
                      <span>Descuento ({promoApplied}%)</span>
                      <span className="tabular">-{formatCurrency(discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between border-t border-border pt-2 text-base font-semibold">
                    <span>Total</span>
                    <span className="font-mono text-oro tabular">{formatCurrency(finalTotal)}</span>
                  </div>
                </div>

                <Button
                  onClick={() => setStep("checkout")}
                  className="mt-4 h-12 w-full rounded-full bg-sangre text-amate shadow-blood hover:bg-sangre-deep"
                >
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
                <Label htmlFor="customerName" className="text-xs uppercase tracking-wider text-foreground/70">
                  Nombre
                </Label>
                <Input id="customerName" name="customerName" required minLength={2} placeholder="Tu nombre" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="customerPhone" className="text-xs uppercase tracking-wider text-foreground/70">
                  Teléfono
                </Label>
                <Input id="customerPhone" name="customerPhone" type="tel" required placeholder="+52 55 ..." />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="locationId" className="text-xs uppercase tracking-wider text-foreground/70">
                  <MapPin className="mr-1 inline h-3 w-3" />
                  Sucursal
                </Label>
                <select
                  id="locationId"
                  name="locationId"
                  required
                  defaultValue=""
                  className="h-10 w-full rounded-md border border-border bg-background px-3 focus:outline-none focus:ring-2 focus:ring-oro"
                >
                  <option value="" disabled>
                    Elige sucursal
                  </option>
                  {locations.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.name} — {l.area}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs uppercase tracking-wider text-foreground/70">
                  Tipo de entrega
                </Label>
                <div className="grid grid-cols-2 gap-2">
                  <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-border p-3 has-[:checked]:border-oro has-[:checked]:bg-oro/10">
                    <input type="radio" name="type" value="pickup" defaultChecked className="accent-oro" />
                    <div>
                      <div className="text-sm font-semibold">Recoger</div>
                      <div className="text-[11px] text-foreground/60">25 min · sin costo</div>
                    </div>
                  </label>
                  <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-border p-3 has-[:checked]:border-oro has-[:checked]:bg-oro/10">
                    <input type="radio" name="type" value="delivery" className="accent-oro" />
                    <div>
                      <div className="text-sm font-semibold">Domicilio</div>
                      <div className="text-[11px] text-foreground/60">40 min · $35</div>
                    </div>
                  </label>
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="notes" className="text-xs uppercase tracking-wider text-foreground/70">
                  Notas del pedido
                </Label>
                <Input id="notes" name="notes" placeholder="Cocción, alergias, etc." />
              </div>

              {/* Summary */}
              <div className="rounded-xl bg-muted p-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-foreground/70">Artículos</span>
                  <span className="tabular">{items.reduce((s, i) => s + i.quantity, 0)}</span>
                </div>
                {promoApplied && (
                  <div className="mt-1 flex items-center justify-between text-sm text-cilantro">
                    <span>Descuento ({promoApplied}%)</span>
                    <span className="tabular">-{formatCurrency(discount)}</span>
                  </div>
                )}
                <div className="mt-2 flex items-center justify-between border-t border-border pt-2 text-base font-semibold">
                  <span>Total</span>
                  <span className="font-mono text-oro tabular">{formatCurrency(finalTotal)}</span>
                </div>
              </div>
            </div>

            <div className="flex gap-2 border-t border-border p-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => setStep("cart")}
                className="h-12 rounded-full"
              >
                Volver
              </Button>
              <Button
                type="submit"
                disabled={submitting}
                className="h-12 flex-1 rounded-full bg-sangre text-amate shadow-blood hover:bg-sangre-deep"
              >
                {submitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Enviando...
                  </>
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
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", duration: 0.6 }}
            >
              <CheckCircle2 className="h-20 w-20 text-cilantro" strokeWidth={1.5} />
            </motion.div>
            <h3 className="mt-6 font-serif text-3xl font-semibold">¡Orden confirmada!</h3>
            <p className="mt-3 text-sm text-foreground/70">
              Tu pedido ha sido recibido. Te avisaremos por WhatsApp cuando esté listo.
            </p>

            <div className="mt-6 w-full space-y-2 rounded-xl border border-border bg-muted p-4 text-left">
              <div className="flex items-center justify-between text-sm">
                <span className="text-foreground/60">Código</span>
                <span className="font-mono font-semibold text-oro tabular">{orderCode}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-foreground/60">Tiempo estimado</span>
                <span className="flex items-center gap-1 font-semibold tabular">
                  <Clock className="h-3.5 w-3.5 text-oro" />
                  {eta} min
                </span>
              </div>
            </div>

            <Button
              onClick={() => {
                setStep("cart");
                close();
              }}
              className="mt-8 rounded-full bg-sangre text-amate shadow-blood hover:bg-sangre-deep"
            >
              Seguir explorando
            </Button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
