"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles } from "lucide-react";

export function PromoBanner() {
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    // Show after 2s, if not dismissed in this session
    const dismissed = sessionStorage.getItem("promo-banner-dismissed");
    if (!dismissed) {
      const t = setTimeout(() => setVisible(true), 2000);
      return () => clearTimeout(t);
    }
  }, []);

  const dismiss = () => {
    setVisible(false);
    sessionStorage.setItem("promo-banner-dismissed", "1");
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="fixed inset-x-0 top-0 z-[60] bg-ink text-cream"
        >
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 sm:px-6 lg:px-10">
            <div className="flex items-center gap-2 text-sm">
              <Sparkles className="h-4 w-4 animate-pulse text-mustard" />
              <span className="font-bold uppercase tracking-wide text-mustard">
                Martes de doble carne
              </span>
              <span className="hidden text-cream/80 sm:inline">
                · Usa código <span className="font-mono font-bold text-mustard">MARTESDEDOBLE</span> para 15% off
              </span>
              <span className="text-cream/80 sm:hidden">· 15% off</span>
            </div>
            <button
              onClick={dismiss}
              aria-label="Cerrar aviso"
              className="flex h-6 w-6 items-center justify-center rounded-full text-cream/60 transition-colors hover:bg-cream/10 hover:text-cream"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
