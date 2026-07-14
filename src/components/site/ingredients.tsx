"use client";

import * as React from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { JellyWave, Sticker } from "./primitives";
import { Reveal } from "./reveal";

const INGREDIENTS = [
  {
    name: "Chile ancho",
    origin: "Puebla",
    note: "Secado al sol, glaseado en miel de agave",
    image: "/images/ing-chile-ancho.png",
    tilt: -8,
    pos: { top: "8%", right: "8%", width: "26vw", maxWidth: "320px" },
  },
  {
    name: "Aguacate hass",
    origin: "Michoacán",
    note: "Cosechado en punto, nunca congelado",
    image: "/images/ing-aguacate.png",
    tilt: 6,
    pos: { top: "40%", left: "6%", width: "28vw", maxWidth: "340px" },
  },
  {
    name: "Queso Oaxaca",
    origin: "Oaxaca",
    note: "Deshilachado a mano, fundido al momento",
    image: "/images/ing-queso-oaxaca.png",
    tilt: -5,
    pos: { bottom: "10%", right: "10%", width: "30vw", maxWidth: "360px" },
  },
  {
    name: "Cilantro fresco",
    origin: "CDMX",
    note: "Hidropónico, cosecha del día",
    image: "/images/ing-cilantro.png",
    tilt: 10,
    pos: { top: "55%", right: "20%", width: "24vw", maxWidth: "290px" },
  },
  {
    name: "Tomate riñón",
    origin: "Puebla",
    note: "Asado a la llama, salsa cruda",
    image: "/images/ing-tomate.png",
    tilt: -12,
    pos: { top: "20%", left: "18%", width: "22vw", maxWidth: "270px" },
  },
];

export function Ingredients() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y1 = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const y2 = useTransform(scrollYProgress, [0, 1], [70, -70]);
  const y3 = useTransform(scrollYProgress, [0, 1], [30, -30]);

  return (
    <section
      id="ingredientes"
      ref={ref}
      className="relative scroll-mt-20 overflow-hidden bg-cream py-28 sm:py-36"
      aria-label="Ingredientes mexicanos"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Center text */}
        <div className="relative mx-auto max-w-4xl text-center">
          <div className="mb-6 flex justify-center">
            <Sticker rotate={-7} variant="red" className="text-2xl sm:text-3xl">
              PURE QUALITY
            </Sticker>
          </div>
          <h2 className="font-display text-blood stroke-white-md h-section">
            <Reveal delay={0.1}><span className="block">CADA CAPA</span></Reveal>
            <Reveal delay={0.2}><span className="block">TIENE NOMBRE</span></Reveal>
            <Reveal delay={0.3}><span className="block text-mustard-dark">Y ORIGEN.</span></Reveal>
          </h2>
          <p className="mx-auto mt-8 max-w-xl text-body text-ink/75">
            No usamos conservadores, ni saborizantes, ni atajos. Si un ingrediente no proviene de un
            productor con nombre, no entra a nuestra cocina.
          </p>
        </div>

        {/* Floating cutouts */}
        <div className="pointer-events-none absolute inset-0 hidden lg:block">
          {INGREDIENTS.map((ing, i) => (
            <motion.div
              key={ing.name}
              style={{
                ...(i % 3 === 0 ? { y: y1 } : i % 3 === 1 ? { y: y2 } : { y: y3 }),
                position: "absolute",
                ...ing.pos,
              }}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="float-idle"
            >
              <div style={{ transform: `rotate(${ing.tilt}deg)` }} className="relative">
                <Image
                  src={ing.image}
                  alt={`${ing.name} — ${ing.note}`}
                  width={300}
                  height={300}
                  className="cutout h-auto w-full"
                  sizes="30vw"
                />
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap">
                  <Sticker rotate={ing.tilt / 2} variant="mustard-dark" className="text-base">
                    {ing.name.toUpperCase()}
                  </Sticker>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile grid */}
        <div className="mt-16 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:hidden">
          {INGREDIENTS.map((ing, i) => (
            <motion.div
              key={ing.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center"
            >
              <div style={{ transform: `rotate(${ing.tilt}deg)` }} className="mx-auto w-full max-w-[180px]">
                <Image
                  src={ing.image}
                  alt={ing.name}
                  width={200}
                  height={200}
                  className="cutout h-auto w-full"
                  sizes="45vw"
                />
              </div>
              <h3 className="mt-3 font-display text-xl text-blood">{ing.name}</h3>
              <p className="text-xs text-ink/60">{ing.origin}</p>
            </motion.div>
          ))}
        </div>

        {/* Quote */}
        <motion.blockquote
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto mt-20 max-w-3xl text-center lg:mt-32"
        >
          <p className="font-display text-3xl text-blood stroke-white-sm leading-tight sm:text-4xl">
            &ldquo;Conocemos a cada productor por su nombre.&rdquo;
          </p>
          <footer className="mt-4 text-sm uppercase tracking-wide text-mustard-dark">
            — Equipo Carne Viva
          </footer>
        </motion.blockquote>
      </div>

      <JellyWave position="bottom" fill="#FFD750" />
    </section>
  );
}
