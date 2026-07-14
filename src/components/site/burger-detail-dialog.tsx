"use client";

import * as React from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Flame, Star, X, Plus, Minus, ShoppingBag, Check } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/store/cart";
import { cn } from "@/lib/utils";
import { formatCurrency, spiceLabel, spiceDots, categoryLabel } from "@/lib/format";
import { toast } from "sonner";
import type { Burger } from "./burger-card";

const EXTRA_OPTIONS = [
  { id: "extra-queso", label: "Extra queso Oaxaca", price: 35 },
  { id: "extra-tocino", label: "Tocino de cerdo ibérico", price: 40 },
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

  React.useEffect(() => {
    if (open) {
      setQty(1);
      setExtras([]);
    }
  }, [open, burger?.id]);

  if (!burger) return null;

  const extrasTotal = extras.reduce(
    (sum, id) => sum + (EXTRA_OPTIONS.find((e) => e.id === id)?.price ?? 0),
    0
  );
  const total = (burger.price + extrasTotal) * qty;

  const toggleExtra = (id: string) => {
    setExtras((prev) => (prev.includes(id) ? prev.filter((e) => e !== id) : [...prev, id]));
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
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl overflow-hidden rounded-2xl border-border bg-background p-0 sm:max-w-4xl">
        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Image side */}
          <div className="relative aspect-square md:aspect-auto">
            <Image
              src={burger.image}
              alt={`Hamburguesa ${burger.name}`}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-carbon-deep/60 via-transparent to-transparent md:bg-gradient-to-r" />

            <div className="absolute left-4 top-4 flex flex-wrap gap-2">
              {burger.hero && (
                <span className="rounded-full bg-oro px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-carbon">
                  La de la casa
                </span>
              )}
              {burger.signature && (
                <span className="rounded-full bg-sangre px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amate">
                  De autor
                </span>
              )}
            </div>
          </div>

          {/* Content side */}
          <div className="flex max-h-[80vh] flex-col overflow-y-auto p-6 sm:p-8">
            <DialogHeader className="space-y-2">
              <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-oro">
                <span>{categoryLabel(burger.category)}</span>
                <span>·</span>
                <span>{burger.protein}</span>
              </div>
              <DialogTitle className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
                {burger.name}
              </DialogTitle>
              <DialogDescription className="text-base italic text-foreground/70">
                {burger.tagline}
              </DialogDescription>
            </DialogHeader>

            <p className="mt-4 text-sm leading-relaxed text-foreground/80">
              {burger.description}
            </p>

            {/* Spice + rating */}
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2 rounded-full bg-card px-3 py-1.5">
                <Flame className={cn("h-3.5 w-3.5", burger.spiceLevel > 0 ? "text-lava" : "text-foreground/30")} />
                <span className="text-xs font-medium">
                  {spiceLabel(burger.spiceLevel)} <span className="text-lava ml-1">{spiceDots(burger.spiceLevel)}</span>
                </span>
              </div>
              <div className="flex items-center gap-1.5 rounded-full bg-card px-3 py-1.5">
                <Star className="h-3.5 w-3.5 fill-oro text-oro" />
                <span className="text-xs font-semibold tabular">{burger.rating.toFixed(1)}</span>
                <span className="text-xs text-foreground/50">({burger.reviewCount})</span>
              </div>
            </div>

            {/* Ingredients */}
            <div className="mt-6">
              <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground/50">
                Ingredientes
              </h4>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {burger.ingredients.map((ing) => (
                  <Badge key={ing} variant="outline" className="rounded-full border-oro/30 bg-oro/5 text-foreground/80">
                    {ing}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Extras */}
            <div className="mt-6">
              <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground/50">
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
                        "flex w-full items-center justify-between rounded-lg border px-3 py-2.5 text-left transition-all",
                        checked
                          ? "border-oro bg-oro/10"
                          : "border-border bg-background hover:border-oro/40 hover:bg-oro/5"
                      )}
                    >
                      <span className="flex items-center gap-2.5">
                        <span
                          className={cn(
                            "flex h-4 w-4 items-center justify-center rounded border transition-all",
                            checked ? "border-oro bg-oro text-carbon" : "border-border"
                          )}
                        >
                          {checked && <Check className="h-3 w-3" strokeWidth={3} />}
                        </span>
                        <span className="text-sm">{opt.label}</span>
                      </span>
                      <span className="font-mono text-sm text-oro tabular">
                        +{formatCurrency(opt.price)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity + add */}
            <div className="mt-auto pt-6">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="Disminuir cantidad"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background hover:border-oro hover:text-oro"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-8 text-center font-mono text-lg font-semibold tabular">{qty}</span>
                  <button
                    onClick={() => setQty((q) => Math.min(20, q + 1))}
                    aria-label="Aumentar cantidad"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background hover:border-oro hover:text-oro"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
                <Button
                  onClick={handleAdd}
                  className="h-12 flex-1 rounded-full bg-sangre text-amate shadow-blood hover:bg-sangre-deep"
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
