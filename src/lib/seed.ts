import { db } from "@/lib/db";

// CARNE VIVA — Seed data
// 8 burgers de autor mexicanas + 5 sucursales CDMX + reviews + promos

const burgers = [
  {
    slug: "la-toreada",
    name: "La Toreada",
    tagline: "El clasazo de la casa",
    description:
      "Doble carne Angus smash, cheddar añejado, glaseado de chile ancho y cebolla caramelizada. La que abrió el ruedo.",
    price: 219,
    category: "res",
    protein: "Res Angus",
    spiceLevel: 1,
    kcal: 720,
    weight: 280,
    hero: true,
    signature: true,
    image: "/images/burger-toreada.png",
    tags: ["Best seller", "Doble carne", "Chile ancho"],
    ingredients: ["Carne Angus", "Cheddar añejado", "Chile ancho", "Cebolla caramelizada", "Pan brioche"],
  },
  {
    slug: "cochinita",
    name: "La Cochinita",
    tagline: "Pibil de la abuela, en burger",
    description:
      "Cochinita pibil marinada 24h en achiote, cebolla encurtida, queso Oaxaca fundido y mayonesa de habanero. Yucatán en pan.",
    price: 209,
    category: "autor",
    protein: "Cochinita",
    spiceLevel: 2,
    kcal: 640,
    weight: 260,
    hero: false,
    signature: true,
    image: "/images/burger-cochinita.png",
    tags: ["Pibil", "Achiote", "Habanero"],
    ingredients: ["Cochinita pibil", "Queso Oaxaca", "Cebolla morada encurtida", "Mayonesa habanero"],
  },
  {
    slug: "chapultepec",
    name: "Chapultepec",
    tagline: "Mole negro en su máxima expresión",
    description:
      "Muslo de pollo braseado en mole negro de Oaxaca, ajonjolí, queso fresco y hojas de epazote. Ritual en cada bocado.",
    price: 199,
    category: "pollo",
    protein: "Pollo",
    spiceLevel: 1,
    kcal: 580,
    weight: 250,
    hero: false,
    signature: true,
    image: "/images/burger-chapultepec.png",
    tags: ["Mole negro", "Pollo", "Oaxaca"],
    ingredients: ["Muslo de pollo", "Mole negro", "Queso fresco", "Epazote", "Ajonjolí"],
  },
  {
    slug: "el-volcan",
    name: "El Volcán",
    tagline: "Para los que sí quieren picor",
    description:
      "Carne Angus, cheddar, salsa de habanero ahumado, jalapeños tatemados y cebolla crujiente. Erupción garantizada.",
    price: 215,
    category: "picante",
    protein: "Res Angus",
    spiceLevel: 3,
    kcal: 690,
    weight: 270,
    hero: false,
    signature: false,
    image: "/images/burger-volcan.png",
    tags: ["Picante nivel 3", "Habanero", "Jalapeño"],
    ingredients: ["Carne Angus", "Cheddar", "Salsa habanero", "Jalapeños tatemados", "Cebolla crujiente"],
  },
  {
    slug: "la-milpa",
    name: "La Milpa",
    tagline: "De la tierra, con todo respeto",
    description:
      "Medallón de frijol negro y elote, aguacate, queso fresco, salsa de cilantro y rajas de poblano. Milpa en cada capa.",
    price: 189,
    category: "veggie",
    protein: "Frijol y elote",
    spiceLevel: 1,
    kcal: 470,
    weight: 240,
    hero: false,
    signature: false,
    image: "/images/burger-milpa.png",
    tags: ["Vegetariana", "Frijol negro", "Poblano"],
    ingredients: ["Frijol negro", "Elote", "Aguacate", "Queso fresco", "Rajas de poblano"],
  },
  {
    slug: "la-negra",
    name: "La Negra",
    tagline: "Carbón, ajo negro y gruyere",
    description:
      "Carne Angus, pan brioche teñido con tinta de calamar, gruyere fundido, alioli de ajo negro y shishito carbonizado.",
    price: 239,
    category: "autor",
    protein: "Res Angus",
    spiceLevel: 1,
    kcal: 760,
    weight: 290,
    hero: false,
    signature: true,
    image: "/images/burger-negra.png",
    tags: ["Edición de autor", "Ajo negro", "Gruyere"],
    ingredients: ["Carne Angus", "Pan brioche negro", "Gruyere", "Alioli de ajo negro", "Shishito"],
  },
  {
    slug: "oaxaquena",
    name: "La Oaxaqueña",
    tagline: "Tradición con alas",
    description:
      "Carne Angus, quesillo Oaxaca deshilachado, chapulines tatemados, salsa de tomatillo y aguacate. De Oaxaca para el mundo.",
    price: 229,
    category: "autor",
    protein: "Res Angus",
    spiceLevel: 2,
    kcal: 660,
    weight: 260,
    hero: false,
    signature: true,
    image: "/images/burger-oaxaquena.png",
    tags: ["Chapulines", "Quesillo", "Tomatillo"],
    ingredients: ["Carne Angus", "Quesillo Oaxaca", "Chapulines", "Salsa tomatillo", "Aguacate"],
  },
  {
    slug: "azteca",
    name: "Azteca",
    tagline: "Huitlacoche del maíz sagrado",
    description:
      "Doble carne Angus, huitlacoche salteado, manchego fundido, epazote y mayonesa de chipotle. Maíz, fuego y tierra.",
    price: 245,
    category: "res",
    protein: "Res Angus",
    spiceLevel: 2,
    kcal: 810,
    weight: 300,
    hero: false,
    signature: true,
    image: "/images/burger-azteca.png",
    tags: ["Huitlacoche", "Doble carne", "Manchego"],
    ingredients: ["Carne Angus doble", "Huitlacoche", "Manchego", "Epazote", "Mayonesa chipotle"],
  },
];

const locations = [
  {
    slug: "roma-norte",
    name: "Roma Norte",
    area: "Cuauhtémoc",
    address: "Av. Álvaro Obregón 158, Roma Norte, Cuauhtémoc, 06700 CDMX",
    phone: "+52 55 5511 0404",
    hours: "Lun–Jue 13:00–24:00 · Vie–Sáb 13:00–02:00 · Dom 13:00–23:00",
    lat: 19.4173,
    lng: -99.1678,
    capacity: 80,
    image: "/images/ambient-roma.png",
    isFlagship: true,
  },
  {
    slug: "polanco",
    name: "Polanco",
    area: "Miguel Hidalgo",
    address: "Av. Presidente Masaryk 421, Polanco, Miguel Hidalgo, 11550 CDMX",
    phone: "+52 55 5522 0808",
    hours: "Lun–Dom 13:00–01:00",
    lat: 19.426,
    lng: -99.1917,
    capacity: 65,
    image: "/images/ambient-counter.png",
    isFlagship: false,
  },
  {
    slug: "condesa",
    name: "Condesa",
    area: "Cuauhtémoc",
    address: "Av. Amsterdam 210, Hipódromo Condesa, Cuauhtémoc, 06100 CDMX",
    phone: "+52 55 5533 1212",
    hours: "Lun–Jue 13:00–24:00 · Vie–Sáb 13:00–02:00 · Dom 13:00–23:00",
    lat: 19.4143,
    lng: -99.1739,
    capacity: 55,
    image: "/images/ambient-kitchen.png",
    isFlagship: false,
  },
  {
    slug: "coyoacan",
    name: "Coyoacán",
    area: "Coyoacán",
    address: "Av. Universidad 1448, Del Carmen, Coyoacán, 04100 CDMX",
    phone: "+52 55 5544 1616",
    hours: "Lun–Dom 13:00–23:00",
    lat: 19.3554,
    lng: -99.1622,
    capacity: 70,
    image: "/images/ambient-roma.png",
    isFlagship: false,
  },
  {
    slug: "santa-fe",
    name: "Santa Fe",
    area: "Cuajimalpa",
    address: "Av. Vasco de Quiroga 3800, Santa Fe, Cuajimalpa, 05348 CDMX",
    phone: "+52 55 5555 2020",
    hours: "Lun–Dom 12:00–23:00",
    lat: 19.3592,
    lng: -99.2583,
    capacity: 90,
    image: "/images/ambient-kitchen.png",
    isFlagship: false,
  },
];

const reviewSeeds = [
  { burgerSlug: "la-toreada", name: "Daniela M.", rating: 5, comment: "La mejor hamburguesa que he probado en CDMX. El chile ancho le da un toque que no tiene ninguna otra." },
  { burgerSlug: "la-toreada", name: "Andrés R.", rating: 5, comment: "Vale cada peso. Carne jugosa, pan perfecto, servicio impecable en Roma Norte." },
  { burgerSlug: "cochinita", name: "Marisol V.", rating: 5, comment: "La cochinita en burger es una locura. Sabor yucateco auténtico pero en formato moderno." },
  { burgerSlug: "chapultepec", name: "Ricardo P.", rating: 4, comment: "El mole negro con pollo es una experiencia. Diferente y delicioso." },
  { burgerSlug: "el-volcan", name: "Jorge L.", rating: 5, comment: "Si te gusta el picor, esta es la indicada. Habanero ahumado brutal." },
  { burgerSlug: "la-milpa", name: " Fernanda G.", rating: 5, comment: "Soy vegetariana y por fin una burger que no sabe a sustituto. La milpa de verdad." },
  { burgerSlug: "la-negra", name: "Sebastián T.", rating: 5, comment: "El pan negro con ajo negro es una obra de arte. Premium sin pretensión." },
  { burgerSlug: "oaxaquena", name: "Paula C.", rating: 4, comment: "Los chapulines le dan textura y sabor únicos. Atrevimiento que vale la pena." },
  { burgerSlug: "azteca", name: "Mauricio H.", rating: 5, comment: "El huitlacoche con manchego es bomba. Mejor que cualquier burger internacional." },
];

const promos = [
  { code: "BIENVENIDA10", title: "10% en tu primera orden", description: "Para nuevos clientes. Válido en todas las sucursales.", discount: 10, active: true },
  { code: "MARTESDEDOBLE", title: "Martes de doble carne", description: "Doble carne sin costo extra todos los martes.", discount: 15, active: true },
  { code: "CDMX15", title: "15% en pedidos para llevar", description: "Solo pickup, todas las sucursales.", discount: 15, active: true },
];

async function main() {
  console.log("🌱 Seeding CARNE VIVA...");

  // Limpiar
  await db.orderItem.deleteMany();
  await db.order.deleteMany();
  await db.reservation.deleteMany();
  await db.review.deleteMany();
  await db.newsletter.deleteMany();
  await db.promo.deleteMany();
  await db.burger.deleteMany();
  await db.location.deleteMany();

  // Burgers
  for (const b of burgers) {
    await db.burger.create({
      data: {
        ...b,
        tags: JSON.stringify(b.tags),
        ingredients: JSON.stringify(b.ingredients),
        rating: 4.5 + Math.random() * 0.5,
        reviewCount: Math.floor(Math.random() * 80) + 20,
      },
    });
  }
  console.log(`  ✓ ${burgers.length} burgers`);

  // Locations
  for (const l of locations) {
    await db.location.create({ data: l });
  }
  console.log(`  ✓ ${locations.length} sucursales`);

  // Reviews
  for (const r of reviewSeeds) {
    const burger = await db.burger.findUnique({ where: { slug: r.burgerSlug } });
    if (burger) {
      await db.review.create({
        data: {
          burgerId: burger.id,
          name: r.name,
          rating: r.rating,
          comment: r.comment,
          approved: true,
        },
      });
    }
  }
  console.log(`  ✓ ${reviewSeeds.length} reseñas`);

  // Promos
  for (const p of promos) {
    await db.promo.create({ data: p });
  }
  console.log(`  ✓ ${promos.length} promociones`);

  console.log("✅ Seed completado");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });
