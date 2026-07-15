"use client";

import * as React from "react";
import dynamic from "next/dynamic";

type Mode = "pending" | "full" | "reduced" | "off";

function IntroFallback({ label = "Calentando la plancha" }: { label?: string }) {
  return (
    <div
      className="cv-intro-overlay cv-intro-fallback fixed inset-0 z-[200] flex items-center justify-center overflow-hidden bg-cream px-6 text-center"
      role="status"
      aria-label={label}
    >
      <div className="cv-intro-fallback-ring" aria-hidden="true" />
      <div className="relative z-10">
        <span className="block font-display text-6xl leading-[0.78] text-blood stroke-white-md sm:text-8xl">
          Carne Viva
        </span>
        <span className="mt-5 inline-block rounded-full border-2 border-ink/10 bg-cream/85 px-4 py-1 text-xs font-bold uppercase tracking-[0.18em] text-ink/60">
          {label}
        </span>
      </div>
    </div>
  );
}

const BurgerLoader = dynamic(
  () => import("./burger-loader").then((module) => module.BurgerLoader),
  {
    ssr: false,
    loading: () => <IntroFallback />,
  }
);

function supportsWebGL() {
  try {
    const canvas = document.createElement("canvas");
    const context =
      canvas.getContext("webgl2") || canvas.getContext("webgl");
    return Boolean(context);
  } catch {
    return false;
  }
}

export function IntroGate() {
  const [mode, setMode] = React.useState<Mode>("pending");
  const completeIntro = React.useCallback(() => {
    window.dispatchEvent(new Event("carneviva:intro-complete"));
    setMode("off");
  }, []);

  React.useLayoutEffect(() => {
    const root = document.documentElement;
    const previousScrollBehavior = root.style.scrollBehavior;
    const previousRestoration = window.history.scrollRestoration;
    let restoreTimer = 0;

    window.history.scrollRestoration = "manual";
    root.style.scrollBehavior = "auto";

    const resetToHero = () => {
      if (window.location.hash) {
        window.history.replaceState(
          window.history.state,
          "",
          `${window.location.pathname}${window.location.search}`
        );
      }
      window.scrollTo(0, 0);
    };

    // Browsers can restore a hash position once before hydration and once
    // again after layout settles. Reset both moments while the intro covers
    // the page so a refresh always begins at the hero.
    resetToHero();
    const frame = window.requestAnimationFrame(resetToHero);
    const settleTimer = window.setTimeout(resetToHero, 80);
    restoreTimer = window.setTimeout(() => {
      root.style.scrollBehavior = previousScrollBehavior;
    }, 160);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(settleTimer);
      window.clearTimeout(restoreTimer);
      root.style.scrollBehavior = previousScrollBehavior;
      window.history.scrollRestoration = previousRestoration;
    };
  }, []);

  React.useEffect(() => {
    const resolveMode = window.setTimeout(() => {
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      const connection = (
        navigator as Navigator & { connection?: { saveData?: boolean } }
      ).connection;
      const conserveData = connection?.saveData === true;

      setMode(
        reducedMotion || conserveData || !supportsWebGL()
          ? "reduced"
          : "full"
      );
    }, 0);

    return () => window.clearTimeout(resolveMode);
  }, []);

  React.useEffect(() => {
    if (mode !== "reduced") return;
    const timeout = window.setTimeout(completeIntro, 420);
    return () => clearTimeout(timeout);
  }, [completeIntro, mode]);

  React.useEffect(() => {
    if (mode !== "full") return;
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) completeIntro();
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, [completeIntro, mode]);

  React.useEffect(() => {
    if (mode === "off") return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mode]);

  if (mode === "off") return null;
  if (mode === "pending") return <IntroFallback />;
  if (mode === "reduced") {
    return <IntroFallback label="La mesa está lista" />;
  }

  return <BurgerLoader onDone={completeIntro} />;
}
