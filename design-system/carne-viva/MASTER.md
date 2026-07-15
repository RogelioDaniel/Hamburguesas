# Carne Viva — design system

This file records the revised design direction after checking the generated UI database recommendations against the actual restaurant, assets, and existing brand. The database's navy academic palette, pixel fonts, and generic infinite marquee were rejected because they do not belong to a Mexican author-burger restaurant.

## Visual thesis

Carne Viva should feel like a hand-painted taquería poster met a Saturday-morning cartoon from 1997: juicy, imperfect, direct, loud, and joyful. The opening kitchen mishap is the signature set piece; the rest of the page continues the story as one enormous burger instead of falling back to a generic restaurant template.

## Subject vocabulary

- Materials: toasted bread, seared meat, melted Oaxaca cheese, ketchup, mustard, butcher paper.
- Tools: plancha, spatula, squeeze bottle, order ticket.
- Gestures: stacking, pressing, searing, squeezing, wrapping.
- Main action: choose or build a burger and add it to the order.

## Tokens

| Role | Value | Purpose |
| --- | --- | --- |
| Butcher paper | `#F5E3CD` | Main background |
| Ketchup | `#F91814` | Primary action and menu field |
| Mustard | `#FFD750` | Secondary action and highlights |
| Toasted mustard | `#F4A804` | Text accent on cream |
| Char | `#1B1B1B` | Main text and borders |
| Chile burgundy | `#4C0016` | Depth, grill marks, dark accents |
| White | `#FFFFFF` | Cartoon strokes and high contrast |

Typography:

- Display: Modak, used for the hero, section headlines, and short labels.
- Body: Mouse Memoirs, used for restaurant copy and controls.
- Utility/data: Inter or system monospace, used sparingly for prices and order codes.

Layout:

- Spacious rhythm: 24 / 32 / 48 / 64 / 96px.
- Oversized display type may overlap the product, but never controls or body copy.
- Rounded order controls contrast with irregular sticker shapes.
- Mobile first; minimum interactive target is 44×44px.
- The hero is the toasted top bun. Its product art is a code-native cartoon, never a rectangular stock-photo cutout.
- Scrolling travels through lettuce, tomato, cheese, patty, onion, sauce, and the final bottom bun.
- Ingredient boundaries may be irregular, but content containers stay stable and legible.
- The footer is a compact bottom bun, not a second oversized hero.

## Motion thesis

Signature event, on every full page load by explicit product direction:

| Subject cue | Trigger | Response | Purpose |
| --- | --- | --- | --- |
| Coherent recipe assembly + clumsy cook + ketchup | Every page load | Three.js chooses one valid house recipe, stacks every layer with its own material physics, a cartoon cook hits it, and ketchup fills the camera and drains down | Make each visit feel freshly prepared and reveal the page without competing assemblies |

The full intro lasts about 8.5 seconds. The ketchup impact is followed by a readable full-screen hold, then an uneven column-based descent with delayed edges, elastic tethers, and wobble so the sauce reads as a viscous semi-solid instead of a rigid wipe.

Supporting responses:

| Subject cue | Trigger | Response | Purpose |
| --- | --- | --- | --- |
| Grill sear | Burger-card hover | Three brief grill marks appear | Connect exploration to cooking |
| Ketchup squeeze | Add to cart | Small sauce splat and copy confirmation | Confirm the action after cart state updates |
| Condiment drip | Hero CTA hover/focus | Button sauce forms one drip | Make primary actions feel branded |
| Sauce jump | Internal section link or CTA | A randomly chosen ketchup, mustard, or mayo curtain covers, performs the anchor jump, then slides away | Make in-page navigation feel like moving through a burger instead of a browser jump |
| Heat/steam | Hero product hover | Three short steam wisps | Reward product inspection |
| Burger card appetite | Card re-entry, hover, focus, tap or add | A finite `¡ÑAM!`, sear marks, steam and sticker/price reactions answer the interaction | Make menu browsing tactile without turning cards into autonomous animations |
| Opening title card | Intro completion | The split hero title, cartoon burger, stickers, and order ticket enter with short squash-and-stretch reactions | Carry the 90s-cartoon energy into the first section |
| Ingredient journey | Scroll between chapters | Each content group becomes a recognizable burger layer while a small desktop stack marks progress | Turn ordinary page depth into the act of assembling and eating through a burger |
| Hero mascot idle | While the hero is visible | The burger hops, waves, steams, and lets its ingredients lag behind with light squash-and-stretch | Make the house mascot feel alive without animating the whole interface |
| Hero mascot exit | Scroll advances through the hero | Its face turns scared and every recipe layer separates, floats, and leaves upward on its own scroll interval; stopping or reversing the scroll stops or rebuilds the burger at that exact point | Turn the first scroll into a controllable continuation of the loading accident |
| Ingredient cast | Pointer moves over the ingredient section | The illustrated chile, avocado, cheese, cilantro, and tomato follow the pointer with their pupils | Give the farm-to-table story a responsive cartoon cast |
| Condiment boundaries | Scroll reaches tomato or cheese chapters | Ketchup or mustard stretches, hangs, and drains through uneven viscous paths | Make the burger-layer transitions read as real condiments instead of flat color waves |
| Burger chapter guide | Scroll, hover, focus, or click | The current ingredient receives a high-contrast halo; every layer names its section and acts as a direct anchor | Make the progress mascot useful as navigation as well as decoration |
| Sartén de filosofía | While the manifesto is visible | The pan periodically snaps and tosses its tomato and cheese with a readable `¡FLIP!` reaction | Keep the field-to-kitchen story alive after its entrance |
| Questions and reviews | Section entry and interaction | A worried mustard bottle occupies a reserved answer-station card while straight accordion tickets and review speech bubbles react sparingly | Give utility-heavy content the same cartoon authorship without harming alignment or readability |
| Bottom-bun return | Footer enters the viewport and the up arrow is pressed | The house burger points at the arrow; ketchup rises in uneven columns, fully covers the viewport, performs an instant covered reset, holds briefly, and drains to reveal the ready hero | Make the return trip a clear, branded transition instead of an unexplained jump |
| WhatsApp call-in | Floating WhatsApp button | A hand-drawn chat mascot, comic burst and spring-open order panel appear; Escape and the close button return focus to the trigger | Keep a conversion action inside the same 90s cartoon universe |

Rules:

- Three.js is required for the signature event and must be a real production import.
- Randomness selects from named, valid recipes; it never produces arbitrary ingredient combinations.
- Each loader visit shows exactly one coherent random recipe on every viewport.
- Use one WebGL renderer and cap DPR at 1.35.
- The page is functional beneath the overlay; the intro has a hard timeout and a skip control.
- Skip WebGL for reduced motion, Save-Data, or unsupported contexts.
- Never show fake percentage progress.
- No generic permanent bobbing, particles, cursor glows, or infinite marquees. The hero mascot is the deliberate exception: its restrained idle loop runs only while the hero is active and visible.
- Hero reactions are finite and begin only after the loader has revealed the page; scroll is never hijacked.
- Scroll-linked motion is derived directly from scroll progress, never from timers or threshold state jumps.
- Nested wrappers isolate animation responsibilities; two animation systems never write to the same `transform` property.
- Cartoon objects belong to the subject: the menu bottle, skillet, location pin, reservation calendar, ingredient characters, and burger guide replace decorative generic shapes.
- Motion never carries meaning alone; keyboard and reduced-motion behavior remains equivalent.
- Public catalog GET routes include deterministic house data when the production database is unavailable; Vercel must never render an empty menu, review wall, location list, or promotion block because of storage topology.
- Production mutations run in Vercel Route Handlers against Supabase PostgreSQL. Prices, custom recipes, promotions, delivery fees and order status transitions are validated server-side; public tracking exposes only masked customer data.

### Responsive motion and navigation contract

- Intro ingredients collide from their measured Three.js bounds, not from a decorative fixed gap. Every layer uses a material profile for mass, restitution, damping, squash and wobble, so buns compress softly, meat lands heavily, vegetables flex and cheese settles without intersecting its neighbors. The deterministic fixed-step solver must always reach the same stable stack for a chosen recipe.
- At 375–400px the loader keeps the same ingredient models, narrows the camera and sends the cook down from above. The full stack, recipe label, skip control and ketchup reveal must remain inside the safe viewport.
- Mobile navigation is one coordinated stack: `--promo-bar-height`, `--nav-bar-height` and `--site-header-offset` are the only offsets used by the navbar, anchors and sticky order filters. Down-scroll hiding uses hysteresis plus a short fade/slide; opening the drawer always restores the navbar and the drawer sits above the promotion.
- Sticky menu controls reserve the top visual layer on mobile; card actions, floating controls and menu imagery must stay below it while the result grid scrolls beneath.
- Card-by-card exploration is selective, never global. At 480px and below, ingredients, promotions, reviews and loyalty tiers may use an `84vw` horizontal rail with `scroll-snap-type: x proximity` and a visible slice of the next card. Forms, FAQ, menu results, chapters, gallery and footer keep native vertical scrolling.
- The footer mascot is revealed by a dedicated end sentinel, not by the first footer intersection. Mobile size is deliberately smaller and the sentinel reserves its visual space, so neither the mascot nor the return arrow covers legal copy or opening hours.

## Accessibility and QA

- Contrast target: 4.5:1 for body copy and controls.
- Visible focus states on all interactive controls.
- No horizontal page overflow at 375px.
- Test 375px and desktop, normal and reduced motion.
- Dispose renderer, geometries, materials, textures, observers, listeners, timers, and RAF on teardown.
- The CSS intro failsafe must unblock the page even if JavaScript or WebGL fails.
