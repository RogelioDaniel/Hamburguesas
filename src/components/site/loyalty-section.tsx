"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Crown, Star, Gift, TrendingUp, Check } from "lucide-react";
import { Sticker, JellyWave } from "./primitives";
import { cn } from "@/lib/utils";

interface Tier {
  name: string;
  icon: typeof Crown;
  color: string;
  bg: string;
  points: string;
  perks: string[];
  featured?: boolean;
}

const TIERS: Tier[] = [
  {
    name: "Fuego",
    icon: Star,
    color: "text-blood",
    bg: "bg-cream",
    points: "0 - 499 pts",
    perks: [
      "Acceso a promos exclusivas",
      "Cumpleaños sorpresa",
      "Newsletter premium",
    ],
  },
  {
    name: "Brasa",
    icon: TrendingUp,
    color: "text-mustard-dark",
    bg: "bg-mustard",
    points: "500 - 1,999 pts",
    perks: [
      "Todo lo de Fuego",
      "10% off en cada compra",
      "Burger de regalo al mes",
      "Acceso anticipado a lanzamientos",
    ],
    featured: true,
  },
  {
    name: "Llama",
    icon: Crown,
    color: "text-cream",
    bg: "bg-ink",
    points: "2,000+ pts",
    perks: [
      "Todo lo de Brasa",
      "15% off + envío gratis",
      "Cena de maridaje trimestral",
      "Mesa reservada prioritaria",
      "Invitado a eventos privados",
    ],
  },
];

export function LoyaltySection() {
  return (
    <section
      id="lealtad"
      className="relative scroll-mt-20 overflow-hidden bg-cream py-20 sm:py-24"
      aria-label="Programa de lealtad"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="mb-12 text-center">
          <div className="mb-4 flex justify-center">
            <Sticker rotate={-7} variant="red" className="text-2xl sm:text-3xl">
              CLUB CARNE VIVA
            </Sticker>
          </div>
          <h2 className="font-display text-blood stroke-white-md h-section">
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="block"
            >
              COME, GANA,
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="block text-mustard-dark"
            >
              REPITE.
            </motion.span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-body-lg text-ink/75">
            Cada compra suma puntos. Sube de nivel, desbloquea recompensas. La lealtad tiene su
            premio cuando el fuego no se apaga.
          </p>
        </div>

        {/* Tiers grid */}
        <div className="mobile-card-rail grid grid-cols-1 gap-6 md:grid-cols-3">
          {TIERS.map((tier, i) => {
            const Icon = tier.icon;
            return (
              <motion.div
                key={tier.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                whileHover={{ scale: 1.03, rotate: i === 1 ? 0 : i === 0 ? -2 : 2 }}
                className={cn(
                  "relative overflow-hidden rounded-3xl border-2 p-6 sm:p-8",
                  tier.featured
                    ? "border-blood bg-mustard shadow-[0_12px_40px_rgba(249,24,20,0.2)] md:-mt-4 md:mb-4"
                    : tier.bg === "bg-ink"
                    ? "border-cream/20 bg-ink text-cream"
                    : "border-ink/15 bg-white/50"
                )}
                style={{ transform: `rotate(${i === 0 ? -1 : i === 2 ? 1 : 0}deg)` }}
              >
                {tier.featured && (
                  <div className="absolute -right-8 top-4 rotate-45 bg-blood px-10 py-1 text-xs font-bold uppercase text-cream">
                    Popular
                  </div>
                )}

                {/* Icon */}
                <div
                  className={cn(
                    "mb-4 flex h-14 w-14 items-center justify-center rounded-full",
                    tier.featured ? "bg-blood" : tier.bg === "bg-ink" ? "bg-mustard" : "bg-blood/10"
                  )}
                >
                  <Icon
                    className={cn(
                      "h-7 w-7",
                      tier.featured ? "text-cream" : tier.bg === "bg-ink" ? "text-ink" : "text-blood"
                    )}
                  />
                </div>

                {/* Name */}
                <h3
                  className={cn(
                    "font-display text-4xl stroke-white-sm leading-none",
                    tier.color
                  )}
                >
                  {tier.name}
                </h3>
                <p
                  className={cn(
                    "mt-2 text-sm font-bold uppercase tracking-wide",
                    tier.bg === "bg-ink" ? "text-mustard" : tier.featured ? "text-ink/70" : "text-ink/60"
                  )}
                >
                  {tier.points}
                </p>

                {/* Perks */}
                <ul className="mt-6 space-y-3">
                  {tier.perks.map((perk) => (
                    <li key={perk} className="flex items-start gap-2">
                      <Check
                        className={cn(
                          "mt-0.5 h-4 w-4 shrink-0",
                          tier.featured ? "text-blood" : tier.bg === "bg-ink" ? "text-mustard" : "text-blood"
                        )}
                        strokeWidth={3}
                      />
                      <span
                        className={cn(
                          "text-sm",
                          tier.bg === "bg-ink" ? "text-cream/85" : tier.featured ? "text-ink/85" : "text-ink/75"
                        )}
                      >
                        {perk}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <button
                  className={cn(
                    "mt-8 w-full rounded-full py-3 font-bold uppercase text-sm transition-all",
                    tier.featured
                      ? "bg-blood text-cream hover:bg-ink"
                      : tier.bg === "bg-ink"
                      ? "bg-mustard text-ink hover:bg-cream"
                      : "border-2 border-blood text-blood hover:bg-blood hover:text-cream"
                  )}
                >
                  Unirme
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* How it works */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 rounded-2xl border-2 border-ink/15 bg-white/50 p-6 sm:p-8"
        >
          <h3 className="mb-6 text-center font-display text-2xl text-blood">
            ¿Cómo funciona?
          </h3>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {[
              { n: "01", t: "Regístrate", d: "Crea tu cuenta gratis en menos de 1 minuto" },
              { n: "02", t: "Compra", d: "Cada $1 = 1 punto. Acumula en cada pedido" },
              { n: "03", t: "Sube de nivel", d: "Desbloquea recompensas automáticamente" },
            ].map((step) => (
              <div key={step.n} className="text-center">
                <div className="font-display text-5xl text-mustard-dark stroke-white-sm">
                  {step.n}
                </div>
                <div className="mt-2 font-bold uppercase text-blood">{step.t}</div>
                <p className="mt-1 text-sm text-ink/70">{step.d}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
