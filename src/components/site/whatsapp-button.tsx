"use client";

import * as React from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { MessageCircle, X } from "lucide-react";
import { useCart } from "@/store/cart";
import { formatCurrency } from "@/lib/format";
import { useHydrated } from "@/hooks/use-hydrated";

function WhatsAppMascot() {
  return (
    <svg viewBox="0 0 136 126" className="h-full w-full" aria-hidden="true">
      <path
        d="M18 72C18 39 40 17 70 17c29 0 51 20 51 48 0 29-22 51-52 51-8 0-16-2-23-5l-22 8 7-23c-8-8-13-15-13-24Z"
        fill="#25D366"
        stroke="#1b1b1b"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <path d="M28 92 18 112l23-9" fill="#25D366" stroke="#1b1b1b" strokeWidth="6" strokeLinejoin="round" />
      <ellipse cx="55" cy="62" rx="13" ry="17" fill="#fffdf3" stroke="#1b1b1b" strokeWidth="5" />
      <ellipse cx="88" cy="62" rx="13" ry="17" fill="#fffdf3" stroke="#1b1b1b" strokeWidth="5" />
      <circle cx="58" cy="65" r="5" fill="#1b1b1b" />
      <circle cx="85" cy="65" r="5" fill="#1b1b1b" />
      <path d="M57 86c8 8 17 8 25 0" fill="none" stroke="#1b1b1b" strokeWidth="5" strokeLinecap="round" />
      <path d="M111 43c9-9 14-6 13 1-1 4-4 8-9 10" fill="none" stroke="#1b1b1b" strokeWidth="6" strokeLinecap="round" />
      <path d="M118 29c3 0 6 3 6 6M128 33c3 2 3 6 1 8" fill="none" stroke="#1b1b1b" strokeWidth="4" strokeLinecap="round" />
      <path d="M32 43c-8-7-13-4-12 3 1 4 5 7 10 8" fill="none" stroke="#1b1b1b" strokeWidth="6" strokeLinecap="round" />
      <path d="M16 28c-3 0-6 3-6 6M7 32c-3 2-3 6-1 8" fill="none" stroke="#1b1b1b" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

export function WhatsAppButton() {
  const [showModal, setShowModal] = React.useState(false);
  const prefersReducedMotion = useReducedMotion();
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const closeRef = React.useRef<HTMLButtonElement>(null);
  const lastFocusedElement = React.useRef<HTMLElement | null>(null);
  const hydrated = useHydrated();
  const storedItems = useCart((s) => s.items);
  const storedTotal = useCart((s) => s.total());
  const items = hydrated ? storedItems : [];
  const total = hydrated ? storedTotal : 0;

  const phoneNumber = "525555110404"; // Roma Norte phone

  const buildMessage = () => {
    let msg = "¡Hola Carne Viva! Quiero hacer un pedido:\n\n";
    items.forEach((item) => {
      msg += `• ${item.quantity}x ${item.name}`;
      if (item.extras.length > 0) {
        msg += ` (extras: ${item.extras.join(", ")})`;
      }
      msg += ` — ${formatCurrency(item.price * item.quantity)}\n`;
    });
    msg += `\nTotal: ${formatCurrency(total)}\n\n¿Me confirman disponibilidad?`;
    return encodeURIComponent(msg);
  };

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${buildMessage()}`;

  const closeModal = React.useCallback(() => setShowModal(false), []);

  React.useEffect(() => {
    if (!showModal) return;

    lastFocusedElement.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 50);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeModal();
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKeyDown);
      if (lastFocusedElement.current?.isConnected) {
        lastFocusedElement.current.focus();
      } else {
        triggerRef.current?.focus();
      }
    };
  }, [closeModal, showModal]);

  return (
    <>
      {/* Floating button */}
      <motion.button
        ref={triggerRef}
        initial={{ scale: 0, rotate: -14 }}
        animate={prefersReducedMotion ? { scale: 1, rotate: 0 } : { scale: 1, rotate: [0, -3, 2, 0], y: [0, -3, 0] }}
        transition={prefersReducedMotion ? { duration: 0.2 } : { delay: 1.5, duration: 0.72, ease: "easeOut" }}
        whileHover={prefersReducedMotion ? undefined : { scale: 1.1, rotate: -6 }}
        whileTap={{ scale: 0.92, rotate: 3 }}
        onClick={() => setShowModal(true)}
        aria-label="Pedir por WhatsApp"
        className="whatsapp-float fixed z-40 flex h-12 w-12 items-center justify-center rounded-full border-[3px] border-cream bg-[#25D366] text-white sm:h-14 sm:w-14"
      >
        <span className="whatsapp-float-burst" aria-hidden="true">✦</span>
        <MessageCircle className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={2.4} />
        {items.length > 0 && (
          <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-cream bg-blood px-1 text-[10px] font-bold text-cream">
            {items.reduce((s, i) => s + i.quantity, 0)}
          </span>
        )}
      </motion.button>

      {/* Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.12 : 0.22 }}
            className="whatsapp-comic-backdrop fixed inset-0 z-[90] flex items-center justify-center p-4"
            onClick={closeModal}
          >
            <motion.div
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.72, y: 38, rotate: -5 }}
              animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, scale: [0.72, 1.04, 0.98, 1], y: [38, -8, 3, 0], rotate: [-5, 2, -1, 0] }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.88, y: 28, rotate: 3 }}
              transition={{ duration: prefersReducedMotion ? 0.12 : 0.62, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="whatsapp-dialog-title"
              aria-describedby="whatsapp-dialog-description"
              className="whatsapp-cartoon-modal relative w-full max-w-md overflow-hidden rounded-[2rem] border-[3px] border-ink bg-cream"
            >
              <span className="whatsapp-comic-zap whatsapp-comic-zap-left" aria-hidden="true">✦</span>
              <span className="whatsapp-comic-zap whatsapp-comic-zap-right" aria-hidden="true">✦</span>
              <div className="relative flex items-center justify-between bg-[#25D366] px-5 pb-5 pt-6 text-white sm:px-6">
                <div className="flex items-center gap-3">
                  <motion.div
                    aria-hidden="true"
                    animate={prefersReducedMotion ? undefined : { rotate: [0, -8, 5, 0], y: [0, -3, 0] }}
                    transition={{ duration: 1.1, delay: 0.25, repeat: Infinity, repeatDelay: 2.1, ease: "easeInOut" }}
                    className="h-14 w-14 shrink-0"
                  >
                    <WhatsAppMascot />
                  </motion.div>
                  <div>
                    <p className="font-display text-xs uppercase tracking-[0.16em] text-[#dfffe8]">¡Toc toc!</p>
                    <h3 id="whatsapp-dialog-title" className="font-display text-2xl leading-none">Pedir por WhatsApp</h3>
                    <p className="text-sm text-white/85">Respuesta en ~5 minutos</p>
                  </div>
                </div>
                <button
                  ref={closeRef}
                  onClick={closeModal}
                  aria-label="Cerrar"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-white/80 bg-ink text-cream transition-transform hover:-rotate-6 hover:scale-105 focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-cream"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="relative p-5 sm:p-6">
                <div className="whatsapp-comic-caption" aria-hidden="true">¡Aquí mero!</div>
                {items.length === 0 ? (
                  <div className="py-8 text-center">
                    <p className="text-lg text-ink/70">Tu carrito está vacío</p>
                    <p className="mt-2 text-sm text-ink/50">
                      Añade burgers al carrito primero, o pide directamente por WhatsApp.
                    </p>
                  </div>
                ) : (
                  <div className="mb-4">
                    <h4 className="mb-2 text-xs font-bold uppercase tracking-wide text-ink/60">
                      Tu pedido ({items.reduce((s, i) => s + i.quantity, 0)} artículos)
                    </h4>
                    <ul className="max-h-40 space-y-1 overflow-y-auto rounded-xl bg-white/50 p-3">
                      {items.map((item) => (
                        <li key={item.id} className="flex justify-between text-sm">
                          <span className="truncate">{item.quantity}× {item.name}</span>
                          <span className="ml-2 shrink-0 font-mono font-bold text-blood">
                            {formatCurrency(item.price * item.quantity)}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-2 flex justify-between border-t-2 border-ink/10 pt-2 font-bold">
                      <span>Total</span>
                      <span className="font-mono text-blood">{formatCurrency(total)}</span>
                    </div>
                  </div>
                )}

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="whatsapp-send-button flex h-12 w-full items-center justify-center gap-2 rounded-full border-[3px] border-ink bg-[#25D366] font-bold uppercase text-white transition-all hover:-translate-y-0.5 hover:bg-[#1DA851] active:translate-y-1 active:scale-95 focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#25D366]"
                >
                  <MessageCircle className="h-5 w-5" />
                  {items.length > 0 ? "Enviar pedido" : "Iniciar conversación"}
                </a>
                <p id="whatsapp-dialog-description" className="mt-3 text-center text-xs text-ink/50">
                  Se abrirá WhatsApp con tu pedido armado
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
