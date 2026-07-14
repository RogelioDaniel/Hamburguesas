"use client";

import * as React from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { BurgerCard, type Burger } from "./burger-card";
import { BurgerDetailDialog } from "./burger-detail-dialog";
import { Sticker } from "./primitives";
import { Reveal } from "./reveal";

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
        if (!cancelled && data.burgers) setBurgers(data.burgers);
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
      className="relative scroll-mt-20 bg-red py-24 sm:py-32"
      aria-label="Menú de hamburguesas"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col gap-6 pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-4">
              <Sticker rotate={-7} variant="mustard" className="text-2xl sm:text-3xl">
                EL MENÚ
              </Sticker>
            </div>
            <h2 className="font-display text-cream stroke-white-md h-section">
              <Reveal delay={0.1}><span className="block">OCHO BURGERS.</span></Reveal>
              <Reveal delay={0.2}><span className="block">UNA OBSESIÓN.</span></Reveal>
            </h2>
          </div>
          <p className="max-w-md text-body text-cream/85">
            Cada pieza es una declaración. Hecha a leña, con producto mexicano de temporada y sin
            conservadores.
          </p>
        </div>

        {/* Filters bar */}
        <div className="sticky top-20 z-30 -mx-4 bg-red/95 px-4 py-3 backdrop-blur sm:mx-0 sm:rounded-2xl">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-1 items-center gap-2 overflow-x-auto pb-1">
              {CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setActive(c.id)}
                  className={cn(
                    "shrink-0 rounded-full border-2 px-4 py-1.5 text-sm font-bold uppercase transition-all",
                    active === c.id
                      ? "border-cream bg-cream text-blood"
                      : "border-cream/40 text-cream hover:border-cream"
                  )}
                >
                  {c.label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-cream/50" />
                <Input
                  type="search"
                  placeholder="Buscar..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="h-9 w-full rounded-full border-2 border-cream/40 bg-transparent pl-9 pr-4 text-sm text-cream placeholder:text-cream/50 sm:w-48"
                />
              </div>
              <div className="relative">
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  aria-label="Ordenar"
                  className="h-9 appearance-none rounded-full border-2 border-cream/40 bg-transparent pl-9 pr-8 text-sm font-bold text-cream focus:outline-none"
                >
                  {SORTS.map((s) => (
                    <option key={s.id} value={s.id} className="text-ink">
                      {s.label}
                    </option>
                  ))}
                </select>
                <SlidersHorizontal className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-cream/50" />
              </div>
            </div>
          </div>
        </div>

        {/* Grid */}
        {loading ? (
          <div className="grid grid-cols-1 gap-6 py-16 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="aspect-square animate-pulse rounded-2xl bg-cream/20" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <p className="font-display text-4xl text-cream">No encontramos esa burger.</p>
            <button
              onClick={() => {
                setActive("todas");
                setQuery("");
              }}
              className="mt-6 rounded-full bg-cream px-6 py-2 font-bold uppercase text-blood"
            >
              Ver todo
            </button>
          </div>
        ) : (
          <>
            <div className="mt-4 flex items-center justify-between text-xs uppercase text-cream/70">
              <span>
                <span className="font-bold text-cream">{filtered.length}</span> piezas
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
