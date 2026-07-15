"use client";

import * as React from "react";
import { BurgerLoader } from "./burger-loader";

/* ============================================================
   IntroGate — decides how the 3D burger intro plays.
   - First visit of the session: full assembly ("full")
   - Repeat visit / reduced motion: short branded fade ("quick")
   Locks body scroll while the overlay is up, then unmounts.
   ============================================================ */

const SESSION_KEY = "cv-intro-v1";
type Mode = "pending" | "full" | "quick" | "off";

export function IntroGate() {
  // "pending" renders on both server and first client paint (identical → no
  // hydration mismatch, no flash of the page underneath).
  const [mode, setMode] = React.useState<Mode>("pending");

  React.useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      /* storage blocked — treat as first visit */
    }
    const reduced =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      /* noop */
    }
    // Defer briefly so the on-brand "pending" cover paints first, and to keep
    // the mode decision out of the synchronous effect body. setTimeout (not
    // rAF) so it still resolves if the page loads in a backgrounded tab.
    const id = window.setTimeout(
      () => setMode(seen || reduced ? "quick" : "full"),
      30
    );
    return () => clearTimeout(id);
  }, []);

  // Lock scroll while the overlay is present.
  React.useEffect(() => {
    if (mode === "off") return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mode]);

  const handleDone = React.useCallback(() => setMode("off"), []);

  if (mode === "off") return null;

  // "pending" is momentary — show the cream cover with the wordmark so the
  // very first paint is already on-brand, before the mode is resolved.
  if (mode === "pending") {
    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 z-[200] flex items-center justify-center bg-cream"
      >
        <span className="font-display text-blood stroke-white-md h-card animate-pulse">
          Carne Viva
        </span>
      </div>
    );
  }

  return <BurgerLoader onDone={handleDone} quick={mode === "quick"} />;
}
