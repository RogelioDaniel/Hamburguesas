"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Beef,
  Check,
  ChevronRight,
  Droplets,
  Milk,
  RotateCcw,
  ShoppingCart,
  Sprout,
  Wheat,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/store/cart";
import { toast } from "sonner";
import { Sticker } from "./primitives";
import { cn } from "@/lib/utils";
import { formatCurrency } from "@/lib/format";

interface Layer {
  id: string;
  label: string;
  price: number;
  category: "pan" | "carne" | "queso" | "topping" | "salsa";
}

const LAYERS: Layer[] = [
  // Pan
  { id: "pan-brioche", label: "Pan brioche", price: 0, category: "pan" },
  { id: "pan-negro", label: "Pan de tinta (La Negra)", price: 25, category: "pan" },
  { id: "pan-levadura", label: "Pan de masa madre", price: 15, category: "pan" },
  // Carne
  { id: "carne-angus", label: "Res Angus 180g", price: 0, category: "carne" },
  { id: "carne-doble", label: "Doble Angus 360g", price: 60, category: "carne" },
  { id: "pollo", label: "Pollo grillado", price: -20, category: "carne" },
  { id: "frijol", label: "Frijol y elote (veg)", price: -30, category: "carne" },
  // Queso
  { id: "queso-oaxaca", label: "Queso Oaxaca", price: 0, category: "queso" },
  { id: "queso-cheddar", label: "Cheddar añejado", price: 10, category: "queso" },
  { id: "queso-manchego", label: "Manchego fundido", price: 20, category: "queso" },
  { id: "queso-fresco", label: "Queso fresco", price: 5, category: "queso" },
  // Toppings
  { id: "aguacate", label: "Aguacate hass", price: 30, category: "topping" },
  { id: "chile-ancho", label: "Glaseado de chile ancho", price: 15, category: "topping" },
  { id: "huitlacoche", label: "Huitlacoche", price: 35, category: "topping" },
  { id: "chapulines", label: "Chapulines tatemados", price: 25, category: "topping" },
  { id: "ceballa", label: "Cebolla caramelizada", price: 10, category: "topping" },
  { id: "jalapeno", label: "Jalapeño tatemado", price: 12, category: "topping" },
  { id: "cilantro", label: "Cilantro fresco", price: 5, category: "topping" },
  // Salsas
  { id: "salsa-ancho", label: "Salsa de chile ancho", price: 0, category: "salsa" },
  { id: "salsa-habanero", label: "Mayonesa de habanero", price: 15, category: "salsa" },
  { id: "salsa-mole", label: "Mole negro", price: 25, category: "salsa" },
  { id: "salsa-tomatillo", label: "Salsa de tomatillo", price: 10, category: "salsa" },
  { id: "salsa-ajo", label: "Alioli de ajo negro", price: 18, category: "salsa" },
];

const CATEGORIES = [
  { id: "pan", label: "Pan", Icon: Wheat },
  { id: "carne", label: "Carne", Icon: Beef },
  { id: "queso", label: "Queso", Icon: Milk },
  { id: "topping", label: "Toppings", Icon: Sprout },
  { id: "salsa", label: "Salsas", Icon: Droplets },
] as const;

type Category = (typeof CATEGORIES)[number]["id"];
type SingleCategory = "pan" | "carne" | "queso";

interface Selection {
  pan: string;
  carne: string;
  queso: string;
  toppings: string[];
  salsas: string[];
}

function LayerIcon({ category }: { category: Category }) {
  const Icon = CATEGORIES.find((item) => item.id === category)?.Icon ?? Sprout;
  return <Icon className="h-4 w-4" aria-hidden="true" />;
}

const BASE_PRICE = 159;

export function ComboBuilder() {
  const [activeCat, setActiveCat] = React.useState<Category>("pan");
  const [selected, setSelected] = React.useState<Selection>({
    pan: "pan-brioche",
    carne: "carne-angus",
    queso: "queso-oaxaca",
    toppings: [],
    salsas: ["salsa-ancho"],
  });
  const add = useCart((s) => s.add);

  const toggleTopping = (id: string) => {
    setSelected((prev) => {
      const toppings = prev.toppings.includes(id)
        ? prev.toppings.filter((topping) => topping !== id)
        : [...prev.toppings, id];
      return { ...prev, toppings };
    });
  };

  const toggleSalsa = (id: string) => {
    setSelected((prev) => {
      const salsas = prev.salsas.includes(id)
        ? prev.salsas.filter((salsa) => salsa !== id)
        : [...prev.salsas, id];
      return { ...prev, salsas };
    });
  };

  const selectSingle = (cat: SingleCategory, id: string) => {
    setSelected((prev) => ({ ...prev, [cat]: id }));
  };

  const calculateTotal = () => {
    const selectedIds = [
      selected.pan,
      selected.carne,
      selected.queso,
      ...selected.toppings,
      ...selected.salsas,
    ];
    const total = selectedIds.reduce((sum, id) => {
      const layer = LAYERS.find((candidate) => candidate.id === id);
      return sum + (layer?.price ?? 0);
    }, BASE_PRICE);
    return Math.max(total, 0);
  };

  const total = calculateTotal();

  const handleReset = () => {
    setSelected({
      pan: "pan-brioche",
      carne: "carne-angus",
      queso: "queso-oaxaca",
      toppings: [],
      salsas: ["salsa-ancho"],
    });
    toast.success("Burger reseteada");
  };

  const handleAdd = () => {
    const selectedIds = [
      selected.pan,
      selected.carne,
      selected.queso,
      ...selected.toppings,
      ...selected.salsas,
    ];
    const names = selectedIds.flatMap((id) => {
      const layer = LAYERS.find((candidate) => candidate.id === id);
      return layer ? [layer.label] : [];
    });
    add({
      burgerId: `custom-${Date.now()}`,
      slug: "custom-burger",
      name: "Mi Burger Custom",
      price: total,
      image: "/images/burger-toreada.png",
      extras: names,
      customRecipe: {
        pan: selected.pan,
        carne: selected.carne,
        queso: selected.queso,
        toppings: [...selected.toppings],
        salsas: [...selected.salsas],
      },
    });
    toast.success("Tu burger custom añadida", {
      description: formatCurrency(total),
    });
  };

  const getCurrentLayers = () => {
    const layers: Layer[] = [];
    (["pan", "carne", "queso"] as SingleCategory[]).forEach((cat) => {
      const id = selected[cat];
      const layer = LAYERS.find((l) => l.id === id);
      if (layer) layers.push(layer);
    });
    selected.toppings.forEach((id) => {
      const layer = LAYERS.find((l) => l.id === id);
      if (layer) layers.push(layer);
    });
    selected.salsas.forEach((id) => {
      const layer = LAYERS.find((l) => l.id === id);
      if (layer) layers.push(layer);
    });
    return layers.reverse(); // stack from bottom up
  };

  const currentLayers = getCurrentLayers();
  const filteredLayers = LAYERS.filter((l) => l.category === activeCat);

  return (
    <section
      id="combo-builder"
      className="combo-builder-section relative scroll-mt-20 overflow-hidden bg-cream py-24 sm:py-32"
      aria-label="Arma tu burger"
    >
      <div className="combo-builder-shell mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="combo-builder-header flex flex-col gap-6 pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="combo-builder-sticker mb-4">
              <Sticker rotate={-7} variant="red" className="text-2xl sm:text-3xl">
                ARMA LA TUYA
              </Sticker>
            </div>
            <h2 className="combo-builder-title font-display text-blood stroke-white-md h-section">
              <span className="block">TU BURGER,</span>
              <span className="block text-mustard-dark">TUS REGLAS.</span>
            </h2>
          </div>
          <p className="combo-builder-intro max-w-md text-body-lg text-ink/80">
            Elige pan, carne, queso, toppings y salsas. Base $159. Cada capa suma sabor (y precio).
          </p>
        </div>

        <div className="combo-builder-workbench grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: visual burger stack */}
          <div className="combo-builder-preview-column lg:col-span-5">
            <div className="combo-builder-preview sticky top-24 rounded-3xl border-2 border-ink/15 bg-white/40 p-6 backdrop-blur">
              <div className="combo-builder-preview-heading mb-4 flex items-center justify-between">
                <h3 className="font-display text-2xl text-blood">Tu burger</h3>
                <button
                  onClick={handleReset}
                  className="combo-builder-reset flex min-h-11 items-center gap-1 rounded-full border-2 border-ink/20 px-3 py-1.5 text-xs font-bold uppercase text-ink/70 transition-all hover:border-blood hover:text-blood"
                >
                  <RotateCcw className="h-3 w-3" />
                  Reset
                </button>
              </div>

              {/* Visual stack */}
              <div className="combo-builder-stack flex min-h-[320px] flex-col-reverse items-center justify-start gap-1 rounded-2xl bg-cream/60 p-6">
                <AnimatePresence mode="popLayout">
                  {/* Bottom bun (always) */}
                  <motion.div
                    layout
                    className="combo-builder-bottom-bun flex h-8 w-48 items-center justify-center rounded-b-[50%] rounded-t-md bg-[#D4A574] shadow-inner"
                  >
                    <span className="text-[10px] font-bold uppercase text-ink/50">Pan inferior</span>
                  </motion.div>
                  {currentLayers.map((layer) => (
                    <motion.div
                      key={layer.id}
                      layout
                      initial={{ opacity: 0, scale: 0.8, y: -20 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.8, y: 20 }}
                      transition={{ type: "spring", stiffness: 300, damping: 25 }}
                      data-layer-category={layer.category}
                      className={cn(
                        "combo-builder-layer flex items-center justify-center gap-2 rounded-full border-2 px-4 py-1.5 text-sm font-bold",
                        layer.category === "pan" && "w-52 bg-[#D4A574] border-[#B8895A] text-ink",
                        layer.category === "carne" && "w-48 bg-[#8B4513] border-[#6B3410] text-cream",
                        layer.category === "queso" && "w-44 bg-[#FFD700] border-[#DAA520] text-ink",
                        layer.category === "topping" && "w-40 bg-[#5A6B2C] border-[#3D4A1C] text-cream",
                        layer.category === "salsa" && "w-36 bg-[#C2410C] border-[#9A330A] text-cream"
                      )}
                    >
                      <LayerIcon category={layer.category} />
                      <span className="truncate">{layer.label}</span>
                      {layer.price > 0 && (
                        <span className="ml-auto text-xs opacity-70">+{layer.price}</span>
                      )}
                    </motion.div>
                  ))}
                  {/* Top bun (always) */}
                  <motion.div
                    layout
                    className="combo-builder-top-bun flex h-12 w-52 items-end justify-center rounded-t-[50%] rounded-b-md bg-[#D4A574] pb-2 shadow-inner"
                  >
                    <span className="text-[10px] font-bold uppercase text-ink/50">Pan superior</span>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Total + add */}
              <div className="combo-builder-summary mt-4 flex items-center justify-between rounded-2xl bg-blood/10 p-4">
                <div>
                  <div className="text-xs uppercase tracking-wide text-ink/60">Total</div>
                  <div className="font-mono text-3xl font-bold text-blood">{formatCurrency(total)}</div>
                </div>
                <Button
                  onClick={handleAdd}
                  className="combo-builder-add h-12 min-w-11 rounded-full bg-blood text-cream hover:bg-ink"
                >
                  <ShoppingCart className="mr-2 h-4 w-4" />
                  Añadir
                </Button>
              </div>
              <p className="combo-builder-layer-count mt-2 text-center text-xs text-ink/50">
                Base ${BASE_PRICE} · {currentLayers.length} capas
              </p>
            </div>
          </div>

          {/* Right: category tabs + options */}
          <div className="combo-builder-controls min-h-0 lg:col-span-7">
            {/* Category tabs */}
            <div className="combo-builder-tabs mb-6 flex flex-wrap gap-2" role="tablist" aria-label="Categorías de ingredientes">
              {CATEGORIES.map((cat) => {
                const Icon = cat.Icon;
                return (
                  <button
                    key={cat.id}
                    id={`builder-tab-${cat.id}`}
                    onClick={() => setActiveCat(cat.id)}
                    role="tab"
                    aria-selected={activeCat === cat.id}
                    aria-controls="builder-options"
                    className={cn(
                      "flex min-h-11 items-center gap-2 rounded-full border-2 px-4 py-2 text-sm font-bold uppercase transition-all",
                      activeCat === cat.id
                        ? "border-blood bg-blood text-cream"
                        : "border-ink/20 text-ink hover:border-blood hover:text-blood"
                    )}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    {cat.label}
                  </button>
                );
              })}
            </div>

            {/* Options grid */}
            <div
              id="builder-options"
              className="combo-builder-options grid grid-cols-1 gap-3 sm:grid-cols-2"
              role="tabpanel"
              aria-labelledby={`builder-tab-${activeCat}`}
            >
              {filteredLayers.map((layer) => {
                const isSelected =
                  layer.category === "topping"
                    ? selected.toppings.includes(layer.id)
                    : layer.category === "salsa"
                    ? selected.salsas.includes(layer.id)
                    : selected[layer.category] === layer.id;

                const isMulti = layer.category === "topping" || layer.category === "salsa";

                return (
                  <motion.button
                    key={layer.id}
                    layout
                    onClick={() => {
                      if (isMulti) {
                        if (layer.category === "topping") toggleTopping(layer.id);
                        else toggleSalsa(layer.id);
                      } else if (
                        layer.category === "pan" ||
                        layer.category === "carne" ||
                        layer.category === "queso"
                      ) {
                        selectSingle(layer.category, layer.id);
                      }
                    }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={cn(
                      "combo-builder-option flex min-h-11 items-center justify-between rounded-xl border-2 p-4 text-left transition-all",
                      isSelected
                        ? "border-blood bg-blood/10"
                        : "border-ink/15 bg-white/40 hover:border-blood/40"
                    )}
                  >
                    <span className="flex items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-cream text-blood">
                        <LayerIcon category={layer.category} />
                      </span>
                      <div>
                        <div className="font-bold text-ink">{layer.label}</div>
                        {isMulti && (
                          <div className="text-[10px] uppercase tracking-wide text-ink/50">
                            {isSelected ? "Seleccionado" : "Multi-selección"}
                          </div>
                        )}
                      </div>
                    </span>
                    <span className="flex items-center gap-2">
                      {layer.price === 0 ? (
                        <span className="text-xs font-bold uppercase text-mustard-dark">Incluido</span>
                      ) : layer.price > 0 ? (
                        <span className="font-mono text-sm font-bold text-blood">
                          +{layer.price}
                        </span>
                      ) : (
                        <span className="font-mono text-sm font-bold text-cilantro">
                          {layer.price}
                        </span>
                      )}
                      <span
                        className={cn(
                          "flex h-5 w-5 items-center justify-center rounded-full border-2 transition-all",
                          isSelected ? "border-blood bg-blood text-cream" : "border-ink/30"
                        )}
                      >
                        {isSelected && <Check className="h-3 w-3" strokeWidth={3} />}
                      </span>
                    </span>
                  </motion.button>
                );
              })}
            </div>

            {/* Hint */}
            <div className="combo-builder-hint mt-6 flex items-start gap-3 rounded-2xl bg-mustard/20 p-4">
              <ChevronRight className="mt-0.5 h-5 w-5 shrink-0 text-mustard-dark" />
              <p className="text-sm text-ink/70">
                {activeCat === "topping" || activeCat === "salsa"
                  ? "Puedes seleccionar múltiples opciones. Mezcla sabores con libertad."
                  : "Elige una opción. Cada cambio actualiza tu burger al instante."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
