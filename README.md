# Kunal Mamgai — Engineering Portfolio

Production portfolio built with **React 18**, **Vite**, **TypeScript**, **Tailwind CSS** (CSS-variable theme tokens on an `8px` spacing scale), **Framer Motion**, **React Router**, and **Three.js** (`@react-three/fiber` + `@react-three/drei`).

## Architecture Highlights

- **Editorial Minimal Theme (Dark + Light):** CSS custom properties in [src/index.css](src/index.css) paired with Tailwind tokens in [tailwind.config.ts](tailwind.config.ts), synced with `prefers-color-scheme` and an explicit header toggle ([useTheme.ts](src/hooks/useTheme.ts)).
- **Lazy 3D Hero with Graceful Fallback:** [HeroScene3D.tsx](src/components/sections/HeroScene3D.tsx) renders a single architectural wireframe + faceted prism centerpiece (`React.lazy` + `Suspense` + [ErrorBoundary.tsx](src/components/ui/ErrorBoundary.tsx)). Automatically falls back to [hero-fallback.svg](src/assets/hero-fallback.svg) on low-power devices, WebGL context failures, or `prefers-reduced-motion: reduce` ([useWebGLSupport.ts](src/hooks/useWebGLSupport.ts)).
- **Typed Content Layer (`/src/data`):** Edit project case studies, hackathons, skills, bio copy, and social links without modifying UI components.
- **Accessible & Responsive:** Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`), skip-to-content link, modal focus trapping + `Escape` focus restoration ([Modal.tsx](src/components/ui/Modal.tsx)), WCAG AA contrast, and `jsx-a11y` lint enforcement.

## Folder Structure

```text
├── public/                 # Favicon, Open Graph PNG, robots.txt, sitemap.xml
├── src/
│   ├── assets/             # WebP + JPEG portrait, static hero fallback SVG
│   ├── components/
│   │   ├── ui/             # Reusable primitives (Button, Badge, Modal, ErrorBoundary, ThemeToggle)
│   │   └── sections/       # Hero, HeroScene3D, Projects, ProjectDetailModal, Hackathons, Skills, About, Contact, Footer
│   ├── data/               # Typed content files (site.ts, projects.ts, achievements.ts, skills.ts, about.ts)
│   ├── hooks/              # useTheme, useReducedMotion, useWebGLSupport
│   └── lib/                # cn helper and reduced-motion Framer Motion variants
├── tailwind.config.ts      # Design tokens (colors, 8px spacing scale, fonts, radii)
├── vercel.json             # SPA rewrites for React Router & immutable asset cache headers
└── vite.config.ts          # Path alias + Rolldown vendor/Three.js bundle splitting
```

## Remaining `TODO` Items Before Public Launch

All placeholder items are explicitly marked `TODO` in the data/static files:

1. **Resume PDF:** Place your compiled PDF at `public/resume.pdf` ([src/data/site.ts](src/data/site.ts)).
2. **Tagline:** Customize `siteConfig.tagline` in [src/data/site.ts](src/data/site.ts) if desired.
3. **Mobile Project & Skills:** Replace `todo-mobile-product` in [src/data/projects.ts](src/data/projects.ts) and confirm `Mobile` stack tags in [src/data/skills.ts](src/data/skills.ts).
4. **Live Links & Verified Benchmarks:** Add hosted demo URLs and any verified metrics in [src/data/projects.ts](src/data/projects.ts) plus update `todo-hackathon-slot` in [src/data/achievements.ts](src/data/achievements.ts).
5. **Production Domain:** Update canonical URLs in [index.html](index.html), [public/robots.txt](public/robots.txt), and [public/sitemap.xml](public/sitemap.xml) if using a custom domain instead of `kunalmamgai.vercel.app`.

## Commands

```bash
npm install          # Install dependencies
npm run dev          # Start local dev server
npm run typecheck    # Strict TypeScript check
npm run lint         # ESLint + react-hooks + jsx-a11y check
npm run format       # Prettier formatting
npm run format:check # Verify Prettier formatting
npm run build        # Typecheck + Vite production build (dist/)
npm run preview      # Preview production build locally
```

## Deploy (Vercel)

[vercel.json](vercel.json) is preconfigured for Vite (`npm run build` -> `dist/`), React Router SPA rewrites (`/projects/:slug`), and long-lived asset caching:

```bash
vercel --prod
```

## Engineering Memory (Forge)

This repository is linked via `.git/hooks/post-commit` to local **Forge** (`~/.forge/forge.db`), automatically recording new commits into the project engineering timeline.
