# Project Bible — Piyush Kumawat Executive Portfolio

> **Source of Truth** for architecture, stack, design tokens, folder structure, and conventions.  
> Governed by user global rules. In any conflict, this Bible wins.

---

## 1. Project Overview

- **Subject:** Piyush Kumawat
- **Profile:** Cybersecurity & Systems Engineering Undergraduate, Parul University (B.Tech CSE, 2023–2027)
- **Domain Focus:** Low-level security, systems architecture, binary analysis, network telemetry, applied cryptography
- **Audience:** Elite tech recruiters, security engineering leads, technical founders
- **Design Philosophy:** Theatrical physical lighting, fixed top-apex spotlight, floating glass monolith slab, perched signature name. Not a generic dark SaaS template.
- **Reference Spec:** Approved preview mockups in project root (`preview_exact_apex_and_name_1790365374826.jpg`, `preview_1_apex_spotlight_1789234807456.jpg`, `preview_card_fading_header_1790365666948.jpg`).

---

## 2. Tech Stack

| Layer | Technology | Details / Version |
|---|---|---|
| **Runtime & Build** | Node.js + Vite | React 19 SPA, blazing fast HMR |
| **Language** | JavaScript (ESNext / JSX) | High-velocity design iteration, zero type boilerplate |
| **Styling** | Tailwind CSS v4 | CSS `@theme` tokens, modern utility syntax |
| **Custom CSS** | Vanilla CSS | Physical spotlight radial cone, glass refraction, double-bezel borders |
| **Animation Engine** | Framer Motion | Spring physics (`stiffness: 100, damping: 20`), `useScroll`, `useTransform` |
| **Icons** | Lucide React | Clean, 1.5px stroke, 16–20px sizing |
| **Typography** | Self-hosted WOFF2 | Playfair Display (Italic), Geist Sans, JetBrains Mono |
| **Package Manager** | npm | Clean dependency tree |
| **Deployment Target** | Vercel | Static production build |

---

## 3. Strict Aesthetic Constraints (Anti-Patterns)

The following are **STRICTLY FORBIDDEN** in this codebase:
1. **NO Emojis:** Zero emojis in code, text, tags, or UI. Use minimalist technical icons or monospace labels only.
2. **NO Banned Fonts:** Never use Inter, Roboto, Arial, Times New Roman, Georgia, or system fallbacks for display.
3. **NO Three.js / WebGL:** Must load instantly (<1s) on low-powered recruiter laptops without GPU throttling.
4. **NO AI Clichés:** Banned copy words: *"Elevate"*, *"Seamless"*, *"Unleash"*, *"Passionate"*, *"Supercharge"*.
5. **NO Centered Hero:** Hero content must have asymmetrical tension and precise left/editorial alignment.
6. **NO Generic Drop Shadows:** No harsh `rgba(0,0,0,0.5)` shadows. Use multi-layered ambient occlusions tinted to canvas.
7. **NO Symmetrical 3-Column Grids:** Project cards must use an asymmetrical Bento layout (1 flagship full-width, 2 secondary cards).
8. **NO Standard Linear Transitions:** All movement must use Apple-grade spring physics or cubic-bezier curves (`cubic-bezier(0.32, 0.72, 0, 1)`).

---

## 4. Visual Architecture

### A. The Lighting Model
- **Fixed Top-Apex Spotlight:** Positioned at `top: 0; left: 50%; transform: translateX(-50%)`. Fixed in viewport. Does not scroll with content.
- **Lighting Dynamics:** The spotlight casts ambient glow onto the canvas and creates dramatic lighting behind the glass monolith.
- **Canvas Options (CSS Variable Toggle):**
  - `--canvas-bg: #000000` (Pure Black)
  - `--canvas-bg: #09090b` (Deep Obsidian)
  - Swappable via `data-canvas="black"` vs `data-canvas="obsidian"` attribute on `<html>`.

### B. The Monolith Glass Slab
- Centered container (`max-w-[640px] md:max-w-[700px]`), floating on the canvas.
- Machined double-bezel edge: outer highlight ring, subtle border gradient, inner inset glow, deep ambient occlusion shadow.
- Material: High-refraction blur (`backdrop-blur-2xl bg-white/[0.03]`).

### C. The Perched Script Name
- "Piyush Kumawat" in Playfair Display Italic perched directly across the top border of the glass slab (`translate-y-[-50%]`).
- Serves as the anchor connecting the fixed apex light cone to the physical glass surface.

---

## 5. Folder & File Structure

```
d:\Projects\masti\
├── .agents/                      # Agent skills (apple-design, motion-framer, etc.)
├── public/
│   ├── fonts/                    # Self-hosted WOFF2 fonts
│   ├── resume.pdf                # Resume placeholder / actual PDF
│   └── favicon.svg               # Minimalist monogram favicon
├── src/
│   ├── assets/                   # SVG marks, textures
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Spotlight.jsx           # Fixed top-apex theatrical lighting
│   │   │   ├── GlassMonolith.jsx       # Floating glass slab container
│   │   │   └── SectionHeader.jsx       # Fading [ 01 // TITLE ] rule
│   │   ├── sections/
│   │   │   ├── Hero.jsx                # Perched name, headline, primary CTA
│   │   │   ├── ProfessionalStatement.jsx
│   │   │   ├── Education.jsx           # University & degree card
│   │   │   ├── Metrics.jsx             # Monospace telemetry bar
│   │   │   ├── FeaturedWork.jsx        # Asymmetrical project grid (Hashtrace)
│   │   │   ├── Research.jsx            # Low-level systems research cards
│   │   │   ├── Writing.jsx             # Technical articles
│   │   │   ├── Capabilities.jsx        # 4-column tech matrix
│   │   │   ├── Certifications.jsx      # Security credentials
│   │   │   └── Contact.jsx             # Minimalist handles & mail link
│   │   └── ui/
│   │       ├── GlassCard.jsx           # Nested double-bezel sub-card
│   │       ├── TechTag.jsx             # Monospace pill badge
│   │       ├── PillButton.jsx          # Outlined tactile button with nested icon
│   │       └── TiltCard.jsx            # 3D pointer-tracking perspective card
│   ├── hooks/
│   │   ├── useMousePosition.js         # Subtle 3D tilt tracking
│   │   └── useReducedMotion.js         # Accessibility fallback
│   ├── data/
│   │   └── portfolio-content.js        # Single data source for all text & items
│   ├── styles/
│   │   ├── index.css                   # Tailwind v4 @theme, global styles
│   │   ├── spotlight.css               # Theatrical cone gradient & blend modes
│   │   └── glass.css                   # Physical glassmorphism & borders
│   ├── App.jsx                         # Main container composition
│   └── main.jsx                        # React root mount
├── .env.example
├── .gitignore
├── DESIGN.md                           # Design token specification
├── PROJECT_BIBLE.md                    # This document
├── index.html
├── package.json
└── vite.config.js
```

---

## 6. Code Style & Engineering Rules

1. **One Concern per File:** Separate data (`portfolio-content.js`), layout primitives, and section views.
2. **File Size Target:** Under 250 lines per file.
3. **Naming Conventions:**
   - React components: `PascalCase.jsx`
   - Hooks: `useCamelCase.js`
   - Utilities, styles, data: `kebab-case.js` or `kebab-case.css`
4. **Motion Parameters:**
   - Default spring: `{ stiffness: 100, damping: 20, mass: 1 }`
   - Hover scale: `1.015` to `1.02`
   - Active tap scale: `0.98`
   - Animate ONLY `transform` and `opacity` for 120fps hardware acceleration.
5. **Accessibility:**
   - Interactive touch targets ≥ 44px (`min-h-[44px] min-w-[44px]`).
   - Check `useReducedMotion()` to disable physical transforms for motion-sensitive users.
   - Semantic HTML tags (`<header>`, `<main>`, `<section>`, `<nav>`, `<footer>`).

---

## 7. Git & Commit Guidelines

- Conventional commit format: `feat:`, `fix:`, `style:`, `refactor:`, `chore:`.
- `.env` in `.gitignore`.
- Dead code deleted immediately; never commented out.
