"use client";

import * as React from "react";
import Image from "next/image";
import { Flame, Star, Plus } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { formatCurrency, spiceDots } from "@/lib/format";
import { useCart } from "@/store/cart";
import { toast } from "sonner";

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
  const [imgLoaded, setImgLoaded] = React.useState(false);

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
    toast.success(`${burger.name} añadida al carrito`, {
      description: formatCurrency(burger.price),
    });
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.06, 0.4) }}
      onClick={() => onOpen(burger)}
      className="group relative cursor-pointer overflow-hidden rounded-2xl border border-border bg-card transition-all duration-500 hover:border-oro/50 hover:shadow-warm-lg"
    >
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-carbon">
        {!imgLoaded && (
          <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-carbon-soft to-humo" />
        )}
        <Image
          src={burger.image}
          alt={`Hamburguesa ${burger.name} — ${burger.tagline}`}
          fill
          className={cn(
            "object-cover transition-all duration-700 group-hover:scale-105",
            imgLoaded ? "opacity-100" : "opacity-0"
          )}
          onLoad={() => setImgLoaded(true)}
          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 28vw"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-carbon-deep/70 via-transparent to-transparent" />

        {/* Top badges */}
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {burger.hero && (
            <span className="rounded-full bg-oro px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-carbon shadow-sm">
              La de la casa
            </span>
          )}
          {burger.signature && !burger.hero && (
            <span className="rounded-full bg-sangre px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-amate shadow-sm">
              De autor
            </span>
          )}
          {burger.spiceLevel > 0 && (
            <span className="flex items-center gap-1 rounded-full bg-background/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-lava backdrop-blur">
              <Flame className="h-2.5 w-2.5" />
              {spiceDots(burger.spiceLevel)}
            </span>
          )}
        </div>

        {/* Rating */}
        <div className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-background/90 px-2 py-1 backdrop-blur">
          <Star className="h-3 w-3 fill-oro text-oro" />
          <span className="text-[11px] font-semibold tabular text-foreground">
            {burger.rating.toFixed(1)}
          </span>
        </div>

        {/* Quick add */}
        <button
          onClick={handleQuickAdd}
          aria-label={`Añadir ${burger.name} al carrito`}
          className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-sangre text-amate opacity-0 shadow-blood transition-all duration-300 group-hover:opacity-100 hover:scale-110 hover:bg-sangre-deep focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-oro"
        >
          <Plus className="h-5 w-5" strokeWidth={2.5} />
        </button>
      </div>

      {/* Body */}
      <div className="p-5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-serif text-xl font-semibold leading-tight tracking-tight">
            {burger.name}
          </h3>
          <span className="font-mono text-lg font-semibold text-oro tabular">
            {formatCurrency(burger.price)}
          </span>
        </div>
        <p className="mt-1 text-sm italic text-foreground/60">{burger.tagline}</p>
        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-foreground/70">
          {burger.description}
        </p>

        {/* Meta */}
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] uppercase tracking-wider text-foreground/50">
          <span>{burger.protein}</span>
          <span className="text-border">·</span>
          <span className="tabular">{burger.kcal} kcal</span>
          <span className="text-border">·</span>
          <span className="tabular">{burger.weight} g</span>
        </div>
      </div>
    </motion.article>
  );
}
