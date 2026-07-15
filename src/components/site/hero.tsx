"use client";

import * as React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChefHat, Flame } from "lucide-react";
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
            className="hero-burger-stage relative z-20 -my-[4vw] w-[50vw] max-w-xs sm:w-[35vw] sm:max-w-sm lg:w-[24vw] lg:max-w-md"
          >
            <div className="relative transition-transform duration-300 ease-out hover:-translate-y-2 hover:-rotate-1">
              <span className="hero-steam hero-steam-1" aria-hidden="true" />
              <span className="hero-steam hero-steam-2" aria-hidden="true" />
              <span className="hero-steam hero-steam-3" aria-hidden="true" />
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

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1 }}
            className="relative z-30 mt-5 flex flex-wrap items-center justify-center gap-3"
          >
            <a className="sauce-cta" href="#menu">
              <Flame className="h-5 w-5" aria-hidden="true" />
              Ver el menú
            </a>
            <a className="sauce-cta" data-sauce="mustard" href="#combo-builder">
              <ChefHat className="h-5 w-5" aria-hidden="true" />
              Arma tu burger
            </a>
          </motion.div>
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

      {/* Ingredient rail — explorable, not an endless decorative marquee. */}
      <div className="ingredient-rail relative overflow-x-auto border-y-2 border-ink/10 bg-cream py-3" aria-label="Ingredientes de la casa">
        <div className="mx-auto flex w-max min-w-full justify-center px-4">
          {INGREDIENTS.map((ing) => (
            <span key={ing} className="mx-5 inline-flex items-center gap-5 whitespace-nowrap text-lg uppercase text-ink">
              {ing}
              <span className="h-2 w-2 rounded-full bg-blood" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
