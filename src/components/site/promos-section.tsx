"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Tag, Copy, Check, Sparkles } from "lucide-react";
import { Sticker, JellyWave } from "./primitives";
import { toast } from "sonner";

interface Promo {
  id: string;
  code: string;
  title: string;
  description: string;
  discount: number;
}

export function PromosSection() {
  const [promos, setPromos] = React.useState<Promo[]>([]);
  const [copied, setCopied] = React.useState<string | null>(null);

  React.useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/promo", { cache: "no-store" });
        const data = await res.json();
        if (data.promos) setPromos(data.promos);
      } catch (e) {
        console.error(e);
      }
    })();
  }, []);

  const copyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(code);
      toast.success(`Código ${code} copiado`, {
        description: "Pégalo en el checkout",
      });
      setTimeout(() => setCopied(null), 2000);
    } catch {
      toast.error("No se pudo copiar");
    }
  };

  if (promos.length === 0) return null;

  return (
    <section
      className="relative overflow-hidden bg-ink py-20 text-cream sm:py-24"
      aria-label="Promociones del día"
    >
      {/* Glow accents */}
      <div className="pointer-events-none absolute left-1/4 top-0 h-64 w-64 rounded-full bg-blood/20 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute right-1/4 bottom-0 h-64 w-64 rounded-full bg-mustard/15 blur-3xl" aria-hidden />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-6 pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-4">
              <Sticker rotate={-7} variant="mustard" className="text-2xl sm:text-3xl">
                OFERTAS DEL DÍA
              </Sticker>
            </div>
            <h2 className="font-display text-mustard stroke-white-md h-section">
              <span className="block">PROMOS QUE</span>
              <span className="block text-blood">ARDEN.</span>
            </h2>
          </div>
          <p className="max-w-md text-body-lg text-cream/75">
            Códigos activos para usar en tu próxima orden. Cópialos y úsalos en el checkout.
          </p>
        </div>

        <div className="mobile-card-rail grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {promos.map((p, i) => {
            const tilts = [-2, 1.5, -1];
            return (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative overflow-hidden rounded-2xl border-2 border-cream/20 bg-cream/5 p-6 backdrop-blur transition-all hover:border-mustard hover:bg-cream/10"
                style={{ transform: `rotate(${tilts[i % tilts.length]}deg)` }}
              >
                {/* Discount badge */}
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blood">
                    <span className="font-display text-2xl text-cream">-{p.discount}%</span>
                  </div>
                  <Sparkles className="h-6 w-6 text-mustard opacity-50 transition-opacity group-hover:opacity-100" />
                </div>

                <h3 className="font-display text-2xl text-cream leading-tight">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm text-cream/70">{p.description}</p>

                {/* Code */}
                <button
                  type="button"
                  onClick={() => copyCode(p.code)}
                  className="mt-5 flex w-full items-center justify-between rounded-xl border-2 border-dashed border-mustard/50 bg-mustard/10 px-4 py-3 transition-all hover:border-mustard hover:bg-mustard/20"
                  aria-label={`Copiar código ${p.code}`}
                >
                  <span className="flex items-center gap-2">
                    <Tag className="h-4 w-4 text-mustard" />
                    <span className="font-mono text-lg font-bold tracking-wider text-mustard">
                      {p.code}
                    </span>
                  </span>
                  {copied === p.code ? (
                    <Check className="h-5 w-5 text-mustard" />
                  ) : (
                    <Copy className="h-4 w-4 text-cream/60 transition-colors group-hover:text-mustard" />
                  )}
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>

      <JellyWave position="bottom" fill="#F5E3CD" />
    </section>
  );
}
