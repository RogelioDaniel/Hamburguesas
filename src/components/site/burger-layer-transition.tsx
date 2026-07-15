"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { BurgerLayer } from "./burger-chapter";

interface BurgerLayerTransitionProps {
  layer: BurgerLayer;
}

const KETCHUP_WAVES = [
  "M0 35 C180 5 360 68 540 34 C720 0 900 70 1080 38 C1260 7 1440 62 1600 30 L1600 140 L0 140 Z",
  "M0 45 C180 76 360 8 540 48 C720 84 900 10 1080 44 C1260 76 1440 14 1600 50 L1600 140 L0 140 Z",
  "M0 31 C180 11 360 77 540 28 C720 8 900 72 1080 31 C1260 2 1440 69 1600 34 L1600 140 L0 140 Z",
];

const KETCHUP_GLOSS = [
  "M0 64 C210 38 356 91 558 60 C755 29 910 92 1112 58 C1312 28 1450 77 1600 53",
  "M0 70 C210 96 356 38 558 74 C755 104 910 39 1112 69 C1312 95 1450 40 1600 73",
  "M0 61 C210 41 356 94 558 58 C755 34 910 91 1112 61 C1312 30 1450 81 1600 55",
];

const ONION_WAVES = [
  "M0 50 C220 10 382 80 590 46 C790 12 1000 82 1210 44 C1385 12 1500 58 1600 42 L1600 138 L0 138 Z",
  "M0 44 C220 83 382 14 590 50 C790 86 1000 18 1210 51 C1385 79 1500 20 1600 47 L1600 138 L0 138 Z",
  "M0 52 C220 14 382 78 590 43 C790 9 1000 79 1210 46 C1385 15 1500 61 1600 40 L1600 138 L0 138 Z",
];

export function BurgerLayerTransition({ layer }: BurgerLayerTransitionProps) {
  const reduceMotion = useReducedMotion();

  if (layer !== "tomato" && layer !== "onion") return null;

  const isKetchup = layer === "tomato";
  const waves = isKetchup ? KETCHUP_WAVES : ONION_WAVES;

  return (
    <div
      className={`burger-material-transition burger-material-transition-${layer}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 1600 140" preserveAspectRatio="none">
        <motion.path
          d={waves[0]}
          fill={isKetchup ? "#f91814" : "#dfadd0"}
          initial={false}
          whileInView={reduceMotion ? { d: waves[0] } : { d: [waves[0], waves[1], waves[2], waves[0]] }}
          viewport={{ amount: 0.25 }}
          transition={{ duration: 2.8, ease: "easeInOut", repeat: reduceMotion ? 0 : 1 }}
        />

        {isKetchup ? (
          <>
            <motion.path
              d={KETCHUP_GLOSS[0]}
              fill="none"
              stroke="#ff6f62"
              strokeWidth="13"
              strokeLinecap="round"
              initial={false}
              whileInView={reduceMotion ? { d: KETCHUP_GLOSS[0] } : { d: KETCHUP_GLOSS }}
              viewport={{ amount: 0.25 }}
              transition={{ duration: 2.8, ease: "easeInOut", repeat: reduceMotion ? 0 : 1 }}
            />
            <motion.ellipse
              cx="430"
              cy="56"
              rx="22"
              ry="11"
              fill="#ff6f62"
              initial={false}
              whileInView={reduceMotion ? undefined : { cy: [56, 89, 61], ry: [11, 25, 12] }}
              viewport={{ amount: 0.25 }}
              transition={{ duration: 1.5, ease: [0.55, 0.05, 0.3, 1], repeat: 1 }}
            />
            <motion.ellipse
              cx="1160"
              cy="52"
              rx="16"
              ry="8"
              fill="#ff6f62"
              initial={false}
              whileInView={reduceMotion ? undefined : { cy: [52, 78, 55], ry: [8, 19, 9] }}
              viewport={{ amount: 0.25 }}
              transition={{ duration: 1.7, delay: 0.22, ease: [0.55, 0.05, 0.3, 1], repeat: 1 }}
            />
          </>
        ) : (
          <>
            <motion.path
              d="M-40 72 C230 23 410 105 665 63 C915 20 1125 103 1640 46"
              fill="none"
              stroke="#f4d5ec"
              strokeWidth="12"
              strokeLinecap="round"
              initial={false}
              whileInView={reduceMotion ? undefined : { x: [0, 42, -16, 0], scaleY: [1, 1.22, 0.94, 1] }}
              viewport={{ amount: 0.25 }}
              transition={{ duration: 2.4, ease: "easeInOut", repeat: 1 }}
            />
            <motion.path
              d="M-20 96 C260 55 500 122 770 83 C1050 42 1260 115 1620 72"
              fill="none"
              stroke="#c982b7"
              strokeWidth="9"
              strokeLinecap="round"
              initial={false}
              whileInView={reduceMotion ? undefined : { x: [0, -36, 18, 0], scaleY: [1, 0.9, 1.18, 1] }}
              viewport={{ amount: 0.25 }}
              transition={{ duration: 2.7, ease: "easeInOut", repeat: 1 }}
            />
          </>
        )}
      </svg>
      <span>{isKetchup ? "Ketchup espeso" : "Aros de cebolla"}</span>
    </div>
  );
}
