"use client";

import * as React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, Star, MapPin } from "lucide-react";
import { Marquee } from "./marquee";

const INGREDIENTS = [
  "Carne Angus",
  "Chile ancho",
  "Queso Oaxaca",
  "Cochinita pibil",
  "Huitlacoche",
  "Mole negro",
  "Aguacate hass",
  "Chapulines",
  "Ajo negro",
  "Cilantro",
  "Jalapeño tatemado",
  "Epazote",
];

export function Hero() {
  return (
    <section
      className="relative min-h-[100svh] w-full overflow-hidden bg-background pt-16 grain"
      aria-label="Carne Viva — hamburguesería de autor en CDMX"
    >
      {/* Atmosphere */}
      <div className="pointer-events-none absolute inset-0 bg-radial-blood" aria-hidden />
      <div className="pointer-events-none absolute inset-0 bg-vignette" aria-hidden />

      {/* Floating grain texture */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.04] mix-blend-overlay">
        <Image
          src="/images/texture-grain.png"
          alt=""
          fill
          className="object-cover"
          priority
        />
      </div>

      <div className="relative mx-auto grid min-h-[calc(100svh-4rem)] max-w-7xl grid-cols-1 items-center gap-8 px-4 pb-16 pt-8 sm:px-6 lg:grid-cols-12 lg:gap-6 lg:px-8 lg:pb-24 lg:pt-16">
        {/* Left: typography */}
        <div className="lg:col-span-7 order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.25em] text-foreground/70"
          >
            <span className="inline-flex h-px w-10 bg-oro" />
            <MapPin className="h-3 w-3 text-oro" />
            <span>Ciudad de México · Est. MMXIX</span>
          </motion.div>

          <h1 className="mt-6 font-display font-light leading-[0.82] tracking-tight">
            <motion.span
              initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0)" }}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="block text-[clamp(3.5rem,11vw,9rem)]"
            >
              Carne
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0)" }}
              transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="block text-[clamp(3.5rem,11vw,9rem)] italic text-oro"
              style={{ fontVariationSettings: '"opsz" 144, "SOFT" 50' }}
            >
              Viva
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-8 max-w-md text-base leading-relaxed text-foreground/75 sm:text-lg"
          >
            Hamburguesas de autor hechas con fuego a leña, carne Angus y los ingredientes más
            mexicanos. Del campo al sartén, sin atajos.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.65 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#menu"
              className="group inline-flex h-12 items-center gap-3 rounded-full bg-sangre px-7 text-sm font-semibold uppercase tracking-wider text-amate shadow-blood transition-all hover:bg-sangre-deep hover:shadow-lg active:scale-95"
            >
              Ver el menú
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </a>
            <a
              href="#reservar"
              className="inline-flex h-12 items-center rounded-full border border-border bg-background/40 px-7 text-sm font-semibold uppercase tracking-wider text-foreground backdrop-blur transition-all hover:border-oro hover:text-oro"
            >
              Reservar mesa
            </a>
          </motion.div>

          {/* Mini stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.85 }}
            className="mt-12 flex flex-wrap items-center gap-6 border-t border-border/40 pt-6 text-sm"
          >
            <div className="flex items-center gap-2">
              <div className="flex">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="h-4 w-4 fill-oro text-oro" />
                ))}
              </div>
              <span className="text-foreground/70">4.9 · 1,240+ reseñas</span>
            </div>
            <div className="hidden h-4 w-px bg-border sm:block" />
            <div className="text-foreground/70">
              <span className="font-semibold text-foreground">5</span> sucursales en CDMX
            </div>
            <div className="hidden h-4 w-px bg-border sm:block" />
            <div className="text-foreground/70">
              <span className="font-semibold text-foreground">25–40 min</span> entrega
            </div>
          </motion.div>
        </div>

        {/* Right: hero image with organic mask */}
        <div className="lg:col-span-5 order-1 lg:order-2 relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto aspect-square w-full max-w-md lg:max-w-none"
          >
            {/* Glow */}
            <div className="absolute inset-6 rounded-full bg-sangre/30 blur-3xl animate-ember" aria-hidden />

            {/* Blob image */}
            <div className="relative h-full w-full blob-mask-1 overflow-hidden cutout-shadow">
              <Image
                src="/images/hero-burger.png"
                alt="Hamburguesa de autor Carne Viva con queso Oaxaca derretido y chile ancho"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 90vw, 40vw"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-carbon-deep/40 via-transparent to-transparent" />
            </div>

            {/* Floating sticker badges */}
            <motion.div
              initial={{ opacity: 0, scale: 0, rotate: -30 }}
              animate={{ opacity: 1, scale: 1, rotate: -8 }}
              transition={{ duration: 0.6, delay: 1, type: "spring" }}
              className="absolute -left-3 top-8 z-20 sticker-tilt-1 sm:-left-6"
            >
              <div className="flex flex-col items-center justify-center rounded-full bg-oro px-4 py-3 text-center shadow-warm-lg">
                <span className="font-serif text-2xl font-bold leading-none text-carbon tabular">100%</span>
                <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-carbon/70">
                  Carne Angus
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0, rotate: 30 }}
              animate={{ opacity: 1, scale: 1, rotate: 6 }}
              transition={{ duration: 0.6, delay: 1.15, type: "spring" }}
              className="absolute -right-2 top-1/3 z-20 sticker-tilt-2 sm:-right-4"
            >
              <div className="rounded-full bg-sangre px-4 py-2 text-center shadow-blood">
                <span className="text-[10px] font-bold uppercase tracking-wider text-amate">
                  Fuego a leña
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 1.3, type: "spring" }}
              className="absolute bottom-6 left-1/2 z-20 -translate-x-1/2"
            >
              <div className="flex items-center gap-2 rounded-full bg-background/90 px-4 py-2 shadow-warm-lg backdrop-blur border border-oro/30">
                <span className="h-2 w-2 rounded-full bg-cilantro animate-pulse" />
                <span className="text-[11px] font-semibold uppercase tracking-wider text-foreground">
                  Sucursales abiertas ahora
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom marquee */}
      <div className="relative border-y border-border/40 bg-carbon/60 py-4 text-amate backdrop-blur">
        <Marquee items={INGREDIENTS} />
      </div>
    </section>
  );
}
