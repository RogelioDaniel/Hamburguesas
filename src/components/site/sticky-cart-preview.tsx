"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Plus, Minus, X } from "lucide-react";
import { useCart } from "@/store/cart";
import { formatCurrency } from "@/lib/format";
import { cn } from "@/lib/utils";

/**
 * Sticky mini-cart that appears on the right side of the screen
 * when the user has items in their cart and scrolls past the hero.
 * Shows a compact summary with total and quick checkout button.
 */
export function StickyCartPreview() {
  const items = useCart((s) => s.items);
  const total = useCart((s) => s.total());
  const count = useCart((s) => s.count());
  const openCart = useCart((s) => s.open);
  const updateQty = useCart((s) => s.updateQty);
  const remove = useCart((s) => s.remove);
  const [visible, setVisible] = React.useState(false);
  const [expanded, setExpanded] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => {
      const pastHero = window.scrollY > window.innerHeight * 0.8;
      const notInCheckout = !window.location.hash.includes("reservar");
      setVisible(pastHero && count > 0 && notInCheckout);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [count]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 100 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="fixed right-4 top-24 z-40 hidden lg:block"
        >
          <div className="overflow-hidden rounded-2xl border-2 border-blood/30 bg-cream shadow-[0_8px_30px_rgba(27,27,27,0.15)]">
            {/* Header */}
            <button
              onClick={() => setExpanded(!expanded)}
              className="flex w-full items-center justify-between gap-3 bg-blood p-3 text-cream"
            >
              <span className="flex items-center gap-2">
                <ShoppingBag className="h-4 w-4" />
                <span className="font-bold uppercase text-sm">
                  {count} {count === 1 ? "artículo" : "artículos"}
                </span>
              </span>
              <span className="flex items-center gap-2">
                <span className="font-mono font-bold">{formatCurrency(total)}</span>
              </span>
            </button>

            {/* Expanded items */}
            <AnimatePresence>
              {expanded && (
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: "auto" }}
                  exit={{ height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <ul className="max-h-64 divide-y-2 divide-ink/10 overflow-y-auto">
                    {items.map((item) => (
                      <li key={item.id} className="flex items-center gap-2 p-3">
                        <div className="min-w-0 flex-1">
                          <div className="truncate text-sm font-bold text-ink">
                            {item.quantity}× {item.name}
                          </div>
                          {item.extras.length > 0 && (
                            <div className="truncate text-[10px] text-ink/50">
                              +{item.extras.length} extra{item.extras.length > 1 ? "s" : ""}
                            </div>
                          )}
                        </div>
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => updateQty(item.id, item.quantity - 1)}
                            aria-label="Disminuir"
                            className="flex h-6 w-6 items-center justify-center rounded-full border border-ink/20 hover:border-blood hover:text-blood"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-5 text-center font-mono text-xs font-bold">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQty(item.id, item.quantity + 1)}
                            aria-label="Aumentar"
                            className="flex h-6 w-6 items-center justify-center rounded-full border border-ink/20 hover:border-blood hover:text-blood"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <button
                          onClick={() => remove(item.id)}
                          aria-label="Eliminar"
                          className="text-ink/30 hover:text-blood"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Checkout button */}
            <button
              onClick={openCart}
              className="w-full bg-ink p-3 font-bold uppercase text-sm text-cream transition-colors hover:bg-blood"
            >
              Ver carrito →
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
