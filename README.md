# Piyush Kumawat — Portfolio

Personal portfolio for **Piyush Kumawat** ([echopiyush.me](https://echopiyush.me)) — final-year Computer Science & Engineering undergraduate focused on offensive security, penetration testing, and exploit tooling.

Built as a fast static React SPA featuring a pure `#000000` canvas, fixed top-apex theatrical spotlight, floating smoked-glass monolith, dual-plane `Purgatory` signature, GPU compositor scroll animations (`scroll(root)` / `view()`), critically damped Apple spring interactions, and hardware-plane SVG cursors with proximity card border catch.

---

## Tech Stack

- **Framework:** React 19 (`19.2.8`) + Vite 8 (`8.3.0`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) + custom optical glass & spotlight CSS
- **Motion:** Framer Motion 13 (`13.4.4`) + CSS `animation-timeline`
- **Icons:** Lucide React (`1.48.0`) + minimal geometric brand SVGs
- **Linter:** Oxlint (`1.81.0`)

---

## Local Setup & Scripts

```bash
npm install
```

| Command | Purpose |
|---|---|
| `npm run dev` | Start Vite dev server with HMR |
| `npm run lint` | Run `oxlint` across source files |
| `npm run build` | Build production static bundle to `dist/` |
| `npm run preview` | Preview the production build locally |

*(No backend, database, or runtime environment variables are required. Automated test suites are intentionally omitted for this static site; `npm run lint` and `npm run build` serve as verification.)*

---

## Updating Content & Assets

- **All text, projects, skills, and links:** Edit [src/data/portfolio-content.js](src/data/portfolio-content.js).
- **Link placement & icons:** Configured in [src/components/ui/profile-links.js](src/components/ui/profile-links.js).

---

## Deployment

Run `npm run lint && npm run build` and deploy the generated `dist/` folder to any static host (e.g., Vercel or Cloudflare Pages)

For full architectural rules and visual tokens, see [PROJECT_BIBLE.md](PROJECT_BIBLE.md) and [DESIGN.md](DESIGN.md).