"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CustomBurgerRecipe } from "@/lib/order-pricing";

export interface CartItem {
  id: string; // unique line id
  burgerId: string;
  slug: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  extras: string[];
  /** Canonical option IDs. The API recalculates custom burger pricing from this recipe. */
  customRecipe?: CustomBurgerRecipe;
}

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
  add: (item: Omit<CartItem, "id" | "quantity"> & { quantity?: number }) => void;
  remove: (id: string) => void;
  updateQty: (id: string, qty: number) => void;
  clear: () => void;
  total: () => number;
  count: () => number;
}

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
      toggle: () => set((s) => ({ isOpen: !s.isOpen })),
      add: (item) =>
        set((state) => {
          const qty = item.quantity ?? 1;
          const existing = state.items.find(
            (i) => i.burgerId === item.burgerId && JSON.stringify(i.extras) === JSON.stringify(item.extras)
          );
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.id === existing.id ? { ...i, quantity: i.quantity + qty } : i
              ),
              isOpen: true,
            };
          }
          const id = `${item.burgerId}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
          return {
            items: [...state.items, { ...item, id, quantity: qty }],
            isOpen: true,
          };
        }),
      remove: (id) => set((s) => ({ items: s.items.filter((i) => i.id !== id) })),
      updateQty: (id, qty) =>
        set((s) => ({
          items:
            qty <= 0
              ? s.items.filter((i) => i.id !== id)
              : s.items.map((i) => (i.id === id ? { ...i, quantity: qty } : i)),
        })),
      clear: () => set({ items: [] }),
      total: () => get().items.reduce((sum, i) => sum + i.price * i.quantity, 0),
      count: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
    }),
    { name: "carne-viva-cart" }
  )
);
