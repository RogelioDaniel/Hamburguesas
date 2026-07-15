export interface CustomBurgerRecipe {
  pan: string;
  carne: string;
  queso: string;
  toppings: string[];
  salsas: string[];
}

interface PricedOption {
  id: string;
  label: string;
  price: number;
  category: "pan" | "carne" | "queso" | "topping" | "salsa" | "extra";
}

export const CUSTOM_BURGER_BASE_PRICE = 159;
export const DELIVERY_FEE = 35;

export const CUSTOM_BURGER_OPTIONS: readonly PricedOption[] = [
  { id: "pan-brioche", label: "Pan brioche", price: 0, category: "pan" },
  { id: "pan-negro", label: "Pan de tinta (La Negra)", price: 25, category: "pan" },
  { id: "pan-levadura", label: "Pan de masa madre", price: 15, category: "pan" },
  { id: "carne-angus", label: "Res Angus 180g", price: 0, category: "carne" },
  { id: "carne-doble", label: "Doble Angus 360g", price: 60, category: "carne" },
  { id: "pollo", label: "Pollo grillado", price: -20, category: "carne" },
  { id: "frijol", label: "Frijol y elote (veg)", price: -30, category: "carne" },
  { id: "queso-oaxaca", label: "Queso Oaxaca", price: 0, category: "queso" },
  { id: "queso-cheddar", label: "Cheddar añejado", price: 10, category: "queso" },
  { id: "queso-manchego", label: "Manchego fundido", price: 20, category: "queso" },
  { id: "queso-fresco", label: "Queso fresco", price: 5, category: "queso" },
  { id: "aguacate", label: "Aguacate hass", price: 30, category: "topping" },
  { id: "chile-ancho", label: "Glaseado de chile ancho", price: 15, category: "topping" },
  { id: "huitlacoche", label: "Huitlacoche", price: 35, category: "topping" },
  { id: "chapulines", label: "Chapulines tatemados", price: 25, category: "topping" },
  { id: "ceballa", label: "Cebolla caramelizada", price: 10, category: "topping" },
  { id: "jalapeno", label: "Jalapeño tatemado", price: 12, category: "topping" },
  { id: "cilantro", label: "Cilantro fresco", price: 5, category: "topping" },
  { id: "salsa-ancho", label: "Salsa de chile ancho", price: 0, category: "salsa" },
  { id: "salsa-habanero", label: "Mayonesa de habanero", price: 15, category: "salsa" },
  { id: "salsa-mole", label: "Mole negro", price: 25, category: "salsa" },
  { id: "salsa-tomatillo", label: "Salsa de tomatillo", price: 10, category: "salsa" },
  { id: "salsa-ajo", label: "Alioli de ajo negro", price: 18, category: "salsa" },
] as const;

export const BURGER_EXTRA_OPTIONS: readonly PricedOption[] = [
  { id: "extra-queso", label: "Extra queso Oaxaca", price: 35, category: "extra" },
  { id: "extra-tocino", label: "Tocino ibérico", price: 40, category: "extra" },
  { id: "extra-huevo", label: "Huevo frito", price: 25, category: "extra" },
  { id: "extra-papas", label: "Papas a la francesa", price: 55, category: "extra" },
  { id: "extra-jalapeno", label: "Jalapeños tatemados", price: 20, category: "extra" },
  { id: "extra-aguacate", label: "Aguacate extra", price: 30, category: "extra" },
] as const;

const customById = new Map(CUSTOM_BURGER_OPTIONS.map((option) => [option.id, option]));
const customByLabel = new Map(CUSTOM_BURGER_OPTIONS.map((option) => [option.label, option]));
const extraById = new Map(BURGER_EXTRA_OPTIONS.map((option) => [option.id, option]));

function unique(values: readonly string[]) {
  return new Set(values).size === values.length;
}

export function validateCustomRecipe(recipe: CustomBurgerRecipe): string | null {
  const singles = [
    [recipe.pan, "pan"],
    [recipe.carne, "carne"],
    [recipe.queso, "queso"],
  ] as const;

  for (const [id, category] of singles) {
    if (customById.get(id)?.category !== category) return `La opción ${id} no pertenece a ${category}`;
  }
  if (recipe.toppings.length > 7 || recipe.salsas.length > 5) {
    return "La burger contiene demasiadas capas";
  }
  if (!unique(recipe.toppings) || !unique(recipe.salsas)) {
    return "La burger contiene capas repetidas";
  }
  if (recipe.toppings.some((id) => customById.get(id)?.category !== "topping")) {
    return "Uno de los toppings no es válido";
  }
  if (recipe.salsas.some((id) => customById.get(id)?.category !== "salsa")) {
    return "Una de las salsas no es válida";
  }
  return null;
}

export function customRecipeFromLabels(labels: readonly string[]): CustomBurgerRecipe | null {
  const options = labels.map((label) => customByLabel.get(label));
  if (options.some((option) => !option)) return null;

  const getSingle = (category: PricedOption["category"]) =>
    options.find((option) => option?.category === category)?.id;
  const pan = getSingle("pan");
  const carne = getSingle("carne");
  const queso = getSingle("queso");
  if (!pan || !carne || !queso) return null;

  const recipe: CustomBurgerRecipe = {
    pan,
    carne,
    queso,
    toppings: options.flatMap((option) => option?.category === "topping" ? [option.id] : []),
    salsas: options.flatMap((option) => option?.category === "salsa" ? [option.id] : []),
  };
  return validateCustomRecipe(recipe) ? null : recipe;
}

export function priceCustomRecipe(recipe: CustomBurgerRecipe) {
  const validationError = validateCustomRecipe(recipe);
  if (validationError) throw new Error(validationError);

  const ids = [recipe.pan, recipe.carne, recipe.queso, ...recipe.toppings, ...recipe.salsas];
  const options = ids.map((id) => customById.get(id)!);
  const price = Math.max(
    0,
    options.reduce((total, option) => total + option.price, CUSTOM_BURGER_BASE_PRICE)
  );
  return { price, labels: options.map((option) => option.label) };
}

export function priceBurgerExtras(extraIds: readonly string[]) {
  if (!unique(extraIds)) throw new Error("Los extras no pueden repetirse");
  const options = extraIds.map((id) => extraById.get(id));
  if (options.some((option) => !option)) throw new Error("Uno de los extras no es válido");
  return {
    price: options.reduce((total, option) => total + (option?.price ?? 0), 0),
    labels: options.flatMap((option) => option ? [option.label] : []),
  };
}
