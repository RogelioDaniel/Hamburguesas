"use client";

import * as React from "react";
import { Search, SlidersHorizontal, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { BurgerCard, type Burger } from "./burger-card";
import { BurgerDetailDialog } from "./burger-detail-dialog";

const CATEGORIES = [
  { id: "todas", label: "Todas" },
  { id: "res", label: "Res Angus" },
  { id: "autor", label: "De autor" },
  { id: "pollo", label: "Pollo" },
  { id: "veggie", label: "Vegetariana" },
  { id: "picante", label: "Picante" },
];

const SORTS = [
  { id: "destacadas", label: "Destacadas" },
  { id: "precio-asc", label: "Precio: menor a mayor" },
  { id: "precio-desc", label: "Precio: mayor a menor" },
  { id: "rating", label: "Mejor calificadas" },
];

export function MenuSection() {
  const [burgers, setBurgers] = React.useState<Burger[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [active, setActive] = React.useState("todas");
  const [query, setQuery] = React.useState("");
  const [sort, setSort] = React.useState("destacadas");
  const [selected, setSelected] = React.useState<Burger | null>(null);
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/burgers", { cache: "no-store" });
        const data = await res.json();
        if (!cancelled && data.burgers) {
          setBurgers(data.burgers);
        }
      } catch (e) {
        console.error(e);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const filtered = React.useMemo(() => {
    let list = burgers;
    if (active !== "todas") list = list.filter((b) => b.category === active);
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (b) =>
          b.name.toLowerCase().includes(q) ||
          b.tagline.toLowerCase().includes(q) ||
          b.description.toLowerCase().includes(q) ||
          b.ingredients.some((i) => i.toLowerCase().includes(q))
      );
    }
    const sorted = [...list];
    if (sort === "precio-asc") sorted.sort((a, b) => a.price - b.price);
    else if (sort === "precio-desc") sorted.sort((a, b) => b.price - a.price);
    else if (sort === "rating") sorted.sort((a, b) => b.rating - a.rating);
    else sorted.sort((a, b) => Number(b.hero) - Number(a.hero) || Number(b.signature) - Number(a.signature));
    return sorted;
  }, [burgers, active, query, sort]);

  const openBurger = (b: Burger) => {
    setSelected(b);
    setOpen(true);
  };

  return (
    <section
      id="menu"
      className="relative scroll-mt-16 bg-background py-20 sm:py-28"
      aria-label="Menú de hamburguesas"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col gap-6 border-b border-border pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.25em] text-oro">
              <span className="font-mono tabular">02</span>
              <span className="inline-flex h-px w-10 bg-oro" />
              <span>El menú</span>
            </div>
            <h2 className="mt-4 font-display text-4xl font-light leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              Ocho burgers.
              <br />
              <span className="italic text-oro">Una sola obsesión.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-foreground/60">
            Cada pieza es una declaración. Hecha a leña, con producto mexicano de temporada y
            sin conservadores. Elige tu categoría, busca por ingrediente o déjate llevar.
          </p>
        </div>

        {/* Filters bar */}
        <div className="sticky top-16 z-30 -mx-4 mt-6 bg-background/85 px-4 py-3 backdrop-blur-xl sm:mx-0 sm:rounded-xl sm:px-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            {/* Categories */}
            <div className="flex flex-1 items-center gap-2 overflow-x-auto pb-1 lg:overflow-visible">
              {CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setActive(c.id)}
                  className={cn(
                    "shrink-0 rounded-full border px-4 py-1.5 text-sm font-medium transition-all",
                    active === c.id
                      ? "border-sangre bg-sangre text-amate shadow-blood"
                      : "border-border bg-background hover:border-oro/50 hover:text-oro"
                  )}
                >
                  {c.label}
                </button>
              ))}
            </div>

            {/* Search + sort */}
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground/40" />
                <Input
                  type="search"
                  placeholder="Buscar ingrediente..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="h-9 w-full rounded-full border-border bg-background pl-9 pr-4 text-sm sm:w-56"
                />
              </div>
              <div className="relative">
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  aria-label="Ordenar"
                  className="h-9 appearance-none rounded-full border border-border bg-background pl-9 pr-8 text-sm font-medium hover:border-oro/50 hover:text-oro focus:outline-none focus:ring-2 focus:ring-oro"
                >
                  {SORTS.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.label}
                    </option>
                  ))}
                </select>
                <SlidersHorizontal className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground/40" />
              </div>
            </div>
          </div>
        </div>

        {/* Grid */}
        {loading ? (
          <div className="grid grid-cols-1 gap-6 py-16 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="animate-pulse overflow-hidden rounded-2xl border border-border bg-card"
              >
                <div className="aspect-square bg-gradient-to-br from-carbon-soft to-humo" />
                <div className="space-y-3 p-5">
                  <div className="h-5 w-2/3 rounded bg-muted" />
                  <div className="h-3 w-1/2 rounded bg-muted" />
                  <div className="h-3 w-full rounded bg-muted" />
                  <div className="h-3 w-2/3 rounded bg-muted" />
                </div>
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <p className="font-serif text-2xl text-foreground/60">No encontramos esa burger.</p>
            <p className="mt-2 text-sm text-foreground/50">
              Prueba con otra categoría o término de búsqueda.
            </p>
            <Button
              variant="outline"
              className="mt-6 rounded-full"
              onClick={() => {
                setActive("todas");
                setQuery("");
              }}
            >
              Ver todo el menú
            </Button>
          </div>
        ) : (
          <>
            <div className="mt-2 flex items-center justify-between text-xs uppercase tracking-wider text-foreground/50">
              <span>
                <span className="font-semibold text-foreground tabular">{filtered.length}</span> piezas
              </span>
              <span className="hidden sm:block">Precios en MXN · IVA incluido</span>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filtered.map((b, i) => (
                <BurgerCard key={b.id} burger={b} index={i} onOpen={openBurger} />
              ))}
            </div>
          </>
        )}
      </div>

      <BurgerDetailDialog burger={selected} open={open} onOpenChange={setOpen} />
    </section>
  );
}
