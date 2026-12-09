# Design System Specification — Piyush Kumawat Portfolio

> Synced to the implemented visual architecture, CSS tokens, and `apple-design` motion rules.

---

## 1. Atmosphere & Spatial Hierarchy

- **Visual Tone:** Theatrical, restrained, tactile smoked glass over pure black.
- **Lighting Paradigm:** Singular fixed overhead theatrical spotlight emitting from top center `(50%, -90px)`, complemented only on desktop fine pointers by a subtle `95px`-proximity cursor border catch and localized `120px` specular glass glint.
- **Z-Depth Plane Stack:**
  1. Base canvas (`#000000`)
  2. Fixed 5-layer overhead spotlight (`Spotlight.jsx`, `z-1`)
  3. Floating smoked-glass monolith slab (`GlassMonolith.jsx`, `z-10`)
  4. Nested top-lit & cursor-reactive sub-cards (`LitGlassCard.jsx`, `ProfessionalStatement`)
  5. Frosted glass refraction descender layer (`PerchedSignature` `refraction`, `z-20`, sinking to `z-5` on scroll)
  6. Double-Fresnel perimeter bezels & specular crest (`z-25`–`z-27`)
  7. Crisp luminous perched ink signature (`PerchedSignature` `ink`, `z-30`, sinking to `z-5` on scroll)

---

## 2. Color Calibration & Variables (`src/styles/index.css`)

```css
:root {
  --canvas-bg: #000000;
  --spotlight-core: rgba(255, 255, 255, 0.16);
  --spotlight-mid: rgba(255, 255, 255, 0.05);
  --spotlight-outer: rgba(0, 0, 0, 0);
  --slab-shadow: 0 42px 100px -20px rgba(0, 0, 0, 0.96), 0 0 80px -15px rgba(255, 255, 255, 0.045);
}
```

### Neutral Text Hierarchy (WCAG AA `>= 4.5:1`)
- **Primary (`#FFFFFF` / `zinc-100`):** Perched signature, hero accent word, card headings, primary metric/button ink (`#09090B` on `#FFFFFF`).
- **Body (`zinc-300` / `#EDEDED`):** Statement bio, tactical button text, capability headers (`zinc-100`).
- **Secondary / Metadata (`zinc-400` / `zinc-400/80`):** Subtitles, card descriptions, capability lists, `In Progress` labels, footer copyright, bracket glyphs (`[ ]`).

### Glass Surface & Fresnel Tokens (`src/styles/glass.css`)
- **Monolith Slab (`.glass-monolith-slab`):** Vertical gradient `rgba(255,255,255,0.022 → 0.012 → 0.016)`, `border: 1px solid rgba(255,255,255,0.05)`; `.is-lit` adds `backdrop-filter: blur(22px) saturate(145%) brightness(1.04)` + `0.035` fractal noise scatter.
- **Outer Bezel & Inner Chamfer:** `1.4px` outer perimeter rim + `2.8px` inset `1.1px` cool-tinted inner chamfer (`rgba(226,236,255,0.28)`), driven by `320dvh` scroll-locked beams (`--bezel-travel`).
- **Sub-Cards (`@layer components`):**
  - `.glass-sub-card`: `rgba(255,255,255,0.04 → 0.016)`, `border-radius: 1.125rem` (`18px`).
  - `.glass-sub-card-lit`: `rgba(255,255,255,0.046 → 0.018)` showcase fill for `Education`.
  - Hover brightening (`brightness(1.12)`) scoped strictly to `a.glass-sub-card:hover, a.glass-sub-card-lit:hover` inside `@media (hover: hover) and (pointer: fine)`.

---

## 3. Typographic Architecture

### CSS `@theme` Font Stacks (`src/styles/index.css`)
- `--font-sans`: `'Geist', -apple-system, BlinkMacSystemFont, ui-sans-serif, 'Segoe UI Variable', system-ui, sans-serif`
- `--font-display`: `'Bricolage Grotesque', 'Geist', -apple-system, ui-sans-serif, sans-serif` (with `font-optical-sizing: auto`)
- `--font-mono`: `'JetBrains Mono', 'SF Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`
- `--font-serif`: `'Playfair Display', 'New York', ui-serif, serif`
- `.font-purgatory`: `'Purgatory', cursive` (self-hosted WOFF2 `/fonts/purgatory.woff2`)

### Typographic Scale
- **Perched Signature:** `clamp(2.55rem, 6vw, 5.4rem)` — `Purgatory` (`Piyush` `< 640px`, `Piyush Kumawat` `>= 640px`).
- **Hero Headline (`<h2>`):** `clamp(1.5rem, 3.8dvh, 2.5rem)`, weight `300`, `leading-[1.15]`, `tracking-[-0.025em]`, italic `Playfair Display` `400` on `"break"`.
- **Bio Statement:** `clamp(0.875rem, 1.85dvh, 1.02rem)` — `Geist`, `leading-[1.6]`.
- **Card / Degree Headings:** `clamp(0.92rem, 1.85dvh, 1.05rem)` (`Education`: `clamp(0.95rem, 1.9dvh, 1.1rem)`), `Bricolage Grotesque` `500`, `tracking-[-0.015em]`.
- **Capabilities Columns:** `13px–14px` headers (`tracking-[-0.01em]`), `11px–12px` items.
- **Tech Tags & Footer:** `0.6875rem` / `10px–11px` — `JetBrains Mono` (`tracking-[0.04em]`–`0.06em`).

---

## 4. Component Blueprints

- **`Spotlight.jsx` (`spotlight.css`):** Fixed 5-layer overhead optics (`apex-beam`, >115° smooth-stop `conical-beam`, volumetric `rays`, `280×88px` ceiling `source-pin`, `0.025` overlay grain).
- **`PerchedSignature.jsx`:** Measures live bounding box + canvas `'uma'` ink drop to set `--sig-rim`, aligning letters flush on the upper glass ledge.
- **`GlassMonolith.jsx`:** Unmounted until `'slab'`, rises unlit without backdrop blur, enables `.is-lit` + Double-Fresnel beams at `'light'`.
- **`LitGlassCard.jsx`:** Renders `<motion.a>` when clickable (`as="a"`) or static `<div>`, adds compositor-only `.glass-card-hover-glaze` opacity feedback, overlays single `view()`-driven `.glass-card-top-rim` / `.glass-card-top-glaze` once lit, and inherits CSS `::before` border catch + `::after` glass glint.
- **`ScrollThresholdCue.jsx`:** `24px` vertical `1px` light thread centered in the `~48px` chapter pause below `ProfessionalStatement`, fading out over `0px → 48px` scroll as `Education`–`Contact` emerge (`18px–78px` mobile / `24px–96px` desktop).
- **`PillButton.jsx`:** Supports `primary` (`.primary-white-pill-btn`) and `outline` (`.tactical-pill-btn`) variants with nested circular icon badge, `APPLE_SPRING` scale, `:active` touch dimming, and `focus-visible` ring.
- **`CustomCursor.jsx`:** Applies `32×32` inline SVG hardware cursors (`default`, `pointer`, `text`) on fine-pointer desktops, caches card geometry in document coordinates, and computes `95px` proximity `--mx`, `--my`, `--glow` synchronously inside Lenis's Motion-driven frame.

---

## 5. Motion & Physics Specifications

### 3-Act Entrance Timeline
1. **Act 1 (`0ms`):** `'name'` — `PerchedSignature` scales `0.93 → 1` over `0.65s`.
2. **Act 2 (`+950ms`):** `'slab'` — Monolith glides upward from `min(58vh, 540px)` over `0.95s` (`[0.22, 1, 0.36, 1]`), refraction blooms at `0.58s` delay.
3. **Act 3 (`+1950ms`):** `'light'` — Spotlight (`0.90s`), Double-Fresnel borders (`0.85s`), card rims (`0.85s`), scroll thread (`0.75s`), and `Lenis` (`duration: 1.2`, exponential ease-out, synced via Motion `frame.update`, `syncTouch: false`) activate together.

### Shared Apple Springs (`src/components/ui/apple-motion.js`)
- `APPLE_SPRING`: `{ type: 'spring', stiffness: 420, damping: 36, mass: 0.8 }` (interactive hover/tap across pills, links, cards, and child arrow nudges).
- `APPLE_REVEAL_SPRING`: `{ type: 'spring', stiffness: 320, damping: 34, mass: 0.9 }` (scroll-in reveal for `Capabilities` and `Contact`).

---

## 6. Accessibility & Responsive Floor

- **Responsive Breakpoints:**
  - `< 640px` (Mobile): `Piyush` signature, `pt-[4.75rem]`, `px-5 pt-11 pb-7` slab, `2-col` Capabilities, `0px 110px` signature recession, `18px 78px` body emergence.
  - `640px–767px` (`sm`): `Piyush Kumawat` signature, `sm:pt-[5.5rem]`, `sm:px-8 sm:pt-12 sm:pb-8` slab, `2-col` FeaturedWork, `4-col` Capabilities.
  - `>= 768px` (`md+`): `md:pt-[32dvh]`, `0px 220px` signature recession, `24px 96px` body emergence.
- **Touch & Input:** `>= 44px` tap targets on mobile, `touch-action: manipulation` on `a, button`, `@media (hover: hover) and (pointer: fine)` around CSS `:hover` rules to prevent sticky mobile hovers.
- **Reduced Motion & Transparency:** `useReducedMotion()` bypasses transforms, curtain delays, and `Lenis`; `@media (prefers-reduced-motion: reduce)` halts CSS scroll/cursor animations; `@media (prefers-reduced-transparency: reduce)` switches glass surfaces to `#111114`.
- **Viewport Safety:** Always uses `min-h-[100dvh]` (never `100vh`) and `overflow-x-clip`.
