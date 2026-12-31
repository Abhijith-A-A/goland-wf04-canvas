---
title: GO.Land Architectural Lodge Canvas — Design System
version: 1.0.0
workflow: WF #4 — Open-Source Agentic Design Editors (Sheet / OpenPencil / Crystal architecture)
brand: GO.Land
tagline_en: Where Golanis Get Together
tagline_he: איפה הגולנים נפגשים
languages:
  - he (RTL primary)
  - en (LTR secondary)
---

# DESIGN.md — GO.Land

## 1. Visual World & Intent
Walking into **GO.Land** feels like stepping inside a warm Golan Heights mountain lodge on a winter evening in Katzrin: reclaimed cedar timber beams, dark porous basalt stone, golden Edison lantern light, forest pine-olive accents, and genuine laughter from neighbors across every generation.

- **Brand Spelling Rule:** Always write **`GO.Land`** in Latin letters — even inside Hebrew RTL copy. Never `Go Land`, `GoLand`, or `GO LAND`.
- **Material Hierarchy:** Warm limestone/parchment base canvas (`#F6F0E4`) → linen raised cards (`#EFE7D8`) → smoked oak/charred basalt showcase bands (`#1F1A16` / `#2A231E`) → warm amber lantern highlights (`#C9852E`).
- **Neon Accent Rule:** Cyan/blue (`#22D3EE`) and soft violet (`#8B5CF6`) appear **strictly as framed bezel accents** inside VR Arena and Laser Tag media vignettes — never as whole-page themes.

## 2. Color Tokens
| Role | Hex | Usage |
| --- | --- | --- |
| `--surface-canvas` | `#F6F0E4` | Primary warm parchment lodge background |
| `--surface-linen` | `#EFE7D8` | Elevated warm card & table surfaces |
| `--surface-sand` | `#E4D8C2` | Secondary inset panel, Blueprint grid backing |
| `--surface-basalt` | `#1F1A16` | Deep Golan basalt dark band & footer |
| `--surface-timber` | `#2D241E` | Reclaimed timber surface inside dark band |
| `--ink-primary` | `#221C16` | Primary dark basalt body ink (≥13:1 on canvas) |
| `--ink-muted` | `#5B5044` | Secondary warm umber text (≥5.9:1 on canvas) |
| `--accent-pine` | `#2F4F3A` | Forest pine-olive brand accent (matches VR wall & pins) |
| `--accent-pine-dark` | `#233C2C` | Hover/pressed pine state |
| `--accent-amber` | `#C9852E` | Golden lantern amber callout & focus highlights |
| `--accent-amber-soft` | `#E0A34A` | Luminous amber highlight on dark basalt |
| `--accent-ember` | `#A64628` | Subtle warm clay error/alert accent |
| `--vr-cyan` | `#22D3EE` | Framed VR vignette accent ONLY |
| `--vr-violet` | `#8B5CF6` | Framed VR/Laser vignette accent ONLY |

## 3. Typography (Bilingual Hebrew RTL + English LTR)
- **Display:** `Rubik` (600, 700, 800) — chunky, warm, rounded; supports Hebrew + Latin identically.
- **Body:** `Heebo` (400, 500, 600, 700) — crisp, warm, legible across narrow mobile viewports (`390×844`) and Hebrew RTL.
- **Handwritten / Brush Accent:** `Amatic SC` (Hebrew + Latin bold) & `Caveat` (Latin short callouts) for tagline and warm handwritten notes.
- **Monospace (Studio AST Inspector & tabular measurements only):** `JetBrains Mono` (400, 500).
- **Numerals:** `font-variant-numeric: tabular-nums` on every price (`₪`), hour, and live configurator total.

## 4. Layout, Radii & Elevation
- **Primary Target:** Mobile-first `390×844` (48×48px+ tap targets, bottom thumb-zone dock, card-stacked responsive pricing tables, zero horizontal overflow).
- **Secondary Target:** Desktop `1440×900` (max container `1240px`, generous architectural vertical spacing).
- **Radii:** Default card `16px` (`--canvas-radius`), vignette photo frames `20px`, small controls/pills `9999px`.
- **Elevation (declared once):** Soft multi-layered warm umber drop shadows (`--shadow-lodge-card`, `--shadow-lodge-lift`), scaled dynamically by the live Studio AST `--canvas-shadow-depth` multiplier. Never mix a harsh 1px dark border with a wide soft shadow on the same element.

## 5. Motion System (GPU-Only + Live Studio Tunable)
- **Curves:** `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`, `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)`, `--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1)`.
- **Default Spring:** `{ stiffness: 260, damping: 24, mass: 0.9 }` — editable live inside `?studio=1` (WF #4 DialKit).
- **Duration Ceilings:** Press feedback `120–160ms`; UI transitions `180–260ms`; drawers/sheets `300–420ms`; scroll choreography strictly scrubbed via GPU `transform`, `opacity`, and `clip-path`.
- **CSS Scroll Discipline:** Always declare `animation-timeline` **after** `animation` shorthand, and use `overflow: clip` (never `overflow: hidden`) on sticky/scroll-driven ancestors.
- **Reduced Motion:** Full `@media (prefers-reduced-motion: reduce)` end-states and Framer Motion `<MotionConfig reducedMotion="user">`.
- **Deterministic QA Hook:** `window.__motionQA = { seek(progress), getState(), reset() }` exposed for Playwright verification.

## 6. Do's & Don'ts
- **Do:** Frame all 6 venue photos + 4 native generated images inside crisp rounded/vignetted architectural frames with warm shadows and gentle tilt/depth parallax.
- **Do:** Isolate all prices, hours, opening banner, menu, and bilingual copy inside `src/data/siteConfig.ts`.
- **Do:** Leave `[ACCESSIBILITY COORDINATOR CONTACT]` visible in the Accessibility statement.
- **Don't:** Use any attached venue photo as a full-page background.
- **Don't:** Describe VR players playing in the same room/standing beside one another, or claim GO.Land is the only VR arena in the Golan or Upper Galilee.
- **Don't:** Add playable mini-games, cartoon clutter, beach/tropical imagery, cheese/dairy food photos, eyebrow pill spam, or invented prices/claims.
