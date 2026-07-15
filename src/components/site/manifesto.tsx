"use client";

import * as React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { JellyWave, Sticker, useReveal } from "./primitives";
import { Reveal } from "./reveal";

function SkilletCartoon() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.svg
      viewBox="0 0 240 180"
      className="manifesto-skillet"
      initial={{ opacity: 0, x: 35, rotate: 12 }}
      whileInView={{ opacity: 1, x: 0, rotate: -5 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.65, type: "spring", stiffness: 180, damping: 14 }}
      aria-hidden="true"
    >
      <motion.g
        initial={false}
        whileInView={reduceMotion ? undefined : {
          x: [0, 0, -3, 8, -5, 0, 0],
          y: [0, 0, 0, -5, 3, 0, 0],
          rotate: [0, 0, -2, 9, -6, 0, 0],
        }}
        viewport={{ amount: 0.35 }}
        transition={{ duration: 3.8, times: [0, 0.4, 0.48, 0.58, 0.68, 0.8, 1], repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "180px 123px" }}
      >
        <path d="M52 104 C52 145 82 162 126 162 C170 162 199 145 199 104Z" fill="#26201d" stroke="#1b1b1b" strokeWidth="9" />
        <path d="M197 111 L231 91" fill="none" stroke="#1b1b1b" strokeWidth="18" strokeLinecap="round" />
        <path d="M62 110 C91 129 163 129 190 110" fill="none" stroke="#f4a804" strokeWidth="8" strokeLinecap="round" />
        <path d="M89 145 Q126 158 163 145" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
      </motion.g>
      <motion.path
        d="M76 78 Q65 58 74 43 M118 58 Q111 38 122 26 M158 72 Q165 53 157 39"
        fill="none"
        stroke="#f91814"
        strokeWidth="5"
        strokeLinecap="round"
        initial={false}
        whileInView={reduceMotion ? undefined : { opacity: [0, 0, 0.8, 0.2, 0, 0], pathLength: [0, 0, 1, 1, 0, 0] }}
        viewport={{ amount: 0.35 }}
        transition={{ duration: 3.8, times: [0, 0.42, 0.54, 0.66, 0.76, 1], repeat: Infinity }}
      />
      <motion.g
        initial={false}
        whileInView={reduceMotion ? undefined : {
          x: [0, 0, -8, 7, -3, 0, 0],
          y: [0, 0, -12, -67, -78, -18, 0],
          rotate: [0, 0, -10, 18, -14, 5, 0],
        }}
        viewport={{ amount: 0.35 }}
        transition={{ duration: 3.8, times: [0, 0.4, 0.48, 0.58, 0.65, 0.79, 0.9], repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "126px 92px" }}
      >
        <circle cx="96" cy="89" r="17" fill="#f91814" stroke="#1b1b1b" strokeWidth="6" />
        <path d="M88 72 L96 61 L104 73" fill="#72aa35" stroke="#1b1b1b" strokeWidth="5" strokeLinejoin="round" />
        <path d="M130 73 L165 87 L135 109 L109 88Z" fill="#ffd750" stroke="#1b1b1b" strokeWidth="6" strokeLinejoin="round" />
      </motion.g>
      <motion.text
        x="126"
        y="18"
        textAnchor="middle"
        className="manifesto-skillet-sfx"
        initial={false}
        whileInView={reduceMotion ? undefined : { opacity: [0, 0, 1, 0, 0], scale: [0.7, 0.7, 1.16, 1.3, 0.7] }}
        viewport={{ amount: 0.35 }}
        transition={{ duration: 3.8, times: [0, 0.48, 0.58, 0.72, 1], repeat: Infinity }}
      >
        ¡FLIP!
      </motion.text>
    </motion.svg>
  );
}

export function Manifesto() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section
      id="filosofia"
      className="relative bg-cream pt-20 pb-32 sm:pt-28"
      aria-label="Filosofía Carne Viva"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div ref={ref} className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: chef image + sticker */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="manifesto-photo-frame relative"
            >
              <div className="relative aspect-[4/5] photo-card">
                <Image
                  src="/images/chef-portrait.png"
                  alt="Chef de Carne Viva junto a la parrilla de leña"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 90vw, 40vw"
                />
              </div>
              {/* Floating sticker */}
              <div className="absolute -right-4 -top-6 z-10 sm:-right-8">
                <Sticker rotate={-7} variant="red" className="text-2xl sm:text-3xl">
                  DESDE<br />MMXIX
                </Sticker>
            </div>
            <span className="manifesto-photo-bubble" aria-hidden="true">¡DE AQUÍ SALE!</span>
          </motion.div>
          </div>

          {/* Right: manifesto */}
          <div className="lg:col-span-7">
            <div className="mb-6 flex items-center gap-3">
              <span className="font-mono text-sm text-mustard-dark">01</span>
              <span className="inline-flex h-px w-12 bg-blood" />
              <span className="text-sm uppercase tracking-wide text-ink/70">Filosofía</span>
            </div>

            <div className="manifesto-title-wrap relative">
              <h2 className="font-display text-blood stroke-white-md h-section">
                <Reveal delay={0.1}><span className="block">DEL CAMPO</span></Reveal>
                <Reveal delay={0.2}><span className="block">AL SARTÉN.</span></Reveal>
                <Reveal delay={0.3}><span className="block text-mustard-dark">SIN ATAJOS.</span></Reveal>
              </h2>
              <SkilletCartoon />
            </div>

            <div className="mt-8 space-y-5 text-body text-ink/85">
              <p className="line-mask is-visible">
                <span>Nacimos en 2019 en un local de la Roma Norte con una obsesión: hacer la mejor hamburguesa de México.</span>
              </p>
              <p className="line-mask is-visible">
                <span>Trabajar con productores de Puebla, Oaxaca, Yucatán y Michoacán no es marketing. Es la única forma de conseguir el chile ancho que merece tu burger.</span>
              </p>
              <p className="line-mask is-visible">
                <span>Cada pieza se cocina a leña de encino, en parrilla abierta. Por eso tarda 9 minutos en llegar a tu mesa. Y por eso vale la pena esperarlo.</span>
              </p>
            </div>

            {/* Stats */}
            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { n: "100%", l: "Carne Angus" },
                { n: "9 min", l: "Tiempo de fuego" },
                { n: "32", l: "Productores" },
                { n: "5", l: "Sucursales" },
              ].map((s, i) => (
                <motion.div
                  key={s.l}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="manifesto-comic-stat p-4"
                  style={{ transform: `rotate(${i % 2 === 0 ? -2 : 2}deg)` }}
                >
                  <div className="font-display text-3xl text-blood">{s.n}</div>
                  <div className="mt-1 text-xs uppercase tracking-wide text-ink/60">{s.l}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Jelly transition to red section */}
      <JellyWave position="bottom" fill="#F91814" />
    </section>
  );
}
