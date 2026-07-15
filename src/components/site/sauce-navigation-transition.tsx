"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

type Sauce = "ketchup" | "mustard" | "mayo";
type SaucePhase = "covering" | "revealing" | null;

const SAUCE_COPY: Record<Sauce, { label: string; sublabel: string }> = {
  ketchup: { label: "KETCHUP", sublabel: "EN MARCHA" },
  mustard: { label: "MOSTAZA", sublabel: "EN MARCHA" },
  mayo: { label: "MAYONESA", sublabel: "EN MARCHA" },
};

const LANE_ORDER = [3, 0, 5, 1, 6, 2, 7, 4];

function randomSauce(): Sauce {
  const sauces: Sauce[] = ["ketchup", "mustard", "mayo"];

  try {
    const value = new Uint32Array(1);
    crypto.getRandomValues(value);
    return sauces[value[0] % sauces.length];
  } catch {
    return sauces[Math.floor(Math.random() * sauces.length)];
  }
}

function SauceCurtain({ sauce, phase, destination }: {
  sauce: Sauce;
  phase: Exclude<SaucePhase, null>;
  destination: string;
}) {
  const copy = SAUCE_COPY[sauce];

  return (
    <div className={`sauce-navigation-curtain sauce-navigation-curtain-${sauce}`}>
      <span className="sr-only" role="status">Navegando a {destination}</span>
      <div className="sauce-navigation-lanes" aria-hidden="true">
        {LANE_ORDER.map((order, index) => (
          <motion.span
            key={index}
            className="sauce-navigation-lane"
            initial={{ y: "112%" }}
            animate={{ y: phase === "covering" ? "0%" : "-112%" }}
            transition={
              phase === "covering"
                ? { duration: 0.44, delay: order * 0.032, ease: [0.55, 0.03, 0.3, 1] }
                : { duration: 0.68, delay: order * 0.022, ease: [0.22, 0.84, 0.24, 1] }
            }
          />
        ))}
      </div>
      <div className="sauce-navigation-copy-position" aria-hidden="true">
        <motion.div
          className="sauce-navigation-copy"
          initial={{ opacity: 0, scale: 0.7, rotate: -6 }}
          animate={
            phase === "covering"
              ? { opacity: 1, scale: 1, rotate: -2 }
              : { opacity: 0, scale: 1.08, rotate: 3 }
          }
          transition={{ duration: 0.22, delay: phase === "covering" ? 0.24 : 0 }}
        >
          <span>{copy.label} · {copy.sublabel}</span>
          <strong>{destination}</strong>
        </motion.div>
      </div>
    </div>
  );
}

/**
 * Captures internal hash links so every trip across the landing feels like
 * sliding through one of the burger's sauces. It intentionally lives once at
 * page level: navigation, hero CTAs, the layer guide and contextual buttons
 * all inherit the same transition without changing their semantics.
 */
export function SauceNavigationTransition() {
  const [phase, setPhase] = React.useState<SaucePhase>(null);
  const [sauce, setSauce] = React.useState<Sauce>("ketchup");
  const [destination, setDestination] = React.useState("");
  const timersRef = React.useRef<number[]>([]);
  const reduceMotion = Boolean(useReducedMotion());

  const clearTimers = React.useCallback(() => {
    timersRef.current.forEach((timer) => window.clearTimeout(timer));
    timersRef.current = [];
  }, []);

  React.useEffect(() => clearTimers, [clearTimers]);

  const scrollToTarget = React.useCallback((target: HTMLElement) => {
    const root = document.documentElement;
    const previousScrollBehavior = root.style.scrollBehavior;

    // Anchor targets are mostly visual sections. Giving the destination a
    // programmatic-only focus stop makes the movement equally clear to
    // keyboard and screen-reader users without adding another tab stop.
    if (!target.hasAttribute("tabindex")) target.tabIndex = -1;
    window.dispatchEvent(new Event("carneviva:show-navbar"));
    root.style.scrollBehavior = "auto";
    target.scrollIntoView({ block: "start", behavior: "auto" });
    window.history.pushState(null, "", `#${target.id}`);

    window.requestAnimationFrame(() => {
      root.style.scrollBehavior = previousScrollBehavior;
      target.focus?.({ preventScroll: true });
    });
  }, []);

  React.useEffect(() => {
    const onDocumentClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        phase
      ) {
        return;
      }

      const source = event.target;
      if (!(source instanceof Element)) return;

      const anchor = source.closest<HTMLAnchorElement>("a[href]");
      if (!anchor || anchor.dataset.sauceTransition === "off") return;

      const href = anchor.getAttribute("href");
      if (!href || href === "#" || !href.startsWith("#")) return;

      const target = document.getElementById(href.slice(1));
      if (!target) return;

      event.preventDefault();
      const targetName = (
        anchor.getAttribute("aria-label") ||
        anchor.textContent ||
        "esa sección"
      )
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, 42) || "esa sección";

      window.dispatchEvent(new Event("carneviva:show-navbar"));

      if (reduceMotion) {
        scrollToTarget(target);
        return;
      }

      clearTimers();
      setSauce(randomSauce());
      setDestination(targetName);
      setPhase("covering");
      timersRef.current.push(
        window.setTimeout(() => scrollToTarget(target), 510),
        window.setTimeout(() => setPhase("revealing"), 770),
        window.setTimeout(() => {
          setPhase(null);
          clearTimers();
        }, 1520)
      );
    };

    document.addEventListener("click", onDocumentClick, true);
    return () => document.removeEventListener("click", onDocumentClick, true);
  }, [clearTimers, phase, reduceMotion, scrollToTarget]);

  return (
    <AnimatePresence>
      {phase && <SauceCurtain sauce={sauce} phase={phase} destination={destination} />}
    </AnimatePresence>
  );
}
