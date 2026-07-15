"use client";

import * as React from "react";
import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { Sticker } from "./primitives";

interface Stat {
  value: number;
  suffix?: string;
  label: string;
  sublabel: string;
}

const STATS: Stat[] = [
  { value: 8, label: "Burgers de autor", sublabel: "En el menú permanente" },
  { value: 5, label: "Sucursales CDMX", sublabel: "Roma, Polanco, Condesa, Coyoacán, Santa Fe" },
  { value: 32, label: "Productores locales", sublabel: "De Puebla, Oaxaca, Michoacán, Yucatán" },
  { value: 1240, suffix: "+", label: "Reseñas verified", sublabel: "Promedio 4.9/5" },
  { value: 9, label: "Minutos de fuego", sublabel: "Tiempo de cocción a leña" },
  { value: 100, suffix: "%", label: "Carne Angus", sublabel: "Sin rellenos, sin atajos" },
];

function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));

  React.useEffect(() => {
    if (isInView) {
      const controls = animate(count, value, { duration: 1.5, ease: "easeOut" });
      return controls.stop;
    }
  }, [isInView, value, count]);

  return (
    <span ref={ref} className="tabular-nums">
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
}

export function StatsSection() {
  return (
    <section className="mobile-story-panel relative overflow-hidden bg-cream py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="mb-10 text-center">
          <div className="mb-4 flex justify-center">
            <Sticker rotate={-5} variant="red" className="text-xl sm:text-2xl">
              EN NÚMEROS
            </Sticker>
          </div>
          <h2 className="font-display text-blood stroke-white-sm h-card">
            Carne Viva en cifras
          </h2>
        </div>

        <div className="stats-mobile-rail grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.08, type: "spring" }}
              whileHover={{ scale: 1.05, rotate: i % 2 === 0 ? -2 : 2 }}
              className="stat-cartoon-card p-4 text-center"
            >
              <div className="font-display text-4xl text-blood stroke-white-sm leading-none sm:text-5xl">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="mt-2 text-xs font-bold uppercase tracking-wide text-ink">
                {stat.label}
              </div>
              <div className="mt-1 text-[10px] leading-tight text-ink/50">
                {stat.sublabel}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
