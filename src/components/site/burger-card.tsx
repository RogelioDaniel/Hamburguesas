"use client";

import * as React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { formatCurrency, spiceDots } from "@/lib/format";
import { useCart } from "@/store/cart";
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
      onClick={() => onOpen(burger)}
      className="group relative cursor-pointer bg-cream"
      style={{ transform: `rotate(${tilt}deg)` }}
    >
      {/* Image with cutout multiply effect */}
      <div className="relative aspect-square overflow-hidden bg-cream">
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
        <div className="absolute right-2 top-2 z-10">
          <Sticker rotate={7} variant="red" className="text-sm">
            {spiceDots(burger.spiceLevel)}
          </Sticker>
        </div>
      )}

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

        {/* Quick add */}
        <button
          onClick={handleQuickAdd}
          aria-label={`Añadir ${burger.name}`}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-blood py-2 text-sm font-bold uppercase text-cream transition-all hover:bg-ink active:scale-95"
        >
          + Añadir
        </button>
      </div>
    </motion.article>
  );
}
