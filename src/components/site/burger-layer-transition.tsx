"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { BurgerLayer } from "./burger-chapter";

interface BurgerLayerTransitionProps {
  layer: BurgerLayer;
  step: number;
}

const KETCHUP_ENTER = [
  "M0 45 C178 7 350 84 540 39 C716 4 907 82 1080 42 C1268 7 1442 75 1600 35 L1600 190 L0 190 Z",
  "M0 58 C176 91 354 17 540 59 C727 94 901 15 1080 57 C1262 91 1437 20 1600 61 L1600 190 L0 190 Z",
  "M0 39 C183 12 352 86 540 36 C721 13 906 79 1080 41 C1270 7 1441 79 1600 42 L1600 190 L0 190 Z",
];

const KETCHUP_EXIT = [
  "M0 0 L1600 0 L1600 48 C1430 81 1258 18 1080 56 C899 88 720 16 540 55 C349 90 182 18 0 51 Z",
  "M0 0 L1600 0 L1600 62 C1432 23 1262 94 1080 60 C901 22 727 96 540 63 C351 23 176 91 0 61 Z",
  "M0 0 L1600 0 L1600 51 C1438 84 1268 14 1080 50 C904 84 716 12 540 52 C344 86 180 14 0 45 Z",
];

const MUSTARD_ENTER = [
  "M-50 70 C155 27 352 112 548 65 C735 24 914 108 1093 67 C1277 26 1450 96 1650 58",
  "M-50 78 C158 119 355 31 548 77 C735 120 915 31 1093 78 C1278 117 1452 35 1650 72",
  "M-50 67 C160 30 354 111 548 62 C735 28 915 105 1093 64 C1278 24 1450 100 1650 55",
];

const ONION_ENTER = [
  "M0 60 C220 16 382 92 590 56 C790 17 1000 94 1210 54 C1385 17 1500 68 1600 52 L1600 190 L0 190 Z",
  "M0 54 C220 95 382 20 590 60 C790 98 1000 24 1210 61 C1385 91 1500 26 1600 57 L1600 190 L0 190 Z",
  "M0 62 C220 20 382 90 590 53 C790 14 1000 91 1210 56 C1385 20 1500 71 1600 50 L1600 190 L0 190 Z",
];

type TransitionKind = "ketchup-enter" | "ketchup-exit" | "mustard" | "onion";

function getTransition(layer: BurgerLayer, step: number): TransitionKind | null {
  if (layer === "tomato") return "ketchup-enter";
  if (layer === "onion") return "onion";
  if (layer === "cheese" && step === 3) return "ketchup-exit";
  if (layer === "cheese" && (step === 5 || step === 9)) return "mustard";
  return null;
}

export function BurgerLayerTransition({ layer, step }: BurgerLayerTransitionProps) {
  const reduceMotion = useReducedMotion();
  const kind = getTransition(layer, step);
  if (!kind) return null;

  const ketchup = kind.startsWith("ketchup");
  const waves = kind === "ketchup-enter"
    ? KETCHUP_ENTER
    : kind === "ketchup-exit"
      ? KETCHUP_EXIT
      : kind === "mustard"
        ? MUSTARD_ENTER
        : ONION_ENTER;
  const fill = ketchup ? "#f91814" : kind === "mustard" ? "#f4a804" : "#dfadd0";
  const gloss = ketchup ? "#ff7669" : kind === "mustard" ? "#ffe57f" : "#f4d5ec";
  const label = ketchup
    ? "Ketchup espeso"
    : kind === "mustard"
      ? "Mostaza exprimida"
      : "Aros de cebolla";

  return (
    <div
      className={`burger-material-transition burger-material-transition-${kind}`}
      data-liquid={kind}
      aria-hidden="true"
    >
      <svg viewBox="0 0 1600 190" preserveAspectRatio="none">
        <motion.path
          d={waves[0]}
          fill={kind === "mustard" ? "none" : fill}
          stroke={kind === "mustard" ? fill : undefined}
          strokeWidth={kind === "mustard" ? 54 : undefined}
          strokeLinecap={kind === "mustard" ? "round" : undefined}
          strokeLinejoin={kind === "mustard" ? "round" : undefined}
          initial={false}
          whileInView={reduceMotion ? { d: waves[0] } : { d: [waves[0], waves[1], waves[2], waves[0]] }}
          viewport={{ amount: 0.2 }}
          transition={{ duration: 3.4, ease: [0.45, 0.03, 0.27, 1], repeat: reduceMotion ? 0 : 1 }}
        />

        {kind === "onion" ? (
          <>
            <motion.path
              d="M-40 77 C230 28 410 108 665 66 C915 23 1125 106 1640 49"
              fill="none"
              stroke={gloss}
              strokeWidth="11"
              strokeLinecap="round"
              initial={false}
              whileInView={reduceMotion ? undefined : { x: [0, 32, -13, 0], scaleY: [1, 1.18, 0.95, 1] }}
              viewport={{ amount: 0.2 }}
              transition={{ duration: 2.7, ease: "easeInOut", repeat: 1 }}
            />
            <motion.path
              d="M-20 103 C260 59 500 124 770 86 C1050 45 1260 118 1620 75"
              fill="none"
              stroke="#c982b7"
              strokeWidth="8"
              strokeLinecap="round"
              initial={false}
              whileInView={reduceMotion ? undefined : { x: [0, -28, 14, 0] }}
              viewport={{ amount: 0.2 }}
              transition={{ duration: 3, ease: "easeInOut", repeat: 1 }}
            />
          </>
        ) : kind === "ketchup-exit" ? (
          <>
            <motion.path
              d="M292 43 C292 74 306 92 309 126 C312 164 330 184 345 153 C359 126 343 88 365 46Z"
              fill={fill}
              initial={false}
              style={{ transformOrigin: "328px 43px" }}
              whileInView={reduceMotion ? undefined : { scaleY: [0.34, 1.08, 0.78, 1], x: [0, 8, -4, 0] }}
              viewport={{ amount: 0.2 }}
              transition={{ duration: 2.6, ease: [0.55, 0.03, 0.25, 1], repeat: 1 }}
            />
            <motion.path
              d="M746 50 C750 82 772 93 778 126 C784 159 807 175 824 147 C841 120 823 82 852 49Z"
              fill={fill}
              initial={false}
              style={{ transformOrigin: "800px 49px" }}
              whileInView={reduceMotion ? undefined : { scaleY: [0.5, 1.2, 0.83, 1.05], x: [0, -10, 5, 0] }}
              viewport={{ amount: 0.2 }}
              transition={{ duration: 2.85, delay: 0.08, ease: [0.55, 0.03, 0.25, 1], repeat: 1 }}
            />
            <motion.path
              d="M1223 48 C1224 71 1237 87 1240 111 C1244 139 1260 151 1271 128 C1281 106 1267 76 1285 47Z"
              fill={fill}
              initial={false}
              style={{ transformOrigin: "1253px 47px" }}
              whileInView={reduceMotion ? undefined : { scaleY: [0.42, 1.14, 0.72, 1], x: [0, 6, -3, 0] }}
              viewport={{ amount: 0.2 }}
              transition={{ duration: 2.45, delay: 0.18, ease: [0.55, 0.03, 0.25, 1], repeat: 1 }}
            />
            <motion.ellipse
              cx="1040"
              cy="142"
              rx="15"
              ry="21"
              fill={fill}
              initial={false}
              whileInView={reduceMotion ? undefined : { y: [-18, 14, 5, 20], scale: [0.45, 1.08, 0.9, 0.65], opacity: [0, 1, 1, 0] }}
              viewport={{ amount: 0.2 }}
              transition={{ duration: 2.2, delay: 0.5, ease: [0.45, 0.03, 0.27, 1], repeat: 1 }}
            />
            <path d="M114 34 C220 18 326 25 412 43" fill="none" stroke={gloss} strokeWidth="11" strokeLinecap="round" />
            <path d="M893 39 C985 20 1082 25 1170 42" fill="none" stroke={gloss} strokeWidth="10" strokeLinecap="round" />
            <path d="M310 80 C318 103 319 125 327 143" fill="none" stroke={gloss} strokeWidth="6" strokeLinecap="round" opacity="0.65" />
          </>
        ) : kind === "mustard" ? (
          <>
            <motion.path
              d="M-35 58 C170 25 358 95 548 54 C735 20 915 93 1093 56 C1278 19 1450 84 1635 47"
              fill="none"
              stroke={gloss}
              strokeWidth="11"
              strokeLinecap="round"
              initial={false}
              whileInView={reduceMotion ? undefined : { x: [0, 18, -9, 0], scaleY: [1, 1.12, 0.93, 1] }}
              viewport={{ amount: 0.2 }}
              transition={{ duration: 2.75, ease: "easeInOut", repeat: 1 }}
            />
            <motion.path
              d="M680 76 C678 101 689 118 693 142 C698 170 715 179 727 155 C739 132 727 101 742 76Z"
              fill={fill}
              initial={false}
              style={{ transformOrigin: "711px 76px" }}
              whileInView={reduceMotion ? undefined : { scaleY: [0.22, 1.18, 0.74, 1], x: [0, 7, -4, 0] }}
              viewport={{ amount: 0.2 }}
              transition={{ duration: 2.5, delay: 0.12, ease: [0.55, 0.03, 0.25, 1], repeat: 1 }}
            />
            <motion.ellipse
              cx="1240"
              cy="126"
              rx="14"
              ry="19"
              fill={fill}
              initial={false}
              whileInView={reduceMotion ? undefined : { y: [-22, 20, 8, 29], scale: [0.4, 1.05, 0.86, 0.62], opacity: [0, 1, 1, 0] }}
              viewport={{ amount: 0.2 }}
              transition={{ duration: 2.2, delay: 0.52, ease: [0.45, 0.03, 0.27, 1], repeat: 1 }}
            />
          </>
        ) : (
          <>
            <motion.path
              d="M126 48 C218 24 302 27 382 45"
              fill="none"
              stroke={gloss}
              strokeWidth="12"
              strokeLinecap="round"
              initial={false}
              whileInView={reduceMotion ? undefined : { x: [0, 26, -8, 0], scaleX: [1, 1.12, 0.96, 1] }}
              viewport={{ amount: 0.2 }}
              transition={{ duration: 2.4, ease: "easeInOut", repeat: 1 }}
            />
            <motion.path
              d="M948 48 C1034 25 1124 31 1206 47"
              fill="none"
              stroke={gloss}
              strokeWidth="10"
              strokeLinecap="round"
              initial={false}
              whileInView={reduceMotion ? undefined : { x: [0, -22, 9, 0], scaleX: [1, 0.94, 1.15, 1] }}
              viewport={{ amount: 0.2 }}
              transition={{ duration: 2.7, delay: 0.12, ease: "easeInOut", repeat: 1 }}
            />
            <motion.ellipse
              cx="430"
              cy="36"
              rx="24"
              ry="14"
              fill={fill}
              initial={false}
              whileInView={reduceMotion ? undefined : { y: [18, -15, 2, -8], scale: [0.45, 1.12, 0.82, 1] }}
              viewport={{ amount: 0.2 }}
              transition={{ duration: 2.1, ease: [0.55, 0.05, 0.28, 1], repeat: 1 }}
            />
            <motion.ellipse
              cx="1280"
              cy="41"
              rx="18"
              ry="11"
              fill={fill}
              initial={false}
              whileInView={reduceMotion ? undefined : { y: [12, -10, 1, -6], scale: [0.55, 1.08, 0.88, 1] }}
              viewport={{ amount: 0.2 }}
              transition={{ duration: 2.35, delay: 0.2, ease: [0.55, 0.05, 0.28, 1], repeat: 1 }}
            />
          </>
        )}
      </svg>
      <span>{label}</span>
    </div>
  );
}
