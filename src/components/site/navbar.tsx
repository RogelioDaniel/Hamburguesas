"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, ShoppingBag, Flame } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useCart } from "@/store/cart";
import { cn } from "@/lib/utils";
import { useHydrated } from "@/hooks/use-hydrated";

const NAV_LINKS = [
  { href: "#menu", label: "Menú" },
  { href: "#combo-builder", label: "Arma tu burger" },
  { href: "#sucursales", label: "Sucursales" },
  { href: "#rastreador", label: "Mi pedido" },
  { href: "#reservar", label: "Reservar" },
];

export function Navbar() {
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [hidden, setHidden] = React.useState(false);
  const hydrated = useHydrated();
  const storedCount = useCart((s) => s.count());
  const count = hydrated ? storedCount : 0;
  const openCart = useCart((s) => s.open);
  const lastY = React.useRef(0);

  React.useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      // auto-hide past hero (like crav)
      if (y > window.innerHeight * 0.9 && y > lastY.current) {
        setHidden(true);
      } else {
        setHidden(false);
      }
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      style={{ top: "var(--promo-bar-height, 0px)" }}
      className={cn(
        "fixed inset-x-0 z-50 transition-[top,transform] duration-500",
        hidden ? "-translate-y-full" : "translate-y-0"
      )}
    >
      <nav
        className={cn(
          "flex h-20 items-center justify-between px-4 transition-colors duration-300 sm:px-6 lg:px-10",
          scrolled ? "bg-cream/95 backdrop-blur-md shadow-[0_4px_20px_rgba(27,27,27,0.08)]" : "bg-transparent"
        )}
      >
        {/* Logo */}
        <Link href="/" className="group flex items-center" aria-label="Carne Viva inicio">
          <span className="font-display text-4xl text-blood stroke-white-sm leading-none transition-transform duration-300 group-hover:scale-105">
            Carne
          </span>
          <span className="font-display text-4xl text-blood stroke-white-sm leading-none ml-1 transition-transform duration-300 group-hover:scale-105">
            Viva
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="#menu"
            className="rounded-full bg-blood px-5 py-2 text-sm font-bold uppercase tracking-wide text-cream transition-colors hover:bg-ink"
          >
            Burgers
          </a>
          {NAV_LINKS.slice(1).map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="group relative overflow-hidden px-3 py-2 text-sm uppercase tracking-wide text-ink"
              aria-label={l.label}
            >
              <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                {l.label}
              </span>
              <span aria-hidden="true" className="absolute inset-0 block translate-y-full px-3 py-2 transition-transform duration-300 group-hover:translate-y-0">
                {l.label}
              </span>
            </a>
          ))}
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={openCart}
            className="relative flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink/15 bg-cream/50 backdrop-blur transition-all hover:border-blood hover:bg-blood hover:text-cream"
            aria-label={`Abrir carrito con ${count} artículos`}
          >
            <ShoppingBag className="h-5 w-5" />
            <AnimatePresence>
              {count > 0 && (
                <motion.span
                  key={count}
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  exit={{ scale: 0 }}
                  transition={{ type: "spring", stiffness: 500, damping: 15 }}
                  className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-mustard px-1 text-[11px] font-bold text-ink"
                >
                  {count}
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          {/* Mobile menu */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <button
                className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink/15 bg-cream/50 backdrop-blur lg:hidden"
                aria-label="Abrir menú"
              >
                <Menu className="h-5 w-5" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full max-w-sm border-l-2 border-blood/20 bg-cream p-0">
              <SheetHeader className="px-6 pt-6">
                <SheetTitle className="font-display text-5xl text-blood stroke-white-sm">
                  Menú
                </SheetTitle>
              </SheetHeader>
              <ul className="mt-8 flex flex-col gap-1 px-4">
                {NAV_LINKS.map((l, i) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-baseline gap-4 rounded-2xl px-4 py-4 text-2xl uppercase text-ink transition-colors hover:bg-blood hover:text-cream"
                    >
                      <span className="font-mono text-xs text-mustard-dark">0{i + 1}</span>
                      <span>{l.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-8 px-6">
                <a
                  href="#reservar"
                  onClick={() => setMobileOpen(false)}
                  className="flex h-14 items-center justify-center rounded-full bg-blood text-lg font-bold uppercase text-cream"
                >
                  Reservar mesa
                </a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
