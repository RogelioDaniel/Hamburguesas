"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X } from "lucide-react";
import { useCart } from "@/store/cart";
import { formatCurrency } from "@/lib/format";
import { useHydrated } from "@/hooks/use-hydrated";

export function WhatsAppButton() {
  const [showModal, setShowModal] = React.useState(false);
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

  return (
    <>
      {/* Floating button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1.5, type: "spring" }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setShowModal(true)}
        aria-label="Pedir por WhatsApp"
        className="fixed bottom-6 left-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(37,211,102,0.4)]"
      >
        <MessageCircle className="h-7 w-7" strokeWidth={2.2} />
        {items.length > 0 && (
          <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-blood px-1 text-[10px] font-bold text-cream">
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
            className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/50 p-4 backdrop-blur"
            onClick={() => setShowModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: "spring" }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md overflow-hidden rounded-3xl border-2 border-ink/15 bg-cream"
            >
              <div className="flex items-center justify-between bg-[#25D366] p-5 text-white">
                <div className="flex items-center gap-3">
                  <MessageCircle className="h-7 w-7" />
                  <div>
                    <h3 className="font-display text-2xl leading-none">Pedir por WhatsApp</h3>
                    <p className="text-sm text-white/80">Respuesta en ~5 minutos</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowModal(false)}
                  aria-label="Cerrar"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 hover:bg-white/30"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="p-6">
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
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#25D366] font-bold uppercase text-white transition-all hover:bg-[#1DA851] active:scale-95"
                >
                  <MessageCircle className="h-5 w-5" />
                  {items.length > 0 ? "Enviar pedido" : "Iniciar conversación"}
                </a>
                <p className="mt-3 text-center text-xs text-ink/50">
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
