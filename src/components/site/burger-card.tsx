"use client";

import * as React from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Flame, Plus, Eye } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatCurrency, spiceDots } from "@/lib/format";
import { useCart } from "@/store/cart";
import { useFavorites } from "@/store/favorites";
import { toast } from "sonner";
import { Sticker } from "./primitives";

export interface Burger {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  category: string;
  protein: string;
  spiceLevel: number;
  kcal: number;
  weight: number;
  hero: boolean;
  signature: boolean;
  available: boolean;
  image: string;
  tags: string[];
  ingredients: string[];
  rating: number;
  reviewCount: number;
}

interface BurgerCardProps {
  burger: Burger;
  index: number;
  onOpen: (b: Burger) => void;
}

export function BurgerCard({ burger, index, onOpen }: BurgerCardProps) {
  const add = useCart((s) => s.add);
  const favIds = useFavorites((s) => s.ids);
  const toggleFav = useFavorites((s) => s.toggle);
  const isFav = favIds.includes(burger.id);
  const [imgLoaded, setImgLoaded] = React.useState(false);
  const [addBurst, setAddBurst] = React.useState(0);
  const addResetRef = React.useRef<number | null>(null);

  React.useEffect(
    () => () => {
      if (addResetRef.current) window.clearTimeout(addResetRef.current);
    },
    []
  );

  const handleFav = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleFav(burger.id);
    toast.success(
      isFav ? `${burger.name} quitada de favoritos` : `${burger.name} añadida a favoritos`,
      { description: isFav ? undefined : "Encuéntrala con el corazón ♥" }
    );
  };

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    add({
      burgerId: burger.id,
      slug: burger.slug,
      name: burger.name,
      price: burger.price,
      image: burger.image,
      extras: [],
    });
    setAddBurst((value) => value + 1);
    if (addResetRef.current) window.clearTimeout(addResetRef.current);
    addResetRef.current = window.setTimeout(() => setAddBurst(0), 680);
    toast.success(`${burger.name} añadida`, {
      description: formatCurrency(burger.price),
    });
  };

  // alternate tilt for sticker-book feel
  const tilt = index % 4 === 0 ? -2 : index % 4 === 1 ? 2 : index % 4 === 2 ? -1.5 : 1.5;

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.3) }}
      whileHover={{ scale: 1.04, rotate: 0 }}
      className="group relative cursor-pointer bg-cream rounded-2xl transition-shadow duration-300 hover:shadow-[0_12px_40px_rgba(27,27,27,0.12)]"
      data-tilt={tilt}
      onClick={() => onOpen(burger)}
    >
      {/* Image with cutout multiply effect */}
      <div className="relative aspect-square overflow-hidden bg-cream transition-transform duration-500 group-hover:scale-[1.02]">
        {!imgLoaded && (
          <div className="absolute inset-0 animate-pulse bg-mustard/20" />
        )}
        <Image
          src={burger.image}
          alt={`Hamburguesa ${burger.name}`}
          fill
          className={cn(
            "object-cover transition-transform duration-500 group-hover:scale-105",
            imgLoaded ? "opacity-100" : "opacity-0"
          )}
          onLoad={() => setImgLoaded(true)}
          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 28vw"
          style={{ mixBlendMode: "multiply" }}
        />

        {/* The grill answers the user's hover: three sear marks, then stillness. */}
        <div
          className="pointer-events-none absolute inset-0 z-10 flex rotate-[-12deg] items-center justify-center gap-5 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
          aria-hidden="true"
        >
          {[0, 1, 2].map((mark) => (
            <span
              key={mark}
              className="h-[48%] w-2 scale-y-[.72] rounded-full bg-burgundy/55 shadow-[0_0_12px_rgba(76,0,22,0.22)] transition-transform duration-300 group-hover:scale-y-100"
            />
          ))}
        </div>
      </div>

      {/* Sticker badges */}
      <div className="absolute left-2 top-2 z-10">
        {burger.hero ? (
          <Sticker rotate={-7} variant="mustard-dark" className="text-base">
            LA DE LA CASA
          </Sticker>
        ) : burger.signature ? (
          <Sticker rotate={-7} variant="red" className="text-base">
            DE AUTOR
          </Sticker>
        ) : null}
      </div>

      {/* Spice sticker */}
      {burger.spiceLevel > 0 && (
        <div className="absolute bottom-2 right-2 z-10">
          <Sticker rotate={7} variant="red" className="text-sm">
            {spiceDots(burger.spiceLevel)}
          </Sticker>
        </div>
      )}

      {/* Favorite button */}
      <button
        type="button"
        data-no-open
        onClick={handleFav}
        aria-label={isFav ? `Quitar ${burger.name} de favoritos` : `Añadir ${burger.name} a favoritos`}
        aria-pressed={isFav}
        className="absolute right-2 top-2 z-40 flex h-9 w-9 items-center justify-center rounded-full bg-cream/90 backdrop-blur transition-all hover:scale-110 active:scale-90"
      >
        <Heart
          className={cn(
            "h-4 w-4 transition-all",
            isFav ? "fill-blood text-blood scale-110" : "text-ink/50"
          )}
        />
      </button>

      {/* Body */}
      <div className="px-2 pt-3 pb-4">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="font-display text-2xl text-blood stroke-white-sm leading-none">
            {burger.name}
          </h3>
          <span className="font-mono text-lg font-bold text-ink">
            {formatCurrency(burger.price)}
          </span>
        </div>
        <p className="mt-1 text-sm italic text-ink/60">{burger.tagline}</p>

        {/* Meta */}
        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs uppercase text-ink/50">
          <span>{burger.protein}</span>
          <span>·</span>
          <span className="font-mono">{burger.kcal} kcal</span>
          <span>·</span>
          <span className="font-mono">{burger.weight} g</span>
        </div>

        {/* Actions */}
        <div className="relative z-30 mt-3 flex gap-2">
          <button
            type="button"
            data-no-open
            onClick={handleQuickAdd}
            aria-label={`Añadir ${burger.name} al carrito`}
            className="relative flex min-h-11 flex-1 items-center justify-center gap-1 overflow-visible rounded-full bg-blood py-2 text-sm font-bold uppercase text-cream transition-all hover:bg-ink hover:scale-[1.02] active:scale-95"
          >
            <AnimatePresence>
              {addBurst > 0 && (
                <motion.span
                  key={addBurst}
                  className="pointer-events-none absolute left-1/2 top-1/2 -z-10"
                  aria-hidden="true"
                  initial={{ opacity: 1 }}
                  animate={{ opacity: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.62 }}
                >
                  {[
                    [-58, -22, 10],
                    [-44, 24, 7],
                    [-12, 34, 9],
                    [24, 31, 6],
                    [50, 18, 10],
                    [58, -18, 7],
                    [18, -33, 8],
                    [-24, -35, 6],
                  ].map(([x, y, size], index) => (
                    <motion.i
                      key={index}
                      className="absolute block rounded-full bg-blood"
                      style={{ width: size, height: size }}
                      initial={{ x: 0, y: 0, scale: 0 }}
                      animate={{ x, y, scale: [0, 1.15, 0.55] }}
                      transition={{ duration: 0.55, ease: "easeOut" }}
                    />
                  ))}
                </motion.span>
              )}
            </AnimatePresence>
            {addBurst > 0 ? (
              <Flame className="h-4 w-4" strokeWidth={2.5} />
            ) : (
              <Plus className="h-4 w-4" strokeWidth={2.5} />
            )}
            {addBurst > 0 ? "¡A la bolsa!" : "Añadir"}
          </button>
          <button
            type="button"
            onClick={() => onOpen(burger)}
            aria-label={`Ver detalles de ${burger.name}`}
            className="flex items-center justify-center rounded-full border-2 border-ink/20 px-3 py-2 text-sm font-bold uppercase text-ink transition-all hover:border-blood hover:text-blood active:scale-95"
          >
            <Eye className="h-4 w-4" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
