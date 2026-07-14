"use client";

import * as React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Sticker } from "./primitives";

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
      className="relative min-h-[100svh] w-full overflow-hidden bg-cream pt-20"
      aria-label="Carne Viva — hamburguesería de autor en CDMX"
    >
      <div className="relative mx-auto flex min-h-[calc(100svh-5rem)] max-w-7xl flex-col items-center justify-between px-4 pb-8 pt-6 sm:px-6 lg:px-10">
        {/* Top: headline + stickers */}
        <div className="relative mt-4 flex w-full flex-col items-center">
          {/* Sticker top-left */}
          <motion.div
            initial={{ opacity: 0, scale: 0, rotate: -30 }}
            animate={{ opacity: 1, scale: 1, rotate: 15 }}
            transition={{ duration: 0.7, delay: 0.8, type: "spring" }}
            className="absolute left-2 top-0 z-30 sm:left-8 lg:left-16"
          >
            <Sticker rotate={15} variant="mustard-dark" className="text-2xl sm:text-3xl">
              CARNE<br />ANGUS
            </Sticker>
          </motion.div>

          {/* Sticker top-right */}
          <motion.div
            initial={{ opacity: 0, scale: 0, rotate: 30 }}
            animate={{ opacity: 1, scale: 1, rotate: -15 }}
            transition={{ duration: 0.7, delay: 0.95, type: "spring" }}
            className="absolute right-2 top-4 z-30 sm:right-8 lg:right-16"
          >
            <Sticker rotate={-15} variant="red" className="text-2xl sm:text-3xl">
              FUEGO<br />A LEÑA
            </Sticker>
          </motion.div>

          {/* Headline "LA BURGER" — top, fully visible */}
          <h1 className="relative z-10 mt-4 text-center font-display text-blood stroke-white-lg h-hero">
            <span className="pop-in inline-block" style={{ animationDelay: "0.1s" }}>LA</span>{" "}
            <span className="pop-in inline-block" style={{ animationDelay: "0.25s" }}>BURGER</span>
          </h1>

          {/* Burger cutout — centered between the two headlines */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none relative z-20 -my-[4vw] w-[50vw] max-w-xs sm:w-[35vw] sm:max-w-sm lg:w-[24vw] lg:max-w-md"
          >
            <div className="float-slow">
              <Image
                src="/images/hero-burger.png"
                alt="Hamburguesa de autor Carne Viva con queso Oaxaca derretido"
                width={600}
                height={600}
                className="cutout-strong h-auto w-full"
                priority
                sizes="(max-width: 768px) 50vw, 24vw"
              />
            </div>
          </motion.div>

          {/* "CARNE VIVA" wordmark — bottom, fully visible */}
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="relative z-10 text-center font-display text-mustard-dark stroke-white-lg h-section"
          >
            <span className="pop-in inline-block" style={{ animationDelay: "0.7s" }}>CARNE</span>{" "}
            <span className="pop-in inline-block" style={{ animationDelay: "0.85s" }}>VIVA</span>
          </motion.h2>
        </div>

        {/* Bottom row: body text left + right */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.1 }}
          className="grid w-full grid-cols-1 gap-4 border-t-2 border-ink/10 pt-6 sm:grid-cols-2 lg:gap-12"
        >
          <p className="text-body-lg max-w-xs text-ink sm:max-w-sm">
            Smashed al fuego, nuestras hamburguesas de res Angus sellan la jugosidad bajo una costra
            caramelizada.
          </p>
          <p className="text-body-lg max-w-xs text-right text-ink sm:ml-auto sm:max-w-sm">
            Coronadas con queso Oaxaca derretido y nuestro glaseado de chile ancho. Hechas en CDMX
            desde 2019.
          </p>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="pointer-events-none absolute bottom-20 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-ink/40">Scroll</span>
        <div className="relative h-12 w-6 rounded-full border-2 border-ink/30">
          <motion.div
            animate={{ y: [4, 16, 4] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-1/2 top-1 h-2 w-1 -translate-x-1/2 rounded-full bg-blood"
          />
        </div>
      </motion.div>

      {/* Bottom marquee */}
      <div className="relative border-y-2 border-ink/10 bg-cream py-3 overflow-hidden">
        <div className="flex w-max animate-marquee-x">
          {[...INGREDIENTS, ...INGREDIENTS].map((ing, i) => (
            <span key={i} className="mx-6 inline-flex items-center gap-6 text-lg uppercase text-ink">
              {ing}
              <span className="text-blood">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
