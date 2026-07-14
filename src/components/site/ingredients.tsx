"use client";

import * as React from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const INGREDIENTS = [
  {
    name: "Chile ancho",
    origin: "Puebla",
    note: "Secado al sol, glaseado en miel de agave",
    image: "/images/ing-chile-ancho.png",
    color: "text-lava",
    tilt: "sticker-tilt-1",
  },
  {
    name: "Aguacate hass",
    origin: "Michoacán",
    note: "Cosechado en punto, nunca congelado",
    image: "/images/ing-aguacate.png",
    color: "text-cilantro",
    tilt: "sticker-tilt-2",
  },
  {
    name: "Queso Oaxaca",
    origin: "Oaxaca",
    note: "Deshilachado a mano, fundido al momento",
    image: "/images/ing-queso-oaxaca.png",
    color: "text-oro",
    tilt: "sticker-tilt-3",
  },
  {
    name: "Cilantro fresco",
    origin: "CDMX",
    note: "Hidropónico, cosecha del día",
    image: "/images/ing-cilantro.png",
    color: "text-cilantro",
    tilt: "sticker-tilt-4",
  },
  {
    name: "Tomate riñón",
    origin: "Puebla",
    note: "Asado a la llama, salsa cruda",
    image: "/images/ing-tomate.png",
    color: "text-sangre",
    tilt: "sticker-tilt-2",
  },
];

export function Ingredients() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y1 = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const y2 = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const y3 = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <section
      id="ingredientes"
      ref={ref}
      className="relative overflow-hidden bg-carbon py-24 text-amate sm:py-32"
      aria-label="Ingredientes mexicanos"
    >
      {/* Ambient glow */}
      <div className="pointer-events-none absolute inset-0 bg-radial-blood opacity-40" aria-hidden />
      <div className="pointer-events-none absolute inset-0 bg-radial-gold opacity-20" aria-hidden />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="flex items-center justify-center gap-3 text-xs font-medium uppercase tracking-[0.25em] text-oro">
            <span className="inline-flex h-px w-10 bg-oro" />
            <span className="font-mono tabular">03</span>
            <span>Ingredientes</span>
            <span className="inline-flex h-px w-10 bg-oro" />
          </div>
          <h2 className="mt-6 font-display text-4xl font-light leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            Cada capa tiene
            <br />
            <span className="italic text-oro">nombre y origen.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-amate/70">
            No usamos conservadores, ni saborizantes, ni atajos. Si un ingrediente no proviene de
            un productor con nombre, no entra a nuestra cocina.
          </p>
        </div>

        {/* Cutouts */}
        <div className="relative mt-20 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
          {INGREDIENTS.map((ing, i) => (
            <motion.div
              key={ing.name}
              style={{ y: i % 3 === 0 ? y1 : i % 3 === 1 ? y2 : y3 }}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`group relative ${ing.tilt}`}
            >
              <div className="relative aspect-square overflow-hidden rounded-3xl blob-mask-1 cutout-shadow transition-transform duration-500 hover:scale-105">
                <Image
                  src={ing.image}
                  alt={`${ing.name} — ${ing.note}`}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 640px) 45vw, 20vw"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-carbon-deep/85 via-carbon-deep/20 to-transparent" />
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-4">
                <div className={`text-[10px] font-bold uppercase tracking-wider ${ing.color}`}>
                  {ing.origin}
                </div>
                <h3 className="mt-0.5 font-serif text-lg font-semibold leading-tight text-amate">
                  {ing.name}
                </h3>
                <p className="mt-1 text-[11px] leading-snug text-amate/60">{ing.note}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Producer quote */}
        <motion.blockquote
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="mx-auto mt-24 max-w-3xl text-center"
        >
          <p className="font-display text-2xl font-light italic leading-relaxed text-amate/90 sm:text-3xl">
            &ldquo;Conocemos a cada productor por su nombre. La cadena más corta entre el campo
            y tu mesa es la única que merece la pena.&rdquo;
          </p>
          <footer className="mt-4 text-xs uppercase tracking-[0.2em] text-oro">
            — Equipo Carne Viva
          </footer>
        </motion.blockquote>
      </div>
    </section>
  );
}
