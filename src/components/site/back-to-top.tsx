"use client";

import * as React from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowUp } from "lucide-react";

type KetchupPhase = "covering" | "revealing" | null;

const KETCHUP_COLUMNS = [3, 1, 5, 0, 6, 2, 7, 4];

function FooterUpMascot({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <motion.div
      className="footer-up-mascot"
      initial={reducedMotion ? false : { opacity: 0, x: 30, scale: 0.75, rotate: 6 }}
      animate={reducedMotion ? { opacity: 1 } : { opacity: 1, x: 0, scale: 1, rotate: 0 }}
      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, x: 20, scale: 0.85 }}
      transition={reducedMotion ? { duration: 0 } : { type: "spring", stiffness: 220, damping: 16 }}
      aria-hidden="true"
    >
      <span className="footer-up-speech">¡POR AQUÍ!</span>
      <svg viewBox="0 0 210 145">
        <path d="M43 68 C47 32 74 15 111 15 C148 15 176 32 179 68Z" fill="#efb454" stroke="#1b1b1b" strokeWidth="7" strokeLinejoin="round" />
        <path d="M38 77 L54 63 L72 69 L88 58 L108 68 L128 58 L149 69 L169 61 L184 77 L169 90 L143 84 L119 94 L96 84 L70 94 L49 86Z" fill="#72aa35" stroke="#1b1b1b" strokeWidth="7" strokeLinejoin="round" />
        <path d="M43 94 C66 82 156 82 179 94 C168 111 57 111 43 94Z" fill="#f91814" stroke="#1b1b1b" strokeWidth="7" />
        <path d="M44 106 C51 129 73 136 111 136 C149 136 171 129 178 106Z" fill="#dc963f" stroke="#1b1b1b" strokeWidth="7" strokeLinejoin="round" />
        <ellipse cx="92" cy="52" rx="11" ry="14" fill="#fff" stroke="#1b1b1b" strokeWidth="5" />
        <ellipse cx="122" cy="52" rx="11" ry="14" fill="#fff" stroke="#1b1b1b" strokeWidth="5" />
        <circle cx="97" cy="55" r="4" fill="#1b1b1b" />
        <circle cx="127" cy="55" r="4" fill="#1b1b1b" />
        <path d="M96 72 Q110 82 124 72" fill="none" stroke="#1b1b1b" strokeWidth="5" strokeLinecap="round" />
        <motion.g
          className="footer-up-mascot-arm"
          initial={false}
          animate={reducedMotion ? undefined : { rotate: [0, -7, 7, -7, 0], x: [0, 4, 0, 4, 0] }}
          transition={{ duration: 0.85, delay: 0.35, repeat: 2, ease: "easeInOut" }}
          style={{ transformOrigin: "163px 94px" }}
        >
          <path d="M156 97 Q177 103 193 91" fill="none" stroke="#1b1b1b" strokeWidth="7" strokeLinecap="round" />
          <path d="M192 91 L183 82 M192 91 L181 97" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
          <path d="M192 91 L183 82 M192 91 L181 97" fill="none" stroke="#1b1b1b" strokeWidth="4" strokeLinecap="round" />
        </motion.g>
      </svg>
    </motion.div>
  );
}

function KetchupReturnCurtain({ phase }: { phase: Exclude<KetchupPhase, null> }) {
  return (
    <div className="ketchup-return-curtain" aria-hidden="true">
      {KETCHUP_COLUMNS.map((order, index) => (
        <motion.span
          key={index}
          className="ketchup-return-column"
          initial={{ y: "112%" }}
          animate={{ y: phase === "covering" ? "0%" : "112%" }}
          transition={
            phase === "covering"
              ? { duration: 0.48, delay: order * 0.035, ease: [0.55, 0.03, 0.34, 1] }
              : { duration: 0.72, delay: order * 0.028, ease: [0.2, 0.82, 0.28, 1] }
          }
        />
      ))}
      <div className="ketchup-return-copy-position">
        <motion.div
          className="ketchup-return-copy"
          initial={{ opacity: 0, scale: 0.75, rotate: -5 }}
          animate={phase === "covering" ? { opacity: 1, scale: 1, rotate: -2 } : { opacity: 0, scale: 1.08, rotate: 2 }}
          transition={{ duration: 0.22, delay: phase === "covering" ? 0.28 : 0 }}
        >
          SUBIENDO<br />CON KETCHUP
        </motion.div>
      </div>
    </div>
  );
}

export function BackToTop() {
  const [visible, setVisible] = React.useState(false);
  const [atFooter, setAtFooter] = React.useState(false);
  const [ketchupPhase, setKetchupPhase] = React.useState<KetchupPhase>(null);
  const timersRef = React.useRef<number[]>([]);
  const reduceMotion = Boolean(useReducedMotion());

  React.useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        setVisible(window.scrollY > 800);
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  React.useEffect(() => {
    const sentinel = document.querySelector("[data-footer-return-sentinel]");
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      ([entry]) => setAtFooter(entry.isIntersecting && entry.intersectionRatio >= 0.98),
      { threshold: [0, 0.98] }
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  React.useEffect(
    () => () => {
      timersRef.current.forEach((timer) => window.clearTimeout(timer));
    },
    []
  );

  const focusHero = React.useCallback(() => {
    const hero = document.querySelector<HTMLElement>("#inicio");
    hero?.focus({ preventScroll: true });
  }, []);

  const jumpToHero = React.useCallback(() => {
    const root = document.documentElement;
    const previousScrollBehavior = root.style.scrollBehavior;

    root.style.scrollBehavior = "auto";
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    root.scrollTop = 0;
    document.body.scrollTop = 0;
    window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}`);

    window.requestAnimationFrame(() => {
      root.style.scrollBehavior = previousScrollBehavior;
      focusHero();
    });
  }, [focusHero]);

  const goToTop = () => {
    if (ketchupPhase) return;

    timersRef.current.forEach((timer) => window.clearTimeout(timer));
    timersRef.current = [];

    if (reduceMotion) {
      jumpToHero();
      return;
    }

    setKetchupPhase("covering");
    timersRef.current.push(
      window.setTimeout(jumpToHero, 800),
      window.setTimeout(() => setKetchupPhase("revealing"), 1200),
      window.setTimeout(() => {
        setKetchupPhase(null);
        timersRef.current.forEach((timer) => window.clearTimeout(timer));
        timersRef.current = [];
      }, 2200),
      window.setTimeout(() => setKetchupPhase(null), 2700)
    );
  };

  return (
    <>
      <AnimatePresence>
        {visible && (
          <motion.div
            className="back-to-top-cluster"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.85 }}
            animate={reduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.85 }}
            transition={{ duration: reduceMotion ? 0 : 0.2 }}
          >
            <AnimatePresence>
              {atFooter && <FooterUpMascot reducedMotion={reduceMotion} />}
            </AnimatePresence>
            <motion.button
              type="button"
              initial={reduceMotion ? false : { rotate: -180 }}
              animate={{ rotate: 0 }}
              transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 220, damping: 17 }}
              onClick={goToTop}
              disabled={Boolean(ketchupPhase)}
              aria-busy={Boolean(ketchupPhase)}
              aria-label="Volver al inicio"
              className="back-to-top-button"
            >
              <ArrowUp className="h-6 w-6" strokeWidth={2.5} />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {ketchupPhase && <KetchupReturnCurtain phase={ketchupPhase} />}
      </AnimatePresence>
    </>
  );
}
