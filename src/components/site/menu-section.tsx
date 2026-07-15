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

function MenuCartoonBadge() {
  return (
    <svg viewBox="0 0 190 150" className="menu-cartoon-badge" aria-hidden="true">
      <path d="M50 117 C54 90 69 67 95 48 C121 67 136 90 140 117Z" fill="#f91814" stroke="#1b1b1b" strokeWidth="8" strokeLinejoin="round" />
      <path d="M73 49 C75 27 115 27 117 49" fill="#fff4d9" stroke="#1b1b1b" strokeWidth="8" strokeLinecap="round" />
      <ellipse cx="80" cy="91" rx="9" ry="12" fill="#fff" stroke="#1b1b1b" strokeWidth="5" />
      <ellipse cx="110" cy="91" rx="9" ry="12" fill="#fff" stroke="#1b1b1b" strokeWidth="5" />
      <path d="M83 111 Q95 123 107 111" fill="none" stroke="#1b1b1b" strokeWidth="6" strokeLinecap="round" />
      <path d="M50 93 C32 89 25 79 19 68 M140 93 C158 89 165 79 171 68" fill="none" stroke="#1b1b1b" strokeWidth="7" strokeLinecap="round" />
      <path d="M15 67 L25 50 L32 68 L48 57 L44 77Z M175 67 L165 50 L158 68 L142 57 L146 77Z" fill="#ffd750" stroke="#1b1b1b" strokeWidth="6" strokeLinejoin="round" />
    </svg>
  );
}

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
      className="menu-cartoon-section relative bg-red py-20 sm:py-28"
      style={{
        scrollMarginTop: "calc(var(--nav-bar-height, 5rem) + var(--promo-bar-height, 0px))",
      }}
      aria-label="Menú de hamburguesas"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="menu-comic-header mb-10 grid gap-5 lg:grid-cols-[minmax(0,1.55fr)_minmax(260px,.65fr)]">
          <div className="menu-title-card relative overflow-hidden">
            <div className="relative z-10 max-w-4xl">
              <div className="mb-4">
                <Sticker rotate={-5} variant="mustard-dark" className="text-xl sm:text-2xl">
                  EL MENÚ · 8 PERSONAJES
                </Sticker>
              </div>
              <h2 className="menu-comic-title font-display text-blood stroke-white-md">
                <Reveal delay={0.1}><span className="block">OCHO BURGERS.</span></Reveal>
                <Reveal delay={0.2}><span className="block">UNA OBSESIÓN.</span></Reveal>
              </h2>
            </div>
            <MenuCartoonBadge />
          </div>
          <div className="menu-copy-card">
            <span className="menu-copy-kicker">Orden de la casa</span>
            <p className="text-body text-ink/80">
              Cada pieza es una declaración hecha a leña, con producto mexicano de temporada y sin
              conservadores.
            </p>
            <div className="menu-copy-stamps" aria-label="Características del menú">
              <span>Carne Angus</span>
              <span>Hechas al fuego</span>
              <span>Producto local</span>
            </div>
          </div>
        </div>

        {/* Filters bar */}
        <div
          className="menu-filter-ticket sticky z-40 -mx-4 px-4 py-3 transition-[top] duration-200 ease-out motion-reduce:transition-none sm:mx-0 sm:rounded-2xl"
          style={{
            top: "var(--site-header-offset, calc(var(--nav-bar-height, 5rem) + var(--promo-bar-height, 0px)))",
          }}
        >
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div data-menu-categories className="flex flex-1 items-center gap-2 overflow-x-auto pb-1">
              {CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setActive(c.id)}
                  className={cn(
                    "shrink-0 rounded-full border-2 px-4 py-1.5 text-sm font-bold uppercase transition-all",
                    active === c.id
                      ? "border-ink bg-mustard text-ink"
                      : "border-ink/25 bg-cream text-ink hover:border-ink"
                  )}
                >
                  {c.label}
                </button>
              ))}
            </div>
            <div data-menu-controls className="grid min-w-0 grid-cols-2 items-center gap-2">
              <div className="relative min-w-0">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/50" />
                <Input
                  type="search"
                  placeholder="Buscar..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="h-11 w-full rounded-full border-2 border-ink/30 bg-cream pl-9 pr-4 text-sm text-ink placeholder:text-ink/45 sm:w-48"
                />
              </div>
              <div className="relative min-w-0">
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  aria-label="Ordenar"
                  className="h-11 w-full min-w-0 appearance-none rounded-full border-2 border-ink/30 bg-cream pl-9 pr-8 text-sm font-bold text-ink focus:outline-none"
                >
                  {SORTS.map((s) => (
                    <option key={s.id} value={s.id} className="text-ink">
                      {s.label}
                    </option>
                  ))}
                </select>
                <SlidersHorizontal className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/50" />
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
            <div className="burger-menu-grid relative z-0 mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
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
