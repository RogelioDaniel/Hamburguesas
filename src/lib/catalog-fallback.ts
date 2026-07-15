export interface CatalogBurger {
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

export interface CatalogLocation {
  id: string;
  slug: string;
  name: string;
  area: string;
  address: string;
  phone: string;
  hours: string;
  lat: number;
  lng: number;
  capacity: number;
  image: string;
  isFlagship: boolean;
}

export interface CatalogPromo {
  id: string;
  code: string;
  title: string;
  description: string;
  discount: number;
  active: boolean;
  validUntil: string | null;
}

export interface CatalogReview {
  id: string;
  burgerId: string;
  name: string;
  rating: number;
  comment: string;
  approved: boolean;
  createdAt: string;
}

export const FALLBACK_BURGERS: CatalogBurger[] = [
  {
    id: "catalog-la-toreada",
    slug: "la-toreada",
    name: "La Toreada",
    tagline: "El clasazo de la casa",
    description: "Doble carne Angus smash, cheddar añejado, glaseado de chile ancho y cebolla caramelizada. La que abrió el ruedo.",
    price: 219,
    category: "res",
    protein: "Res Angus",
    spiceLevel: 1,
    kcal: 720,
    weight: 280,
    hero: true,
    signature: true,
    available: true,
    image: "/images/burger-toreada.png",
    tags: ["Best seller", "Doble carne", "Chile ancho"],
    ingredients: ["Carne Angus", "Cheddar añejado", "Chile ancho", "Cebolla caramelizada", "Pan brioche"],
    rating: 4.9,
    reviewCount: 184,
  },
  {
    id: "catalog-cochinita",
    slug: "cochinita",
    name: "La Cochinita",
    tagline: "Pibil de la abuela, en burger",
    description: "Cochinita pibil marinada 24h en achiote, cebolla encurtida, queso Oaxaca fundido y mayonesa de habanero. Yucatán en pan.",
    price: 209,
    category: "autor",
    protein: "Cochinita",
    spiceLevel: 2,
    kcal: 640,
    weight: 260,
    hero: false,
    signature: true,
    available: true,
    image: "/images/burger-cochinita.png",
    tags: ["Pibil", "Achiote", "Habanero"],
    ingredients: ["Cochinita pibil", "Queso Oaxaca", "Cebolla morada encurtida", "Mayonesa habanero"],
    rating: 4.9,
    reviewCount: 146,
  },
  {
    id: "catalog-chapultepec",
    slug: "chapultepec",
    name: "Chapultepec",
    tagline: "Mole negro en su máxima expresión",
    description: "Muslo de pollo braseado en mole negro de Oaxaca, ajonjolí, queso fresco y hojas de epazote. Ritual en cada bocado.",
    price: 199,
    category: "pollo",
    protein: "Pollo",
    spiceLevel: 1,
    kcal: 580,
    weight: 250,
    hero: false,
    signature: true,
    available: true,
    image: "/images/burger-chapultepec.png",
    tags: ["Mole negro", "Pollo", "Oaxaca"],
    ingredients: ["Muslo de pollo", "Mole negro", "Queso fresco", "Epazote", "Ajonjolí"],
    rating: 4.8,
    reviewCount: 112,
  },
  {
    id: "catalog-oaxaquena",
    slug: "oaxaquena",
    name: "La Oaxaqueña",
    tagline: "Tradición con alas",
    description: "Carne Angus, quesillo Oaxaca deshilachado, chapulines tatemados, salsa de tomatillo y aguacate. De Oaxaca para el mundo.",
    price: 229,
    category: "autor",
    protein: "Res Angus",
    spiceLevel: 2,
    kcal: 660,
    weight: 260,
    hero: false,
    signature: true,
    available: true,
    image: "/images/burger-oaxaquena.png",
    tags: ["Chapulines", "Quesillo", "Tomatillo"],
    ingredients: ["Carne Angus", "Quesillo Oaxaca", "Chapulines", "Salsa tomatillo", "Aguacate"],
    rating: 4.8,
    reviewCount: 104,
  },
  {
    id: "catalog-la-negra",
    slug: "la-negra",
    name: "La Negra",
    tagline: "Carbón, ajo negro y gruyere",
    description: "Carne Angus, pan brioche teñido con tinta de calamar, gruyere fundido, alioli de ajo negro y shishito carbonizado.",
    price: 239,
    category: "autor",
    protein: "Res Angus",
    spiceLevel: 1,
    kcal: 760,
    weight: 290,
    hero: false,
    signature: true,
    available: true,
    image: "/images/burger-negra.png",
    tags: ["Edición de autor", "Ajo negro", "Gruyere"],
    ingredients: ["Carne Angus", "Pan brioche negro", "Gruyere", "Alioli de ajo negro", "Shishito"],
    rating: 4.9,
    reviewCount: 97,
  },
  {
    id: "catalog-azteca",
    slug: "azteca",
    name: "Azteca",
    tagline: "Huitlacoche del maíz sagrado",
    description: "Doble carne Angus, huitlacoche salteado, manchego fundido, epazote y mayonesa de chipotle. Maíz, fuego y tierra.",
    price: 245,
    category: "res",
    protein: "Res Angus",
    spiceLevel: 2,
    kcal: 810,
    weight: 300,
    hero: false,
    signature: true,
    available: true,
    image: "/images/burger-azteca.png",
    tags: ["Huitlacoche", "Doble carne", "Manchego"],
    ingredients: ["Carne Angus doble", "Huitlacoche", "Manchego", "Epazote", "Mayonesa chipotle"],
    rating: 4.9,
    reviewCount: 91,
  },
  {
    id: "catalog-el-volcan",
    slug: "el-volcan",
    name: "El Volcán",
    tagline: "Para los que sí quieren picor",
    description: "Carne Angus, cheddar, salsa de habanero ahumado, jalapeños tatemados y cebolla crujiente. Erupción garantizada.",
    price: 215,
    category: "picante",
    protein: "Res Angus",
    spiceLevel: 3,
    kcal: 690,
    weight: 270,
    hero: false,
    signature: false,
    available: true,
    image: "/images/burger-volcan.png",
    tags: ["Picante nivel 3", "Habanero", "Jalapeño"],
    ingredients: ["Carne Angus", "Cheddar", "Salsa habanero", "Jalapeños tatemados", "Cebolla crujiente"],
    rating: 4.8,
    reviewCount: 83,
  },
  {
    id: "catalog-la-milpa",
    slug: "la-milpa",
    name: "La Milpa",
    tagline: "De la tierra, con todo respeto",
    description: "Medallón de frijol negro y elote, aguacate, queso fresco, salsa de cilantro y rajas de poblano. Milpa en cada capa.",
    price: 189,
    category: "veggie",
    protein: "Frijol y elote",
    spiceLevel: 1,
    kcal: 470,
    weight: 240,
    hero: false,
    signature: false,
    available: true,
    image: "/images/burger-milpa.png",
    tags: ["Vegetariana", "Frijol negro", "Poblano"],
    ingredients: ["Frijol negro", "Elote", "Aguacate", "Queso fresco", "Rajas de poblano"],
    rating: 4.9,
    reviewCount: 76,
  },
];

export const FALLBACK_LOCATIONS: CatalogLocation[] = [
  { id: "catalog-roma-norte", slug: "roma-norte", name: "Roma Norte", area: "Cuauhtémoc", address: "Av. Álvaro Obregón 158, Roma Norte, Cuauhtémoc, 06700 CDMX", phone: "+52 55 5511 0404", hours: "Lun–Jue 13:00–24:00 · Vie–Sáb 13:00–02:00 · Dom 13:00–23:00", lat: 19.4173, lng: -99.1678, capacity: 80, image: "/images/ambient-roma.png", isFlagship: true },
  { id: "catalog-condesa", slug: "condesa", name: "Condesa", area: "Cuauhtémoc", address: "Av. Amsterdam 210, Hipódromo Condesa, Cuauhtémoc, 06100 CDMX", phone: "+52 55 5533 1212", hours: "Lun–Jue 13:00–24:00 · Vie–Sáb 13:00–02:00 · Dom 13:00–23:00", lat: 19.4143, lng: -99.1739, capacity: 55, image: "/images/ambient-kitchen.png", isFlagship: false },
  { id: "catalog-coyoacan", slug: "coyoacan", name: "Coyoacán", area: "Coyoacán", address: "Av. Universidad 1448, Del Carmen, Coyoacán, 04100 CDMX", phone: "+52 55 5544 1616", hours: "Lun–Dom 13:00–23:00", lat: 19.3554, lng: -99.1622, capacity: 70, image: "/images/ambient-roma.png", isFlagship: false },
  { id: "catalog-polanco", slug: "polanco", name: "Polanco", area: "Miguel Hidalgo", address: "Av. Presidente Masaryk 421, Polanco, Miguel Hidalgo, 11550 CDMX", phone: "+52 55 5522 0808", hours: "Lun–Dom 13:00–01:00", lat: 19.426, lng: -99.1917, capacity: 65, image: "/images/ambient-counter.png", isFlagship: false },
  { id: "catalog-santa-fe", slug: "santa-fe", name: "Santa Fe", area: "Cuajimalpa", address: "Av. Vasco de Quiroga 3800, Santa Fe, Cuajimalpa, 05348 CDMX", phone: "+52 55 5555 2020", hours: "Lun–Dom 12:00–23:00", lat: 19.3592, lng: -99.2583, capacity: 90, image: "/images/ambient-kitchen.png", isFlagship: false },
];

export const FALLBACK_PROMOS: CatalogPromo[] = [
  { id: "catalog-martes-doble", code: "MARTESDEDOBLE", title: "Martes de doble carne", description: "Doble carne sin costo extra todos los martes.", discount: 15, active: true, validUntil: null },
  { id: "catalog-cdmx15", code: "CDMX15", title: "15% en pedidos para llevar", description: "Solo pickup, todas las sucursales.", discount: 15, active: true, validUntil: null },
  { id: "catalog-bienvenida10", code: "BIENVENIDA10", title: "10% en tu primera orden", description: "Para nuevos clientes. Válido en todas las sucursales.", discount: 10, active: true, validUntil: null },
];

export const FALLBACK_REVIEWS: CatalogReview[] = [
  { id: "catalog-review-1", burgerId: "catalog-la-toreada", name: "Daniela M.", rating: 5, comment: "La mejor hamburguesa que he probado en CDMX. El chile ancho le da un toque que no tiene ninguna otra.", approved: true, createdAt: "2026-07-13T19:10:00.000Z" },
  { id: "catalog-review-2", burgerId: "catalog-la-toreada", name: "Andrés R.", rating: 5, comment: "Vale cada peso. Carne jugosa, pan perfecto y servicio impecable en Roma Norte.", approved: true, createdAt: "2026-07-12T21:30:00.000Z" },
  { id: "catalog-review-3", burgerId: "catalog-cochinita", name: "Marisol V.", rating: 5, comment: "La cochinita en burger es una locura. Sabor yucateco auténtico, pero en formato moderno.", approved: true, createdAt: "2026-07-11T18:45:00.000Z" },
  { id: "catalog-review-4", burgerId: "catalog-chapultepec", name: "Ricardo P.", rating: 4, comment: "El mole negro con pollo es una experiencia. Diferente, ahumado y delicioso.", approved: true, createdAt: "2026-07-10T20:15:00.000Z" },
  { id: "catalog-review-5", burgerId: "catalog-el-volcan", name: "Jorge L.", rating: 5, comment: "Si te gusta el picor, ésta es la indicada. El habanero ahumado está brutal.", approved: true, createdAt: "2026-07-09T22:10:00.000Z" },
  { id: "catalog-review-6", burgerId: "catalog-la-milpa", name: "Fernanda G.", rating: 5, comment: "Por fin una burger vegetariana que no sabe a sustituto. La milpa de verdad.", approved: true, createdAt: "2026-07-08T17:50:00.000Z" },
  { id: "catalog-review-7", burgerId: "catalog-la-negra", name: "Sebastián T.", rating: 5, comment: "El pan negro con ajo negro es una obra de arte. Premium sin pretensión.", approved: true, createdAt: "2026-07-07T19:35:00.000Z" },
  { id: "catalog-review-8", burgerId: "catalog-oaxaquena", name: "Paula C.", rating: 4, comment: "Los chapulines le dan textura y sabor únicos. Atrevimiento que sí vale la pena.", approved: true, createdAt: "2026-07-06T20:20:00.000Z" },
];

export function fallbackReviewsFor(burgerId: string | null) {
  return burgerId
    ? FALLBACK_REVIEWS.filter((review) => review.burgerId === burgerId)
    : FALLBACK_REVIEWS;
}
