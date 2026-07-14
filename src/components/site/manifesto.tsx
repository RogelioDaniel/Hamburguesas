"use client";

import * as React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export function Manifesto() {
  return (
    <section
      id="filosofia"
      className="relative overflow-hidden bg-background py-20 sm:py-28 lg:py-32"
      aria-label="Filosofía Carne Viva"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: eyebrow + image */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className="sticky top-24"
            >
              <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.25em] text-oro">
                <span className="font-mono tabular">01</span>
                <span className="inline-flex h-px w-10 bg-oro" />
                <span>Filosofía</span>
              </div>

              <div className="relative mt-8 aspect-[4/5] overflow-hidden rounded-lg blob-mask-2 cutout-shadow">
                <Image
                  src="/images/chef-portrait.png"
                  alt="Chef de Carne Viva junto a la parrilla de leña"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 90vw, 40vw"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-carbon-deep/70 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5">
                  <p className="font-serif text-lg italic text-amate">
                    &ldquo;La carne no se cocina. Se respeta.&rdquo;
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-wider text-oro">
                    — Chef Mateo Olvera
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right: manifesto text */}
          <div className="lg:col-span-7">
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className="font-display text-4xl font-light leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl"
            >
              Del campo al sartén.
              <br />
              <span className="italic text-oro">Sin atajos, sin pretextos.</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="mt-8 space-y-6 text-base leading-relaxed text-foreground/75 sm:text-lg"
            >
              <p>
                Nacimos en 2019 en un local de la Roma Norte con una obsesión: hacer la mejor
                hamburguesa de México. No la más grande, no la más cara. La más{" "}
                <span className="font-semibold text-foreground">honesta</span>.
              </p>
              <p>
                Trabajar con productores de Puebla, Oaxaca, Yucatán y Michoacán no es marketing.
                Es la única forma de conseguir el chile ancho que merece tu burger, el quesillo que
                se deshilacha con el calor y el aguacate que sabe a aguacate.
              </p>
              <p>
                Cada pieza se cocina a leña de encino, en parrilla abierta. El sartén lleva el
                ritmo del fuego, no del reloj. Por eso tarda 9 minutos en llegar a tu mesa. Y por
                eso vale la pena esperarlo.
              </p>
            </motion.div>

            {/* Stat grid */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-4"
            >
              {[
                { n: "100%", l: "Carne Angus" },
                { n: "9 min", l: "Tiempo de fuego" },
                { n: "32", l: "Productores locales" },
                { n: "MMXIX", l: "Año de fundación" },
              ].map((s) => (
                <div key={s.l} className="bg-background p-5">
                  <div className="font-serif text-3xl font-light text-oro tabular">{s.n}</div>
                  <div className="mt-1 text-[11px] font-medium uppercase tracking-wider text-foreground/60">
                    {s.l}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
