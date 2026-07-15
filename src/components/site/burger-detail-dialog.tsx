"use client";

import * as React from "react";
import Image from "next/image";
import { Flame, Star, X, Plus, Minus, ShoppingBag, Check } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { formatCurrency, spiceLabel, spiceDots, categoryLabel } from "@/lib/format";
import { useCart } from "@/store/cart";
import { toast } from "sonner";
import { Sticker } from "./primitives";
import type { Burger } from "./burger-card";

const EXTRA_OPTIONS = [
  { id: "extra-queso", label: "Extra queso Oaxaca", price: 35 },
  { id: "extra-tocino", label: "Tocino ibérico", price: 40 },
  { id: "extra-huevo", label: "Huevo frito", price: 25 },
  { id: "extra-papas", label: "Papas a la francesa", price: 55 },
  { id: "extra-jalapeno", label: "Jalapeños tatemados", price: 20 },
  { id: "extra-aguacate", label: "Aguacate extra", price: 30 },
];

interface BurgerDetailDialogProps {
  burger: Burger | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function BurgerDetailDialog({ burger, open, onOpenChange }: BurgerDetailDialogProps) {
  const add = useCart((s) => s.add);
  const [qty, setQty] = React.useState(1);
  const [extras, setExtras] = React.useState<string[]>([]);

  if (!burger) return null;

  const extrasTotal = extras.reduce(
    (sum, id) => sum + (EXTRA_OPTIONS.find((e) => e.id === id)?.price ?? 0),
    0
  );
  const total = (burger.price + extrasTotal) * qty;

  const toggleExtra = (id: string) => {
    setExtras((prev) => (prev.includes(id) ? prev.filter((e) => e !== id) : [...prev, id]));
  };

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      setQty(1);
      setExtras([]);
    }
    onOpenChange(nextOpen);
  };

  const handleAdd = () => {
    add({
      burgerId: burger.id,
      slug: burger.slug,
      name: burger.name,
      price: burger.price + extrasTotal,
      image: burger.image,
      extras,
      quantity: qty,
    });
    toast.success(`${qty} × ${burger.name} añadida${qty > 1 ? "s" : ""}`, {
      description: formatCurrency(total),
    });
    handleOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="burger-detail-dialog max-h-[calc(100dvh-1rem)] max-w-4xl overflow-hidden rounded-3xl border-2 border-blood/20 bg-cream p-0 sm:max-w-4xl">
        <div className="burger-detail-layout grid grid-cols-1 md:grid-cols-2">
          {/* Image side */}
          <div className="burger-detail-image relative aspect-square bg-cream">
            <Image
              src={burger.image}
              alt={`Hamburguesa ${burger.name}`}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              style={{ mixBlendMode: "multiply" }}
            />
            <div className="absolute left-4 top-4 z-10">
              {burger.hero ? (
                <Sticker rotate={-7} variant="mustard-dark" className="text-xl">
                  LA DE LA CASA
                </Sticker>
              ) : burger.signature ? (
                <Sticker rotate={-7} variant="red" className="text-xl">
                  DE AUTOR
                </Sticker>
              ) : null}
            </div>
          </div>

          {/* Content side */}
          <div className="burger-detail-copy flex min-h-0 max-h-[80vh] flex-col overflow-y-auto p-6 sm:p-8">
            <DialogHeader className="space-y-2">
              <div className="flex items-center gap-2 text-xs uppercase tracking-wide text-mustard-dark">
                <span>{categoryLabel(burger.category)}</span>
                <span>·</span>
                <span>{burger.protein}</span>
              </div>
              <DialogTitle className="font-display text-5xl text-blood stroke-white-sm leading-none">
                {burger.name}
              </DialogTitle>
              <DialogDescription className="text-base italic text-ink/70">
                {burger.tagline}
              </DialogDescription>
            </DialogHeader>

            <p className="mt-4 text-body text-ink/85">{burger.description}</p>

            {/* Spice + rating */}
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2 rounded-full border-2 border-ink/15 bg-white/50 px-3 py-1.5">
                <Flame className={cn("h-4 w-4", burger.spiceLevel > 0 ? "text-blood" : "text-ink/30")} />
                <span className="text-sm">
                  {spiceLabel(burger.spiceLevel)} <span className="text-blood ml-1">{spiceDots(burger.spiceLevel)}</span>
                </span>
              </div>
              <div className="flex items-center gap-1.5 rounded-full border-2 border-ink/15 bg-white/50 px-3 py-1.5">
                <Star className="h-4 w-4 fill-mustard-dark text-mustard-dark" />
                <span className="font-mono text-sm font-bold">{burger.rating.toFixed(1)}</span>
                <span className="text-xs text-ink/50">({burger.reviewCount})</span>
              </div>
            </div>

            {/* Ingredients */}
            <div className="mt-6">
              <h4 className="text-xs font-bold uppercase tracking-wide text-ink/50">
                Ingredientes
              </h4>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {burger.ingredients.map((ing) => (
                  <span
                    key={ing}
                    className="rounded-full border border-blood/30 bg-blood/5 px-3 py-1 text-sm text-ink/80"
                  >
                    {ing}
                  </span>
                ))}
              </div>
            </div>

            {/* Extras */}
            <div className="mt-6">
              <h4 className="text-xs font-bold uppercase tracking-wide text-ink/50">
                Extras
              </h4>
              <div className="mt-2 space-y-1.5">
                {EXTRA_OPTIONS.map((opt) => {
                  const checked = extras.includes(opt.id);
                  return (
                    <button
                      key={opt.id}
                      onClick={() => toggleExtra(opt.id)}
                      className={cn(
                        "flex w-full items-center justify-between rounded-xl border-2 px-3 py-2.5 text-left transition-all",
                        checked
                          ? "border-blood bg-blood/10"
                          : "border-ink/15 bg-white/40 hover:border-blood/40"
                      )}
                    >
                      <span className="flex items-center gap-2.5">
                        <span
                          className={cn(
                            "flex h-5 w-5 items-center justify-center rounded border-2 transition-all",
                            checked ? "border-blood bg-blood text-cream" : "border-ink/30"
                          )}
                        >
                          {checked && <Check className="h-3 w-3" strokeWidth={3} />}
                        </span>
                        <span className="text-sm">{opt.label}</span>
                      </span>
                      <span className="font-mono text-sm font-bold text-blood">
                        +{formatCurrency(opt.price)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Nutrition info */}
            <div className="mt-6">
              <h4 className="text-xs font-bold uppercase tracking-wide text-ink/50">
                Información nutricional
              </h4>
              <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                <div className="rounded-xl border-2 border-ink/10 bg-cream/50 p-3 text-center">
                  <div className="font-mono text-lg font-bold text-blood">{burger.kcal}</div>
                  <div className="text-[10px] uppercase tracking-wide text-ink/50">kcal</div>
                </div>
                <div className="rounded-xl border-2 border-ink/10 bg-cream/50 p-3 text-center">
                  <div className="font-mono text-lg font-bold text-blood">{burger.weight}</div>
                  <div className="text-[10px] uppercase tracking-wide text-ink/50">gramos</div>
                </div>
                <div className="rounded-xl border-2 border-ink/10 bg-cream/50 p-3 text-center">
                  <div className="font-mono text-lg font-bold text-blood">
                    {Math.round(burger.kcal * 0.17)}
                  </div>
                  <div className="text-[10px] uppercase tracking-wide text-ink/50">proteína g</div>
                </div>
                <div className="rounded-xl border-2 border-ink/10 bg-cream/50 p-3 text-center">
                  <div className="font-mono text-lg font-bold text-blood">
                    {Math.round(burger.kcal * 0.45)}
                  </div>
                  <div className="text-[10px] uppercase tracking-wide text-ink/50">carbs g</div>
                </div>
              </div>
            </div>

            {/* Quantity + add */}
            <div className="mt-auto pt-6">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="Disminuir"
                    className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink/15 hover:border-blood hover:text-blood"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-8 text-center font-mono text-xl font-bold">{qty}</span>
                  <button
                    onClick={() => setQty((q) => Math.min(20, q + 1))}
                    aria-label="Aumentar"
                    className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink/15 hover:border-blood hover:text-blood"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
                <Button
                  onClick={handleAdd}
                  className="h-12 flex-1 rounded-full bg-blood text-cream hover:bg-ink"
                >
                  <ShoppingBag className="mr-2 h-4 w-4" />
                  Añadir · {formatCurrency(total)}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
