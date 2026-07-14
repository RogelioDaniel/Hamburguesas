"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, ShoppingBag, Flame } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useCart } from "@/store/cart";
import { ThemeToggle } from "./theme-toggle";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "#menu", label: "Menú" },
  { href: "#filosofia", label: "Filosofía" },
  { href: "#ingredientes", label: "Ingredientes" },
  { href: "#sucursales", label: "Sucursales" },
  { href: "#reservar", label: "Reservar" },
];

export function Navbar() {
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const count = useCart((s) => s.count());
  const openCart = useCart((s) => s.open);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-background/85 backdrop-blur-xl border-b border-border/60 shadow-warm"
          : "bg-transparent border-b border-transparent"
      )}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="group flex items-center gap-2" aria-label="Carne Viva inicio">
          <span className="relative flex h-9 w-9 items-center justify-center">
            <Flame className="h-6 w-6 text-sangre transition-transform duration-500 group-hover:scale-110" strokeWidth={2.4} />
            <span className="absolute inset-0 -z-10 rounded-full bg-sangre/20 blur-md animate-ember" />
          </span>
          <span className="font-serif text-xl font-semibold leading-none tracking-tight">
            Carne<span className="text-oro">Viva</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="group relative text-sm font-medium tracking-wide text-foreground/80 transition-colors hover:text-foreground"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-oro transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          <ThemeToggle />

          <Button
            variant="ghost"
            size="icon"
            onClick={openCart}
            className="relative h-9 w-9 rounded-full border border-border/60 bg-background/40 backdrop-blur hover:bg-oro/10 hover:text-oro"
            aria-label={`Abrir carrito con ${count} artículos`}
          >
            <ShoppingBag className="h-4 w-4" />
            {count > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-sangre px-1 text-[10px] font-bold text-amate tabular">
                {count}
              </span>
            )}
          </Button>

          <a
            href="#reservar"
            className="hidden sm:inline-flex h-9 items-center rounded-full bg-sangre px-5 text-sm font-semibold text-amate shadow-blood transition-all hover:bg-sangre-deep hover:shadow-lg active:scale-95"
          >
            Reservar
          </a>

          {/* Mobile menu */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden h-9 w-9 rounded-full border border-border/60"
                aria-label="Abrir menú"
              >
                <Menu className="h-4 w-4" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full max-w-sm bg-background border-l-2 border-oro/30">
              <SheetHeader>
                <SheetTitle className="font-serif text-2xl">
                  Carne<span className="text-oro">Viva</span>
                </SheetTitle>
              </SheetHeader>
              <ul className="mt-8 flex flex-col gap-1">
                {NAV_LINKS.map((l, i) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-baseline gap-4 rounded-lg px-3 py-4 text-lg font-medium transition-colors hover:bg-oro/10 hover:text-oro"
                    >
                      <span className="font-mono text-xs text-oro/60 tabular">
                        0{i + 1}
                      </span>
                      <span>{l.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-8 border-t border-border/60 pt-6">
                <a
                  href="#reservar"
                  onClick={() => setMobileOpen(false)}
                  className="flex h-12 items-center justify-center rounded-full bg-sangre px-5 text-base font-semibold text-amate shadow-blood"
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
