"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles } from "lucide-react";

const PROMO_OFFSET = "calc(3rem + env(safe-area-inset-top, 0px))";

function setPromoOffset(value: string) {
  document.documentElement.style.setProperty("--promo-bar-height", value);
}

export function PromoBanner() {
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    // Show after 2s, if not dismissed in this session
    const dismissed = sessionStorage.getItem("promo-banner-dismissed");
    let timer = 0;

    if (!dismissed) {
      timer = window.setTimeout(() => {
        // Reserve the slot before React mounts the fixed banner. The navbar
        // therefore never spends a frame underneath the offer.
        setPromoOffset(PROMO_OFFSET);
        setVisible(true);
      }, 2000);
    }

    return () => {
      window.clearTimeout(timer);
      setPromoOffset("0px");
    };
  }, []);

  const dismiss = () => {
    setVisible(false);
    sessionStorage.setItem("promo-banner-dismissed", "1");
  };

  return (
    <AnimatePresence onExitComplete={() => setPromoOffset("0px")}>
      {visible && (
        <motion.div
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="fixed inset-x-0 top-0 z-[60] bg-ink pt-[env(safe-area-inset-top,0px)] text-cream"
          role="region"
          aria-label="Promoción del día"
        >
          <div className="mx-auto flex h-12 max-w-7xl items-center justify-between gap-2 px-3 sm:gap-3 sm:px-6 lg:px-10">
            <div className="flex min-w-0 items-center gap-1.5 text-xs min-[400px]:text-sm sm:gap-2">
              <Sparkles className="h-4 w-4 shrink-0 text-mustard" aria-hidden="true" />
              <span className="shrink-0 font-bold uppercase tracking-wide text-mustard sm:hidden">
                Doble carne
              </span>
              <span className="hidden font-bold uppercase tracking-wide text-mustard sm:inline">
                Martes de doble carne
              </span>
              <span className="hidden text-cream/80 sm:inline">
                · Usa código <span className="font-mono font-bold text-mustard">MARTESDEDOBLE</span> para 15% off
              </span>
              <span className="shrink-0 text-cream/80 sm:hidden">· 15% off</span>
            </div>
            <button
              onClick={dismiss}
              aria-label="Cerrar aviso"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-cream/60 transition-colors hover:bg-cream/10 hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mustard"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
