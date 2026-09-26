# Design System Specification — Piyush Kumawat Executive Portfolio

> Derived from approved design preview mockups and `/stitch-design-taste`, `/apple-design`, `/high-end-visual-design`, `/color-system`.

---

## 1. Atmosphere & Vibe

- **Visual Tone:** Theatrical, architectural, tactile, high-agency engineering.
- **Lighting Paradigm:** Singular overhead theatrical spotlight emitting from viewport apex `(x: 50%, y: 0)`.
- **Canvas Depth:** Multi-plane spatial hierarchy:
  1. Base canvas (infinite black/obsidian plane)
  2. Fixed ambient apex cone (atmospheric light)
  3. Floating glass monolith (refracting light, casting occlusion shadow)
  4. Content plane (razor-sharp typography, telemetry, sub-cards)
  5. Perched signature layer (elevated z-index connecting light source to monolith)

---

## 2. Color Calibration & Variables

### Canvas Toggle System
```css
/* Variant A: Pure Black (Default) */
:root, [data-canvas="black"] {
  --canvas-bg: #000000;
  --spotlight-core: rgba(255, 255, 255, 0.14);
  --spotlight-mid: rgba(255, 255, 255, 0.04);
  --spotlight-outer: rgba(0, 0, 0, 0);
  --slab-bg: rgba(255, 255, 255, 0.025);
  --slab-border-top: rgba(255, 255, 255, 0.22);
  --slab-border-side: rgba(255, 255, 255, 0.07);
  --slab-border-bottom: rgba(255, 255, 255, 0.12);
  --slab-shadow: 0 35px 80px -15px rgba(0, 0, 0, 0.95), 0 0 50px -10px rgba(255, 255, 255, 0.03);
}

/* Variant B: Deep Obsidian */
[data-canvas="obsidian"] {
  --canvas-bg: #09090b;
  --spotlight-core: rgba(240, 243, 250, 0.12);
  --spotlight-mid: rgba(230, 235, 245, 0.035);
  --spotlight-outer: rgba(9, 9, 11, 0);
  --slab-bg: rgba(255, 255, 255, 0.03);
  --slab-border-top: rgba(255, 255, 255, 0.24);
  --slab-border-side: rgba(255, 255, 255, 0.08);
  --slab-border-bottom: rgba(255, 255, 255, 0.14);
  --slab-shadow: 0 40px 90px -20px rgba(0, 0, 0, 0.98), 0 0 60px -15px rgba(255, 255, 255, 0.04);
}
```

### Neutral Text Hierarchy
- **Text Primary (Headlines, Name):** `#EDEDED` (High-contrast pure off-white, never pure #FFF)
- **Text Secondary (Body, Descriptions):** `#A1A1AA` (Muted Zinc-400)
- **Text Tertiary (Labels, Metadata, Section Numbers):** `#71717A` (Zinc-500)
- **Text Faint (Borders, Rules, Monospace brackets):** `#3F3F46` (Zinc-700)

### Accent & Highlight Tokens
- **Accent Light / Specular:** `rgba(255, 255, 255, 0.9)` for apex hair-edges
- **Sub-card Fill:** `rgba(255, 255, 255, 0.02)` with `rgba(255, 255, 255, 0.06)` border
- **Sub-card Hover Fill:** `rgba(255, 255, 255, 0.04)` with `rgba(255, 255, 255, 0.12)` border

---

## 3. Typographic Architecture

| Font Family | Weights | Role | Rules |
|---|---|---|---|
| **Playfair Display** | 400 Italic, 600 Italic | Signature Name, Editorial Emphasis ("break", "crafted") | Never use upright. Always italic. Tracking: `-0.01em` |
| **Geist Sans** | 400, 500, 600 | Headlines, Body Text, Bio, Project Titles | Clean geometric Grotesk. Letter spacing: `-0.02em` for H1/H2 |
| **JetBrains Mono** | 400, 500 | Section Headers `[ 01 // ]`, Telemetry, Tech Pills, Metadata | All uppercase for section headers. Tracking: `+0.12em` |

### Typographic Scale
- **Signature Perched Name:** `clamp(2.5rem, 5vw, 3.75rem)` — Playfair Display Italic
- **Primary Hero Headline:** `clamp(1.75rem, 3.5vw, 2.5rem)` — Geist Sans SemiBold
- **Section Headers:** `0.75rem` (`12px`) — JetBrains Mono, `uppercase tracking-[0.14em]`
- **Project Titles:** `1.25rem` (`20px`) — Geist Sans Medium
- **Body Copy:** `0.9375rem` (`15px`) — Geist Sans Regular, `leading-relaxed`
- **Telemetry Numbers:** `1.125rem` (`18px`) — JetBrains Mono SemiBold
- **Tag Pills:** `0.6875rem` (`11px`) — JetBrains Mono Regular

---

## 4. Component Architectural Blueprints

### A. The Fixed Top-Apex Spotlight (`Spotlight.jsx`)
- Position: `fixed`, `top: 0`, `left: 50%`, `transform: translateX(-50%)`, `pointer-events: none`, `z-index: 0`.
- Dimensions: `width: 100vw; max-width: 1200px; height: 900px;`
- Gradient definition:
  ```css
  background: radial-gradient(
    60% 70% at 50% 0%,
    var(--spotlight-core) 0%,
    var(--spotlight-mid) 45%,
    var(--spotlight-outer) 100%
  );
  ```
- Sub-layer: Downward beam cone with linear mask to soften sides.

### B. The Monolith Glass Slab (`GlassMonolith.jsx`)
- Width: `w-full max-w-[660px] md:max-w-[700px]`
- Margins: `mx-auto mt-24 mb-32 px-6 py-10 md:px-10 md:py-14`
- Corner radius: `rounded-[2.5rem]` (`40px`)
- Backdrop filter: `backdrop-blur-[24px]`
- Machined Double-Bezel Border:
  - Gradient border via `border border-transparent` with gradient background clip or pseudo-element
  - Inset specular highlight: `box-shadow: inset 0 1px 1px 0 rgba(255, 255, 255, 0.18)`
  - Ambient shadow: `var(--slab-shadow)`

### C. Fading Section Header (`SectionHeader.jsx`)
- Format: `[ {number} // {TITLE} ]`
- Styling: JetBrains Mono, uppercase, `text-zinc-400`
- Decorative Rule: A horizontal hairline (`h-[1px]`) stretching to the right, using `mask-image: linear-gradient(to right, white, transparent)` to dissolve into the glass slab.

### D. Reusable Glass Sub-Card (`GlassCard.jsx`)
- Background: `bg-white/[0.02] hover:bg-white/[0.04]`
- Border: `border border-white/[0.06] hover:border-white/[0.14]`
- Radius: `rounded-2xl`
- Padding: `p-6`
- Transition: `transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]`

### E. Tactical Pill Button (`PillButton.jsx`)
- Shape: `rounded-full px-5 py-2.5`
- Border: `border border-white/20 hover:border-white/50`
- Fill: `bg-white/[0.04] hover:bg-white/[0.08]`
- Nested Icon: Circular micro-container (`w-6 h-6 rounded-full bg-white/10 flex items-center justify-center ml-2`)
- Motion: `whileHover={{ scale: 1.02 }}` and `whileTap={{ scale: 0.98 }}`

---

## 5. Motion & Physics Specifications

- **Default Spring Physics:**
  ```javascript
  export const springSmooth = {
    type: "spring",
    stiffness: 100,
    damping: 20,
    mass: 1
  };
  ```
- **Scroll Reveal Config:**
  ```javascript
  export const fadeInUp = {
    initial: { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-40px" },
    transition: springSmooth
  };
  ```
- **3D Tilt Physics:** Max `tiltAngle = 2.5deg` to preserve tactile realism without distortion.

---

## 6. Accessibility & Responsive Floor

- Minimum touch target: `44px` on all buttons and interactive anchors.
- Mobile collapse: Below `768px`, monolith padding adjusts to `px-5 py-8`, asymmetric cards stack vertically with `gap-4`.
- Never use `h-screen`; always use `min-h-[100dvh]`.
- All text meets WCAG AA contrast (minimum 4.5:1 against glass fill).
