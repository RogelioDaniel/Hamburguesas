# Carne Viva — design system

This file records the revised design direction after checking the generated UI database recommendations against the actual restaurant, assets, and existing brand. The database's navy academic palette, pixel fonts, and generic infinite marquee were rejected because they do not belong to a Mexican author-burger restaurant.

## Visual thesis

Carne Viva should feel like a hand-painted taquería poster met a bright neighborhood burger counter: juicy, imperfect, direct, and joyful. The one high-complexity moment is the opening kitchen mishap. Everything after it stays readable and product-led.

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

## Motion thesis

Signature event, once per session:

| Subject cue | Trigger | Response | Purpose |
| --- | --- | --- | --- |
| Burger assembly + clumsy cook + ketchup | First load | Three.js layers stack, a cartoon cook hits them, ketchup fills the camera and drains down | Introduce the kitchen personality and reveal the page |

Supporting responses:

| Subject cue | Trigger | Response | Purpose |
| --- | --- | --- | --- |
| Grill sear | Burger-card hover | Three brief grill marks appear | Connect exploration to cooking |
| Ketchup squeeze | Add to cart | Small sauce splat and copy confirmation | Confirm the action after cart state updates |
| Condiment drip | Hero CTA hover/focus | Button sauce forms one drip | Make primary actions feel branded |
| Heat/steam | Hero product hover | Three short steam wisps | Reward product inspection |

Rules:

- Three.js is required for the signature event and must be a real production import.
- Use one WebGL renderer and cap DPR at 1.35.
- The page is functional beneath the overlay; the intro has a hard timeout and a skip control.
- Skip WebGL for reduced motion, Save-Data, or unsupported contexts.
- Never show fake percentage progress.
- No permanent bobbing, generic particles, cursor glows, or infinite marquees.
- Motion never carries meaning alone; keyboard and reduced-motion behavior remains equivalent.

## Accessibility and QA

- Contrast target: 4.5:1 for body copy and controls.
- Visible focus states on all interactive controls.
- No horizontal page overflow at 375px.
- Test 375px and desktop, normal and reduced motion.
- Dispose renderer, geometries, materials, textures, observers, listeners, timers, and RAF on teardown.
- The CSS intro failsafe must unblock the page even if JavaScript or WebGL fails.
