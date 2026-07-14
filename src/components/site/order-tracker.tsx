"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Loader2, Package, Flame, CheckCircle2, Bike, Clock, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { Sticker, JellyWave } from "./primitives";
import { cn } from "@/lib/utils";
import { formatCurrency } from "@/lib/format";

interface TrackedOrder {
  id: string;
  code: string;
  customerName: string;
  customerPhone: string;
  type: string;
  status: string;
  total: number;
  eta: number;
  notes: string | null;
  createdAt: string;
  location: { name: string; area: string; address: string };
  items: {
    id: string;
    quantity: number;
    unitPrice: number;
    extras: string[];
    burger: { name: string; image: string };
  }[];
}

const STATUS_STEPS = [
  { id: "received", label: "Recibido", icon: Package, desc: "Tu pedido entró al sistema" },
  { id: "preparing", label: "Preparando", icon: Flame, desc: "En la parrilla a leña" },
  { id: "ready", label: "Listo", icon: CheckCircle2, desc: "Listo para recoger/salir" },
  { id: "completed", label: "Entregado", icon: Bike, desc: "¡Disfruta tu burger!" },
];

export function OrderTracker() {
  const [code, setCode] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [order, setOrder] = React.useState<TrackedOrder | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;
    setLoading(true);
    setError(null);
    setOrder(null);

    try {
      const res = await fetch(`/api/orders/track?code=${encodeURIComponent(code.toUpperCase())}`, {
        cache: "no-store",
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "No encontramos tu orden");
        toast.error(data.error || "Orden no encontrada");
        return;
      }
      setOrder(data.order);
      toast.success(`Orden ${data.order.code} encontrada`);
    } catch {
      setError("Error de red");
      toast.error("Error de red");
    } finally {
      setLoading(false);
    }
  };

  const currentStepIndex = order
    ? STATUS_STEPS.findIndex((s) => s.id === order.status)
    : -1;

  return (
    <section
      id="rastreador"
      className="relative scroll-mt-20 overflow-hidden bg-cream py-20 sm:py-24"
      aria-label="Rastreador de pedido"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="mb-4 flex justify-center">
            <Sticker rotate={-7} variant="mustard-dark" className="text-2xl sm:text-3xl">
              ¿DÓNDE ESTÁ MI PEDIDO?
            </Sticker>
          </div>
          <h2 className="font-display text-blood stroke-white-md h-section">
            <span className="block">RASTREA TU</span>
            <span className="block text-mustard-dark">ORDEN.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-body-lg text-ink/70">
            Ingresa tu código de pedido (ej. CV-2026-12345) y mira su estado en tiempo real.
          </p>
        </div>

        {/* Search form */}
        <form onSubmit={handleTrack} className="mx-auto flex max-w-md gap-2">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink/40" />
            <Input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="CV-2026-XXXXX"
              className="h-12 rounded-full border-2 border-ink/20 bg-cream pl-12 pr-4 text-lg font-mono uppercase tracking-wider"
            />
          </div>
          <Button
            type="submit"
            disabled={loading || !code.trim()}
            className="h-12 rounded-full bg-blood px-6 text-cream hover:bg-ink"
          >
            {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : "Rastrear"}
          </Button>
        </form>

        {/* Error */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mx-auto mt-6 max-w-md rounded-2xl border-2 border-blood/30 bg-blood/10 p-4 text-center"
            >
              <p className="font-bold text-blood">{error}</p>
              <p className="mt-1 text-sm text-ink/60">
                Verifica el código o revisa tu correo de confirmación.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Order result */}
        <AnimatePresence mode="wait">
          {order && (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.5 }}
              className="mt-8 overflow-hidden rounded-3xl border-2 border-ink/15 bg-cream"
            >
              {/* Order header */}
              <div className="flex items-center justify-between border-b-2 border-ink/10 bg-blood/5 p-5">
                <div>
                  <div className="text-xs uppercase tracking-wide text-ink/60">Código</div>
                  <div className="font-mono text-2xl font-bold text-blood">{order.code}</div>
                </div>
                <div className="text-right">
                  <div className="text-xs uppercase tracking-wide text-ink/60">Total</div>
                  <div className="font-mono text-2xl font-bold text-blood">
                    {formatCurrency(order.total)}
                  </div>
                </div>
              </div>

              {/* Status timeline */}
              <div className="p-5">
                <h3 className="mb-4 text-xs font-bold uppercase tracking-wide text-ink/60">
                  Estado del pedido
                </h3>
                <div className="relative">
                  {/* Progress line */}
                  <div className="absolute left-6 top-6 h-[calc(100%-3rem)] w-0.5 bg-ink/10" />
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${(currentStepIndex / (STATUS_STEPS.length - 1)) * 100}%` }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="absolute left-6 top-6 w-0.5 bg-blood"
                    style={{ maxHeight: "calc(100% - 3rem)" }}
                  />

                  <ul className="space-y-6">
                    {STATUS_STEPS.map((step, i) => {
                      const isDone = i <= currentStepIndex;
                      const isCurrent = i === currentStepIndex;
                      const Icon = step.icon;

                      return (
                        <motion.li
                          key={step.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.1 }}
                          className="relative flex items-start gap-4"
                        >
                          <div
                            className={cn(
                              "relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 transition-all",
                              isDone
                                ? "border-blood bg-blood text-cream"
                                : "border-ink/20 bg-cream text-ink/40",
                              isCurrent && "ring-4 ring-blood/20 animate-pulse"
                            )}
                          >
                            <Icon className="h-5 w-5" />
                          </div>
                          <div className="pt-1">
                            <div
                              className={cn(
                                "font-bold uppercase tracking-wide",
                                isDone ? "text-blood" : "text-ink/40"
                              )}
                            >
                              {step.label}
                            </div>
                            <div className="text-sm text-ink/60">{step.desc}</div>
                            {isCurrent && (
                              <div className="mt-1 flex items-center gap-1 text-xs font-bold text-mustard-dark">
                                <Clock className="h-3 w-3" />
                                ETA ~{order.eta} min
                              </div>
                            )}
                          </div>
                        </motion.li>
                      );
                    })}
                  </ul>
                </div>
              </div>

              {/* Items */}
              <div className="border-t-2 border-ink/10 p-5">
                <h3 className="mb-3 text-xs font-bold uppercase tracking-wide text-ink/60">
                  Artículos ({order.items.length})
                </h3>
                <ul className="space-y-2">
                  {order.items.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center justify-between rounded-xl bg-cream/60 p-3"
                    >
                      <div>
                        <div className="font-bold">
                          {item.quantity}× {item.burger.name}
                        </div>
                        {item.extras.length > 0 && (
                          <div className="text-xs text-ink/60">
                            Extras: {item.extras.join(", ")}
                          </div>
                        )}
                      </div>
                      <span className="font-mono font-bold text-blood">
                        {formatCurrency(item.unitPrice * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Location */}
              <div className="border-t-2 border-ink/10 p-5">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-blood" />
                  <div>
                    <div className="font-bold uppercase tracking-wide text-blood">
                      {order.type === "delivery" ? "Entrega a domicilio" : "Recoger en sucursal"}
                    </div>
                    <div className="text-sm text-ink/80">
                      {order.location.name} — {order.location.area}
                    </div>
                    <div className="text-xs text-ink/60">{order.location.address}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
