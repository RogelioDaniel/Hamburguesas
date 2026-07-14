# CARNE VIVA - Worklog

---
Task ID: 3
Agent: image-generation
Task: Generar imágenes premium para CARNE VIVA

Work Log:
- Leí el worklog (no existía previamente, este es el primer entry).
- Verifiqué que la CLI `z-ai image` está instalada en `/usr/local/bin/z-ai` y revisé los tamaños soportados (1024x1024, 768x1344, 864x1152, 1344x768, 1152x864, 1440x720, 720x1440).
- Creé el directorio `/home/z/my-project/public/images/`.
- Batch 1 (Hero + Ambientes): lancé 4 en paralelo. Solo 2 terminaron OK (hero-burger, ambient-kitchen); los otros 2 fallaron con HTTP 429 (rate limit). Reintenté los 2 fallidos secuencialmente con sleeps de 8-10s entre cada uno → ambos OK.
- Estrategia ajustada: a partir de aquí usé pares de 2 en paralelo con `sleep 5` entre lanzamientos y `sleep 8` entre pares, para evitar 429s.
- Batch 2 (burgers toreada, cochinita, chapultepec, volcan): 2 pares de 2 → 4/4 OK.
- Batch 3 (burgers milpa, negra, oaxaquena, azteca): 2 pares de 2 → 4/4 OK.
- Batch 4 (ingredientes chile-ancho, aguacate, queso-oaxaca, cilantro, tomate): 2 pares de 2 + 1 individual → 5/5 OK. (Nota: la sesión bash hizo timeout en el último comando pero los procesos hijos ya habían terminado; verifiqué con `ls` que los 5 PNGs estaban presentes y con logs "✅ File saved".)
- Batch 5 (texture-grain + chef-portrait): chef-portrait OK (768x1344). texture-grain falló con error 400: la API rechaza `1440x720` ("size的长宽均需满足512px-2880px之间,且为32整数倍") porque 720 no es múltiplo de 32, aunque el `--help` lo liste como soportado. Intenté `1440x768` (también fuera de la lista "supported" pero válido aritméticamente) → falló. Fallback final a `1344x768` → OK.
- Verificación final con `file *.png`: los 19 archivos están presentes, son imágenes válidas y con las dimensiones correctas. (Nota técnica: el contenido binario es JPEG/JFIF aunque la extensión sea `.png` — comportamiento del SDK; los navegadores detectan el formato por magic bytes, así que funcionarán correctamente en el sitio web sin conversión.)

Stage Summary:
- 19/19 imágenes generadas con éxito en `/home/z/my-project/public/images/`.
- Lista final de archivos (con tamaño en bytes y dimensiones):
  - hero-burger.png          (141 KB, 1024x1024)
  - ambient-kitchen.png      (128 KB, 1344x768)
  - ambient-roma.png         (125 KB, 1344x768)
  - ambient-counter.png       (84 KB, 1344x768)
  - burger-toreada.png       (145 KB, 1024x1024)
  - burger-cochinita.png     (178 KB, 1024x1024)
  - burger-chapultepec.png   (141 KB, 1024x1024)
  - burger-volcan.png        (164 KB, 1024x1024)
  - burger-milpa.png         (144 KB, 1024x1024)
  - burger-negra.png         (171 KB, 1024x1024)
  - burger-oaxaquena.png     (147 KB, 1024x1024)
  - burger-azteca.png        (154 KB, 1024x1024)
  - ing-chile-ancho.png       (89 KB, 1024x1024)
  - ing-aguacate.png         (102 KB, 1024x1024)
  - ing-queso-oaxaca.png     (111 KB, 1024x1024)
  - ing-cilantro.png         (154 KB, 1024x1024)
  - ing-tomate.png            (96 KB, 1024x1024)
  - texture-grain.png        (152 KB, 1344x768)  ← ajustado desde 1440x720 (no soportado por API)
  - chef-portrait.png        (127 KB, 768x1344)
- Estilo visual aplicado: fotografía editorial de comida premium, fondo negro carbón, iluminación chiaroscuro, paleta cálida mexicana (rojos sangre, naranjas lava, dorados oro viejo, verdes cilantro), hiper-detallado, sin texto ni personas.
- Tamaño total del directorio: ~2.5 MB.
- Próximos pasos sugeridos: integrar estas imágenes en los componentes del sitio (Hero, Menú, Ingredientes, Galería/Ambientes, About/Chef). Notar que `texture-grain.png` quedó en 1344x768 en lugar de 1440x720 — si se necesita exactamente 1440x720, se puede crop/redimensionar con sharp o similar en build time.

---
Task ID: 1-2, 4-8
Agent: main (orchestrator)
Task: Construcción completa del sitio CARNE VIVA — hamburguesería mexicana de autor en CDMX

Work Log:
- Investigé los 2 skills de GitHub (anthropics/frontend-design + nextlevelbuilder/ui-ux-pro-max-skill) y el sitio de referencia cravburgers.shop. Extraje brief de diseño: paleta mexicana premium (NO defaults de IA), tipografía Fraunces serif display + Inter, signature element editorial.
- Definí concepto de marca: "CARNE VIVA" — hamburguesería de autor en CDMX. Paleta: carbón quemado #0E0907, sangre de toro #7A0E0E, oro viejo #C8973F, papel amate #EFE6D2, verde cilantro #5A6B2C, lava #C2410C.
- Diseñé design system completo en globals.css con tokens de marca, blobs orgánicos, grain texture, text outline, sticker tilts, shadow warm/gold/blood, marquee, float, ember animations, reveal on scroll, reduced-motion support.
- Configuré layout.tsx con fuentes Fraunces (display serif variable con opsz/SOFT/WONK axes) + Inter + JetBrains Mono. Theme provider con next-themes (default dark).
- Definí schema Prisma con 7 modelos: Burger, Location, Review, Reservation, Order, OrderItem, Newsletter, Promo. Push a SQLite OK.
- Seed: 8 burgers de autor (La Toreada hero, Cochinita, Chapultepec, Volcán, Milpa veggie, Negra, Oaxaqueña, Azteca), 5 sucursales CDMX (Roma Norte flagship, Polanco, Condesa, Coyoacán, Santa Fe), 9 reseñas, 3 promociones.
- Implementé 8 API routes con caching en memoria (alta concurrencia): /api/burgers, /api/locations, /api/reviews (GET+POST con recálculo de rating), /api/reservations (con anti-spam por capacidad), /api/orders (con generación de código CV-YYYY-NNNNN), /api/newsletter, /api/promo (validación de códigos).
- Store de carrito Zustand con persistencia localStorage: add/remove/updateQty/clear/total/count + estado isOpen.
- Construí 13 componentes site: navbar (sticky con scroll detection, sheet mobile, carrito badge), hero (tipografía serif gigante outline, imagen blob, stickers rotados, marquee), manifesto (filosofía con chef portrait sticky + stats), menu-section (filtros categoría, búsqueda, sort, grid 4-col responsive, skeletons), burger-card (imagen, badges, rating, quick-add hover), burger-detail-dialog (extras seleccionables, qty, total dinámico), ingredients (cutouts flotantes con parallax scroll), locations (lista + card detalle con mapa Google), reservation (form completo con validación), testimonials (grid reseñas), newsletter (captura con perks marquee), footer (carbón con logo gigante + horario + social), cart-sheet (3 pasos: cart→checkout→done con código de orden y ETA).
- Integré todo en page.tsx con wrapper min-h-screen flex flex-col (sticky footer).
- Corregí bug de imports (formatCurrency/spiceLabel/etc estaban en @/lib/format no en @/lib/utils).
- Agregué SonnerToaster al layout (componentes usan toast de sonner).

Verificación con agent-browser (golden path completo):
- ✓ Página carga sin errores (title "CARNE VIVA · Hamburguesería de autor · CDMX")
- ✓ Hero renderiza con tipografía serif gigante + imagen blob + stickers
- ✓ Menú carga 8 burgers desde API con imágenes, precios, ratings, badges
- ✓ Filtros por categoría (Todas/Res/Autor/Pollo/Veggie/Picante) + búsqueda + sort funcionan
- ✓ Click en burger → dialog detalle con ingredientes + 6 extras seleccionables + qty
- ✓ Añadir al carrito: cálculo correcto ($219 + $35 extra) × 2 = $508
- ✓ Toast de confirmación "2 × La Toreada añadidas $508"
- ✓ Carrito se abre automáticamente con item + controles qty + promo input
- ✓ Código promo BIENVENIDA10 aplicado (10% descuento)
- ✓ Checkout: form con nombre/tel/sucursal(5 opciones)/tipo entrega/notas
- ✓ Total final $457 ($508 - 10%) correcto
- ✓ Confirmación de orden con código CV-2026-66861 + ETA 25 min
- ✓ Reserva de mesa: form completo → "¡Reserva confirmada!" en Polanco
- ✓ Newsletter: "¡Bienvenido a la mesa!" tras signup
- ✓ Theme toggle dark↔light funciona
- ✓ Mobile responsive (iPhone 14): navbar muestra botón hamburguesa, hero/menú adaptables
- ✓ Footer al final con logo gigante, horario, "ABIERTO AHORA", social links
- ✓ Lint pasa limpio
- ✓ Sin errores de runtime en consola (solo warnings benignos de next-themes hydration y radix Sheet positioning)

Stage Summary:
- Sitio CARNE VIVA 100% funcional end-to-end, verificado con agent-browser.
- Estética premium mexicana de autor: paleta carbón/sangre/oro/amate/cilantro, tipografía Fraunces serif display, blobs orgánicos, stickers rotados, parallax, grain texture, shadows cálidos.
- Funcionalidades ÚTILES para alta concurrencia: menú con filtros+busqueda+sort, carrito persistente con extras+promos, checkout completo con código de orden, reservaciones con validación de capacidad, reseñas con recálculo de rating, newsletter, 5 sucursales con mapas, theme toggle, mobile responsive.
- APIs con caching en memoria para soportar alta concurrencia sin Redis.
- 19 imágenes premium generadas (hero, 8 burgers, 5 ingredientes, 3 ambientes, chef, texture).
- Dev server corre en puerto 3000, lint limpio.

Unresolved issues / risks:
- Warning benigno de hydration de next-themes (no afecta funcionalidad, ya tiene suppressHydrationWarning).
- Warning de radix Sheet sobre posición non-static (cosmético).
- texture-grain.png quedó en 1344x768 (la API no soporta 1440x720) — funcional pero no es la dimensión ideal.
- No hay tests automatizados (por política del proyecto).
- Próxima fase sugerida: agregar más detalles de styling (animaciones de scroll reveal con IntersectionObserver, micro-interacciones en cards), sección de promociones del día, sistema de favoritos, integración con WhatsApp para pedidos, mapa interactivo embebido.
