# Project Bible — Piyush Kumawat Portfolio

> **Source of Truth** for architecture, stack, folder structure, engineering conventions, and design constraints.  
> Governed by user global rules; reflects the current finalized implementation.

---

## 1. Project Overview

- **Subject:** Piyush Kumawat ([echopiyush.me](https://echopiyush.me))
- **Profile:** Final-year B.Tech Computer Science & Engineering student, Parul University, Vadodara, India (`2023 – 2027`)
- **Domain Focus:** Offensive security, penetration testing, API & password security tooling (`HashTrace`, `Wraith`), HackTheBox / TryHackMe labs, HTB CPTS (In Progress)
- **Audience:** Security engineering leads, penetration testing teams, technical recruiters
- **Design Philosophy:** Pure `#000000` stage, singular fixed overhead spotlight, smoked frosted-glass monolith, dual-plane perched `Purgatory` signature, Apple-calibrated critically damped springs, and hardware-plane SVG cursor light catch.

---

## 2. Tech Stack

| Layer | Technology | Details / Version |
|---|---|---|
| **Runtime & Build** | Node.js + Vite | React `19.3.1` SPA, Vite `8.4.1` (`@vitejs/plugin-react` `6.3.1`) |
| **Language** | JavaScript (ESNext / JSX) | Lightweight iteration with editor `@types/react` hints |
| **Styling** | Tailwind CSS v4 | `@tailwindcss/vite` `4.3.5`, `@theme` tokens, `@layer components` |
| **Custom CSS** | Vanilla CSS | Overhead spotlight cone, Double-Fresnel bevels, `scroll(root)` / `view()` optics |
| **Animation Engine** | Framer Motion | `14.14.0` critically damped springs (`APPLE_SPRING`), 3-act curtain reveal |
| **Smooth Scroll** | Lenis | `1.3.30` wheel smoothing (`duration: 1.2`, exponential ease-out, synced via Motion `frame.update`, `syncTouch: false`) |
| **Icons** | Lucide React | `1.87.0` (`1.5px–1.6px` stroke) + minimal geometric GitHub/LinkedIn SVGs |
| **Typography** | Self-hosted WOFF2 + Google Fonts | `Purgatory` (WOFF2), `Bricolage Grotesque`, `Geist`, `Playfair Display` (Italic), `JetBrains Mono` |
| **Linter** | Oxlint | `1.96.0` (`react`, `oxc` plugins) |
| **Package Manager** | npm | Single static `dist/` build, zero runtime secrets |

---

## 3. Strict Aesthetic Constraints

1. **NO Emojis:** Zero emojis in code, copy, tags, or UI. Use technical icons or clean typography.
2. **NO Banned Fonts:** Never use `Inter`, `Roboto`, `Arial`, `Times New Roman`, or `Georgia` (including CSS fallback chains).
3. **NO Three.js / WebGL:** Pure CSS optics + GPU compositor `transform`/`opacity` so low-powered laptops render smoothly.
4. **NO AI Clichés:** Avoid buzzwords (*"Elevate"*, *"Seamless"*, *"Unleash"*, *"Passionate"*, *"Supercharge"*).
5. **Hero Inside Monolith:** Centered editorial headline (`"break"` serif accent), concise subtitle, primary `Resume` CTA, quick profile links, and bio statement framed cleanly inside the upper lit monolith.
6. **Ambient Tinted Depth:** Use multi-layered canvas-tinted shadows and Fresnel edge reflections rather than generic flat drop shadows.
7. **Balanced Project Layout:** `FeaturedWork` pairs a 2-column security project grid (`HashTrace`, `Wraith`) with a 2-column Hashnode write-up grid (`HashTrace` article, `HackTheBox` walkthrough), followed by a borderless 2×2 `HandsOnPractice` matrix, 4-column `Capabilities`, `Education` (with coursework & certifications), and `Contact`.
8. **Apple-Grade Motion & Hover:** Every transition uses critically damped springs or `cubic-bezier(0.32, 0.72, 0, 1)` — never linear curves, never unguarded `:hover` highlights on static elements or touch devices.

---

## 4. Visual Architecture

### A. The Lighting Model (`Spotlight.jsx`)
- Fixed top-apex theatrical spotlight (`position: fixed; inset: 0; z-index: 1;`) over pure `#000000` (`--canvas-bg`).
- Remains off until Act 3 (`stage === 'light'`), then expands downward with a radial wash, >115° conical beam, volumetric light shafts, ceiling hotspot pin, and film-grain dither.

### B. The Monolith Glass Slab (`GlassMonolith.jsx`)
- Centered container (`max-w-[1200px]`), starting at `pt-[4.75rem]` (mobile), `sm:pt-[5.5rem]`, `md:pt-[32dvh]` (desktop).
- Rises unlit during Act 2 (`stage === 'slab'`) after silent pre-mount during Acts 0–1 without `backdrop-filter` or `mask-composite` overlays for locked frame rates; enables a bounded `360px` upper frosted prism (`.glass-monolith-frost`, `6px` blur), interior caustics, and Double-Fresnel `320dvh` scroll beams in Act 3 (`stage === 'light'`).

### C. Dual-Plane Perched Signature (`PerchedSignature.jsx`)
- `Purgatory` WOFF2 (`/fonts/purgatory.woff2`) positioned dynamically on `--sig-rim` via DOM/canvas baseline measurement (`ResizeObserver` + `document.fonts`).
- Shows `"Piyush"` below `640px` and `"Piyush Kumawat"` at `640px+` (`aria-label="Piyush Kumawat"` preserved).
- Splits via fixed rim-clip containers between crisp upper ink (`z-30` above rim) and a permanent behind-slab frosted plane (`z-5` behind `z-10`), gliding down through `.glass-monolith-frost` via `animation-timeline: scroll(root)` (`0% 110px` mobile, `0% 180px` desktop) with an `rAF` `--sig-scroll` fallback.

### D. 3-Act Entrance & Scroll Handoff (`App.jsx`, `ScrollThresholdCue.jsx`)
- Sequence after `Purgatory` readiness: `'name'` (`0ms`) → `'slab'` (`+950ms`) → `'light'` (`+1950ms`); jumps directly to `'light'` under `prefers-reduced-motion: reduce`.
- A `24px` vertical glowing light thread (`ScrollThresholdCue`) sits in the chapter pause below `ProfessionalStatement` and fades out over `0px → 48px` scroll as `FeaturedWork`–`Contact` emerge cleanly (`18px → 78px` mobile / `24px → 96px` desktop) via `scroll(root)` when scrollable.

### E. Hardware SVG Cursor & Border Catch (`CustomCursor.jsx`)
- Active only on desktop fine pointers (`(hover: hover) and (pointer: fine)`).
- Uses native `32×32` inline SVG cursors (`default` bead, `pointer` ring, `text` beam) for `0ms` hardware latency, paired with a batched `rAF` proximity tracker (`95px` radius) driving `1px` card border catch (`::before`) and `120px` inner glass glint (`::after`).

---

## 5. Folder & File Structure

```text
d:\Projects\masti\
├── public/
│   ├── fonts/
│   │   └── purgatory.woff2             # Self-hosted signature font
│   ├── _headers                        # Cloudflare Pages security & cache headers
│   ├── favicon.svg                     # Monospace PK monogram icon
│   ├── resume.pdf                      # CV PDF (disallowed in robots.txt)
│   ├── *.pdf                           # View-only certification PDFs (inline + noindex)
│   ├── robots.txt                      # Search indexing rules for echopiyush.me
│   └── sitemap.xml                     # Root URL sitemap
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── GlassMonolith.jsx       # Floating slab, 3-act rise & Double-Fresnel bezels
│   │   │   ├── PerchedSignature.jsx    # Dual-plane Purgatory signature & scroll sink
│   │   │   ├── ScrollThresholdCue.jsx  # Self-vanishing vertical light thread cue
│   │   │   └── Spotlight.jsx           # Fixed top-apex 5-layer spotlight optics
│   │   ├── sections/
│   │   │   ├── Hero.jsx                # Headline, subtitle, Resume CTA, quick links
│   │   │   ├── ProfessionalStatement.jsx # Bio sub-card
│   │   │   ├── Education.jsx           # Degree, coursework & certifications plaque
│   │   │   ├── FeaturedWork.jsx        # Security project grid + Hashnode write-up grid
│   │   │   ├── HandsOnPractice.jsx     # 2×2 labs, TryHackMe rank, Forage & Packet Tracer
│   │   │   ├── Capabilities.jsx        # 4-column offensive security & tooling matrix
│   │   │   └── Contact.jsx             # Closing footer, email CTA & platform links
│   │   └── ui/
│   │       ├── apple-motion.js         # Shared Apple spring presets & gesture variants
│   │       ├── CustomCursor.jsx        # Hardware SVG cursor toggle & proximity glow
│   │       ├── Icons.jsx               # Custom GitHub & LinkedIn stroke SVGs
│   │       ├── LitGlassCard.jsx        # Top-lit smoked glass card (`view()` + spring)
│   │       ├── PillButton.jsx          # Primary & tactical pill link with icon badge
│   │       ├── profile-links.js        # Single source for Hero & Contact profile pills
│   │       └── TechTag.jsx             # Monospace bracketed tag badge
│   ├── data/
│   │   └── portfolio-content.js        # Single data source for all copy & URLs
│   ├── hooks/
│   │   └── useSpotlightState.js        # Act 3 spotlight state context hook
│   ├── styles/
│   │   ├── glass.css                   # Monolith, @layer components, scroll & cursor CSS
│   │   ├── index.css                   # Tailwind v4 @theme tokens, base & scrollbar rules
│   │   └── spotlight.css               # Apex beam, conic shafts & grain dither
│   ├── App.jsx                         # Stage state machine & layout composition
│   └── main.jsx                        # React 19 root mount
├── .gitignore
├── .node-version                       # Pins Node 22.12.0 for Vite 8 builds (Cloudflare Pages)
├── .oxlintrc.json                      # Oxlint config (`react`, `oxc`)
├── DESIGN.md                           # Visual & motion token specification
├── PROJECT_BIBLE.md                    # This document
├── README.md                           # Setup, scripts & project overview
├── index.html                          # Preload, Google Fonts, canonical & OG tags
├── package.json
└── vite.config.js
```

---

## 6. Code Style & Engineering Rules

1. **One Concern per File:** Separate content data (`portfolio-content.js`), layout choreography, sections, and reusable UI primitives.
2. **Naming Conventions:**
   - React components: `PascalCase.jsx`
   - Hooks: `useCamelCase.js`
   - Utilities, styles, data: `kebab-case.js` or `kebab-case.css`
3. **Motion Parameters (`apple-motion.js`):**
   - Interactive spring: `{ type: 'spring', stiffness: 420, damping: 36, mass: 0.8 }`
   - Section reveal spring: `{ type: 'spring', stiffness: 320, damping: 34, mass: 0.9 }`
   - Pill hover/tap scale: `1.02` / `0.965`; card hover lift / tap scale: `y: -2` / `0.988`; arrow micro-nudge synced via Framer Motion variants.
   - Animate ONLY `transform` and `opacity` (never CSS `width`, `height`, or `transition: all` against springs).
4. **Accessibility & Device Parity:**
   - Interactive touch targets `>= 44px` on touch viewports (`min-h-[44px]`), `touch-action: manipulation` on `a, button`.
   - `focus-visible` ring (`ring-1 ring-white/40` / `white/35`) on all interactive controls.
   - Guard all motion with `useReducedMotion()`, `@media (prefers-reduced-motion: reduce)`, `@media (prefers-reduced-transparency: reduce)`, and `@media (hover: hover) and (pointer: fine)` (and keep `Lenis` wheel-only with `syncTouch: false`).
   - Semantic HTML landmarks (`<header>`, `<main>`, `<section>`, `<nav>`, `<footer>`) with `sr-only` `<h2>` hierarchy (`h1 → h2 → h3`) and WCAG AA contrast (`>= 4.5:1`).

---

## 7. Git & Verification Guidelines

- Conventional commit format: `feat:`, `fix:`, `style:`, `refactor:`, `chore:`, `docs:`.
- `.env*`, `node_modules`, `dist`, and `.agents` stay ignored in `.gitignore`.
- Dead code deleted immediately; never commented out.
- Verify every change with `npm run lint` (`0` warnings, `0` errors) and `npm run build`.
