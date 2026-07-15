"use client";

import * as React from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { ChefHat, Flame, Zap } from "lucide-react";
import { CartoonBurger } from "./cartoon-burger";
import { Sticker } from "./primitives";

const INGREDIENTS = [
  "Carne Angus",
  "Chile ancho",
  "Queso Oaxaca",
  "Aguacate Hass",
  "Jalapeño tatemado",
  "Pan brioche",
];

const INTRO_COMPLETE_EVENT = "carneviva:intro-complete";
type MascotExitPhase = "idle" | "floating" | "flying";

function AnimatedWord({
  word,
  ready,
  offset,
}: {
  word: string;
  ready: boolean;
  offset: number;
}) {
  return (
    <span className="block whitespace-nowrap" aria-hidden="true">
      {Array.from(word).map((letter, index) => (
        <motion.span
          key={`${letter}-${index}`}
          className="hero-title-letter inline-block"
          initial={false}
          animate={
            ready
              ? { opacity: 1, y: 0, rotate: 0, scale: 1 }
              : {
                  opacity: 0,
                  y: index % 2 === 0 ? 90 : -75,
                  rotate: index % 2 === 0 ? -14 : 12,
                  scale: 0.58,
                }
          }
          transition={{
            type: "spring",
            stiffness: 260,
            damping: 15,
            delay: offset + index * 0.075,
          }}
        >
          <span
            className="hero-title-letter-inner inline-block"
            style={{ animationDelay: `${offset + 0.9 + index * 0.08}s` }}
          >
            {letter}
          </span>
        </motion.span>
      ))}
    </span>
  );
}

export function Hero() {
  const [ready, setReady] = React.useState(false);
  const [exitPhase, setExitPhase] = React.useState<MascotExitPhase>("idle");
  const sectionRef = React.useRef<HTMLElement>(null);
  const mascotRef = React.useRef<HTMLDivElement>(null);
  const exitPhaseRef = React.useRef<MascotExitPhase>("idle");
  const flyTimerRef = React.useRef<number | null>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const setPhase = (phase: MascotExitPhase) => {
      exitPhaseRef.current = phase;
      setExitPhase(phase);
    };

    if (latest <= 0.035) {
      if (flyTimerRef.current) window.clearTimeout(flyTimerRef.current);
      flyTimerRef.current = null;
      if (exitPhaseRef.current !== "idle") setPhase("idle");
      return;
    }

    if (reduceMotion) {
      if (exitPhaseRef.current !== "flying") setPhase("flying");
      return;
    }

    if (exitPhaseRef.current === "idle") {
      setPhase("floating");
      flyTimerRef.current = window.setTimeout(() => {
        exitPhaseRef.current = "flying";
        setExitPhase("flying");
        flyTimerRef.current = null;
      }, 1050);
    }
  });

  React.useEffect(() => {
    const reveal = () => setReady(true);
    window.addEventListener(INTRO_COMPLETE_EVENT, reveal);
    const failsafe = window.setTimeout(reveal, 11500);
    return () => {
      window.removeEventListener(INTRO_COMPLETE_EVENT, reveal);
      window.clearTimeout(failsafe);
    };
  }, []);

  React.useEffect(
    () => () => {
      if (flyTimerRef.current) window.clearTimeout(flyTimerRef.current);
    },
    []
  );

  const followPointer = (event: React.PointerEvent<HTMLDivElement>) => {
    const stage = mascotRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const x = Math.max(-1, Math.min(1, (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)));
    const y = Math.max(-1, Math.min(1, (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)));
    stage.style.setProperty("--mascot-eye-x", `${x * 6}px`);
    stage.style.setProperty("--mascot-eye-y", `${y * 4}px`);
  };

  const resetPointer = () => {
    mascotRef.current?.style.setProperty("--mascot-eye-x", "0px");
    mascotRef.current?.style.setProperty("--mascot-eye-y", "0px");
  };

  return (
    <section
      ref={sectionRef}
      className="hero-top-bun relative min-h-[100svh] w-full overflow-hidden"
      style={{ paddingTop: "calc(5rem + var(--promo-bar-height, 0px))" }}
      aria-label="Carne Viva — hamburguesería de autor en CDMX"
    >
      <div className="hero-halftone pointer-events-none absolute inset-0" aria-hidden="true" />

      <div
        className="relative mx-auto flex max-w-7xl flex-col justify-center px-4 pb-8 pt-8 sm:px-6 lg:px-10 lg:pb-12"
        style={{ minHeight: "calc(100svh - 5rem - var(--promo-bar-height, 0px))" }}
      >
        <div className="grid items-center gap-6 lg:grid-cols-[1.05fr_.95fr] lg:gap-4">
          <div className="hero-copy relative z-20" data-ready={ready ? "true" : "false"}>
            <motion.div
              initial={false}
              animate={ready ? { opacity: 1, x: 0, rotate: -2 } : { opacity: 0, x: -45, rotate: -8 }}
              transition={{ type: "spring", stiffness: 220, damping: 17, delay: 0.15 }}
              className="mb-4 inline-flex min-h-11 items-center gap-2 rounded-full border-[3px] border-ink bg-cream px-4 py-2 text-sm font-bold uppercase tracking-[0.14em] text-ink shadow-[5px_5px_0_#1b1b1b]"
            >
              <Zap className="h-4 w-4 fill-mustard text-blood" aria-hidden="true" />
              Carne Viva presenta
            </motion.div>

            <h1 className="hero-comic-title font-display text-blood stroke-white-lg" aria-label="La Burger">
              <AnimatedWord word="LA" ready={ready} offset={0.12} />
              <AnimatedWord word="BURGER" ready={ready} offset={0.25} />
            </h1>

            <motion.p
              initial={false}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 25 }}
              transition={{ duration: 0.45, delay: 0.95, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 max-w-xl text-xl leading-[1.25] text-ink sm:text-2xl"
            >
              Una hamburguesa mexicana de autor con energía de caricatura, costra de plancha y queso Oaxaca cayendo sin pedir permiso.
            </motion.p>

            <motion.div
              initial={false}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
              transition={{ duration: 0.45, delay: 1.08, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7 flex flex-wrap gap-3"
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

          <motion.div
            ref={mascotRef}
            initial={false}
            animate={ready ? { opacity: 1, scale: 1, rotate: 0 } : { opacity: 0, scale: 0.68, rotate: 7 }}
            transition={{ type: "spring", stiffness: 175, damping: 14, delay: 0.35 }}
            className="hero-character-stage relative z-10 mx-auto w-full max-w-[560px]"
            data-ready={ready ? "true" : "false"}
            data-exit-phase={exitPhase}
            onPointerMove={followPointer}
            onPointerLeave={resetPointer}
          >
            <div className="hero-comic-burst absolute inset-[4%]" aria-hidden="true" />
            <CartoonBurger active={ready} exitPhase={exitPhase} />

            <motion.div
              initial={false}
              animate={ready ? { opacity: 1, scale: 1, rotate: -12 } : { opacity: 0, scale: 0, rotate: -28 }}
              transition={{ type: "spring", stiffness: 280, damping: 13, delay: 1.35 }}
              className="absolute left-0 top-[9%] sm:left-3"
            >
              <Sticker rotate={-12} variant="red" className="text-xl sm:text-2xl">
                ¡CHISSS!
              </Sticker>
            </motion.div>
            <motion.div
              initial={false}
              animate={ready ? { opacity: 1, scale: 1, rotate: 11 } : { opacity: 0, scale: 0, rotate: 25 }}
              transition={{ type: "spring", stiffness: 280, damping: 13, delay: 1.5 }}
              className="absolute right-0 top-[16%] sm:right-2"
            >
              <Sticker rotate={11} variant="mustard-dark" className="text-lg sm:text-xl">
                FUEGO<br />A LEÑA
              </Sticker>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          initial={false}
          animate={ready ? { opacity: 1, y: 0, rotate: -0.5 } : { opacity: 0, y: 26, rotate: -2 }}
          transition={{ duration: 0.55, delay: 1.25, ease: [0.16, 1, 0.3, 1] }}
          className="hero-order-ticket relative z-20 mt-5 grid gap-3 sm:grid-cols-3"
        >
          <span><strong>01</strong> Carne Angus</span>
          <span><strong>02</strong> Producto CDMX</span>
          <span><strong>03</strong> Smashed al fuego</span>
        </motion.div>
      </div>

      <div className="ingredient-rail relative z-20 overflow-x-auto border-y-[3px] border-ink bg-cream/90 py-3" aria-label="Ingredientes de la casa">
        <div className="mx-auto flex w-max min-w-full justify-center px-4">
          {INGREDIENTS.map((ingredient) => (
            <span key={ingredient} className="mx-5 inline-flex items-center gap-5 whitespace-nowrap text-lg font-bold uppercase text-ink">
              {ingredient}
              <span className="h-2.5 w-2.5 rotate-45 bg-blood" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
