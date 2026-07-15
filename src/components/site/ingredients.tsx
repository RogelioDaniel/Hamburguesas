"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { IngredientCharacter, type IngredientCharacterKind } from "./ingredient-character";
import { JellyWave, Sticker } from "./primitives";
import { Reveal } from "./reveal";

const INGREDIENTS: Array<{
  kind: IngredientCharacterKind;
  name: string;
  origin: string;
  note: string;
  className: string;
}> = [
  {
    kind: "chile",
    name: "Chile ancho",
    origin: "Puebla",
    note: "Secado al sol y glaseado con miel de agave.",
    className: "lg:col-span-4",
  },
  {
    kind: "avocado",
    name: "Aguacate hass",
    origin: "Michoacán",
    note: "Cosechado en punto; nunca congelado.",
    className: "lg:col-span-4",
  },
  {
    kind: "cheese",
    name: "Queso Oaxaca",
    origin: "Oaxaca",
    note: "Deshilachado a mano y fundido al momento.",
    className: "lg:col-span-4",
  },
  {
    kind: "cilantro",
    name: "Cilantro fresco",
    origin: "CDMX",
    note: "Hidropónico y cosechado el mismo día.",
    className: "lg:col-span-6",
  },
  {
    kind: "tomato",
    name: "Tomate riñón",
    origin: "Puebla",
    note: "Asado a la llama para nuestra salsa cruda.",
    className: "lg:col-span-6",
  },
];

export function Ingredients() {
  const reduceMotion = useReducedMotion();
  const sectionRef = React.useRef<HTMLElement>(null);

  const followPointer = (event: React.PointerEvent<HTMLElement>) => {
    if (reduceMotion || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const x = Math.max(-1, Math.min(1, (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)));
    const y = Math.max(-1, Math.min(1, (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)));
    sectionRef.current.style.setProperty("--ingredient-eye-x", `${x * 5}px`);
    sectionRef.current.style.setProperty("--ingredient-eye-y", `${y * 4}px`);
  };

  const resetPointer = () => {
    sectionRef.current?.style.setProperty("--ingredient-eye-x", "0px");
    sectionRef.current?.style.setProperty("--ingredient-eye-y", "0px");
  };

  return (
    <section
      ref={sectionRef}
      id="ingredientes"
      className="ingredients-cartoon-section relative scroll-mt-20 overflow-hidden py-24 sm:py-32"
      aria-label="Ingredientes mexicanos"
      onPointerMove={followPointer}
      onPointerLeave={resetPointer}
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="ingredients-cartoon-header mx-auto max-w-4xl text-center">
          <div className="mb-5 flex justify-center">
            <Sticker rotate={-5} variant="red" className="text-2xl sm:text-3xl">
              DE LA TIERRA
            </Sticker>
          </div>
          <h2 className="ingredient-comic-title font-display text-blood stroke-white-md">
            <Reveal delay={0.1}><span className="block">CADA CAPA</span></Reveal>
            <Reveal delay={0.2}><span className="block">TIENE CARÁCTER.</span></Reveal>
          </h2>
          <p className="mx-auto mt-7 max-w-2xl text-body text-ink/75">
            Cinco ingredientes, cinco personajes y un productor real detrás de cada sabor. Nada de
            conservadores, saborizantes ni extras de utilería.
          </p>
        </div>

        <div className="mobile-card-rail ingredients-cartoon-grid mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {INGREDIENTS.map((ingredient, index) => (
            <motion.article
              key={ingredient.name}
              initial={reduceMotion ? false : { opacity: 0, y: 36, rotate: index % 2 ? 2 : -2 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, amount: 0.22 }}
              transition={{ duration: 0.55, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
              whileHover={reduceMotion ? undefined : { y: -8, rotate: index % 2 ? 1 : -1 }}
              className={`ingredient-cartoon-card ${ingredient.className}`}
            >
              <div className="ingredient-cartoon-art">
                <IngredientCharacter kind={ingredient.kind} label={ingredient.name} />
                <span className="ingredient-comic-bubble" aria-hidden="true">
                  {index % 2 ? "¡FRESCO!" : "¡ÑAM!"}
                </span>
              </div>
              <div className="ingredient-cartoon-copy">
                <div>
                  <p className="ingredient-origin">Desde {ingredient.origin}</p>
                  <h3>{ingredient.name}</h3>
                </div>
                <p>{ingredient.note}</p>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.blockquote
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="ingredient-quote mx-auto mt-14 max-w-3xl text-center"
        >
          <p className="font-display text-3xl text-blood stroke-white-sm leading-tight sm:text-4xl">
            &ldquo;Conocemos a cada productor por su nombre.&rdquo;
          </p>
          <cite className="mt-4 block text-sm not-italic uppercase tracking-wide text-ink/65">
            — Equipo Carne Viva
          </cite>
        </motion.blockquote>
      </div>

      <JellyWave position="bottom" fill="#FFD750" className="ingredients-cheese-wave" />
    </section>
  );
}
