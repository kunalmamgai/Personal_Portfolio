# Kunal Mamgai — Engineering Portfolio

Interactive narrative developer portfolio for **Kunal Mamgai** (Second-year B.Tech CSE student at VIT Bhopal University & Winner of Smart VIT Hackathon 2026 — Top 10 / 174), built with **Next.js 15 (App Router)**, **React 18**, **TypeScript**, **Tailwind CSS**, **GSAP + ScrollTrigger**, and **Lenis** smooth scrolling.

- **Production URL:** [kunalmamgai.vercel.app](https://kunalmamgai.vercel.app/)
- **Resume:** [public/resume.pdf](public/resume.pdf) (`/resume.pdf`)
- **Deep-Dive Technical Reference:** [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)

---

## Highlights

- **Interactive Liquid Reveal Hero:** Stacks pupil-aligned `896×1200` portraits ([dev-base.webp](public/images/dev-base.webp) and [dev-hacker.webp](public/images/dev-hacker.webp)) over animated SVG topographic contours, blending via an offscreen 4-canvas pipeline and `#gooey-edge` SVG filter on pointer/touch drag, plus an accessible `DEV` / `HACKER` radial `clip-path` toggle.
- **Scroll-Choreographed Narrative:** Transitions smoothly from light bone (`#F4F4F0`) to dark obsidian (`#0B1113`), draws a calligraphic SVG signature, animates teal manifesto wipes, and pins a desktop horizontal hackathon collage with counter-parallax cards.
- **Projects Hall of Fame & Static Case Studies:** Filters 8 engineering builds across `All`, `Full-Stack`, `AI / Agents`, and `Systems & IoT`, crossfading bespoke geometric emblems into SVG architecture previews on hover/focus with both an accessible quick-view modal and statically pre-rendered `/projects/[slug]` pages.
- **Strict TypeScript, Accessibility & Motion Guardrails:** Enforces `strict` TypeScript (`noUnusedLocals`, `noUnusedParameters`), ESLint (`next/core-web-vitals`, `next/typescript`), skip-to-content navigation, modal focus trapping, and complete `prefers-reduced-motion` degradation.

---

## Tech Stack

| Layer                      | Technologies                                                                                                      |
| :------------------------- | :---------------------------------------------------------------------------------------------------------------- |
| **Framework & Runtime**    | Next.js `^15.5.29` (App Router, SSG via `generateStaticParams`), React `^18.3.1`                                  |
| **Language**               | TypeScript `^6.0.3` (`strict: true`, `allowJs: false`)                                                            |
| **Styling & Tokens**       | Tailwind CSS `^3.4.19`, PostCSS `^8.5.34`, custom `8px` spacing scale in [tailwind.config.ts](tailwind.config.ts) |
| **Motion & Smooth Scroll** | GSAP `^3.15.1` (`ScrollTrigger`), Lenis `^1.3.30`                                                                 |
| **UI & Icons**             | Lucide React `^1.86.0`, Simple Icons `^16.40.0`, custom SVG emblems & architectural previews                      |
| **Quality & Tooling**      | ESLint `^9.39.4`, `eslint-config-next`, Prettier `^3.10.1`, Vercel deployment config                              |

---

## Page Narrative & Section Architecture

The landing route ([src/app/page.tsx](src/app/page.tsx)) renders a fixed [Navbar](src/components/sections/Navbar.tsx), 8 sequential sections inside `<main id="main-content">`, and [Footer](src/components/sections/Footer.tsx):

| Order | Section / Anchor                         | Component                                                                          | Summary                                                                                                                                                                                                                                                               |
| :---- | :--------------------------------------- | :--------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `00`  | Hero (`#top`)                            | [HackerRevealHero.tsx](src/components/sections/HackerRevealHero.tsx)               | 4-canvas gooey liquid mask (`pointermove` / `touchmove`), `#gooey-edge` filter, `IntersectionObserver` pause, and `DEV` / `HACKER` radial toggle.                                                                                                                     |
| `01`  | Theme & Signature (`#signature-section`) | [SignatureMarqueeSection.tsx](src/components/sections/SignatureMarqueeSection.tsx) | Scrubbed body palette flip (`#F4F4F0` -> `#0B1113`), dual-span CSS marquee behind [profile.webp](public/images/profile.webp), and SVG calligraphic stroke draw.                                                                                                       |
| `02`  | Engineering Philosophy                   | [ManifestoSection.tsx](src/components/sections/ManifestoSection.tsx)               | Scroll-triggered `#2EE6D6` overlay bars wiping across four uppercase engineering principles (`scaleX: 0 -> 1 -> 0`).                                                                                                                                                  |
| `03`  | Milestones (`#hackathons`)               | [CollageSection.tsx](src/components/sections/CollageSection.tsx)                   | Desktop (`>= 768px`) pinned horizontal `ScrollTrigger` track (`scrub: 1`) with vertical counter-parallax cards; single-column grid on mobile / reduced motion.                                                                                                        |
| `04`  | Dual Lens (`#about`)                     | [CodeLifeSplitSection.tsx](src/components/sections/CodeLifeSplitSection.tsx)       | Interactive `01 / IN CODE` vs `02 / OFF SCREEN` split panel highlighting shipped systems and competition sprints, with hover/focus dimming.                                                                                                                           |
| `05`  | Hall of Fame (`#projects`)               | [ProjectsHallOfFame.tsx](src/components/sections/ProjectsHallOfFame.tsx)           | Category-filtered project grid with emblem-to-schematic crossfade, quick-view [ProjectDetailModal.tsx](src/components/sections/ProjectDetailModal.tsx), and links to `/projects/[slug]`.                                                                              |
| `06`  | Capabilities (`#skills`)                 | [SkillsSection.tsx](src/components/sections/SkillsSection.tsx)                     | Asymmetric 12-column Bento showcase (`Frontend`, `Languages`, `Backend & Data`, `Applied AI`, `Tools`, `Mobile`) with `Simple Icons` pills, rAF spotlight borders, cross-card companion highlights, and interactive Proof Telemetry Bar linked to `/projects/[slug]`. |
| `07`  | Connect (`#contact`)                     | [ContactSection.tsx](src/components/sections/ContactSection.tsx)                   | Client-validated inquiry form launching a pre-filled `mailto:` draft, one-click email clipboard copy, `aria-live` status feedback, and social links.                                                                                                                  |

---

## Routes & Static Case Studies

| Route              | Source                                                                   | Rendering & Purpose                                                                                                                                      |
| :----------------- | :----------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`                | [src/app/page.tsx](src/app/page.tsx)                                     | Primary narrative portfolio landing page.                                                                                                                |
| `/projects/[slug]` | [src/app/projects/[slug]/page.tsx](src/app/projects/%5Bslug%5D/page.tsx) | Statically generated case studies (`generateStaticParams` + `generateMetadata`) with Problem, Approach, Architecture, Improvements, and repo/live links. |
| `/resume.pdf`      | [public/resume.pdf](public/resume.pdf)                                   | Direct downloadable PDF resume referenced in Navbar, Hero, and Dual Lens CTAs.                                                                           |
| `*` (404)          | [src/app/not-found.tsx](src/app/not-found.tsx)                           | Branded fallback page for unknown routes or invalid project slugs (`notFound()`).                                                                        |

Pre-rendered `/projects/[slug]` routes defined in [src/data/projects.ts](src/data/projects.ts):

- `surya-vpp` — **SURYA: Hybrid Renewable Virtual Power Plant** (`Full-Stack`, 2026)
- `revise-agent` — **ReVise: AI Code Review Agent** (`AI / Agents`, 2026)
- `marlin` — **MARLIN: Marine Analytics & Intelligence Network** (`Full-Stack`, 2026)
- `razorpay-agentic-commerce` — **AI Growth & Agentic Commerce Agent (Razorpay)** (`AI / Agents`, 2025)
- `adaptive-dsa` — **Adaptive DSA Learning Platform** (`Full-Stack`, 2025)
- `aquapulse-atomberg` — **AquaPulse: Water Purifier Prognostics (Atomberg)** (`Systems & IoT`, 2025)
- `vigil-bot-detection` — **VIGIL: Passive Bot & CAPTCHA Intelligence Layer** (`Systems & IoT`, 2025)
- `ar-chaelogist` — **AR-Chaelogist: Heritage & Culture Portal** (`Full-Stack`, 2024)

---

## Design System & Motion Architecture

For full token tables, shader/canvas composite steps, and `ScrollTrigger` contracts, see [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

- **Palette ([tailwind.config.ts](tailwind.config.ts)):** Light editorial canvas `bone` (`#F4F4F0`) transitioning into `obsidian` (`#0B1113`), `obsidian-card` (`#11181B`), `obsidian-line` (`#1D292E`), and high-contrast accent `teal-signal` (`#2EE6D6`) paired with `teal-ink` (`#061517`).
- **Custom `8px` Spacing Scale:** [tailwind.config.ts](tailwind.config.ts) overrides Tailwind's default spacing scale with an explicit `8px` grid (`0.5` = `4px`, `1` = `8px`, `2` = `16px`, `3` = `24px`, ..., `20` = `160px`). Keep this in mind when adjusting padding, gaps, or icon dimensions (e.g., `h-2 w-2` is `16px`, `p-3` is `24px`).
- **Typography:** `Space Grotesk` (`--font-display`) for headings, `Inter` (`--font-body`) for body copy, and system monospace for tags, indices, and telemetry labels.
- **Lenis + GSAP Sync ([SmoothScrollProvider.tsx](src/components/providers/SmoothScrollProvider.tsx)):** Drives `Lenis` (`lerp: 0.085`, `smoothWheel: true`) from `gsap.ticker` with `gsap.ticker.lagSmoothing(0)` and calls `ScrollTrigger.update` on every scroll event.
- **Accessibility & Performance Guardrails:**
  - `gsap.matchMedia()` disables Lenis and scroll-scrubbed timelines when `prefers-reduced-motion: reduce` is active, and [globals.css](src/app/globals.css) stops `.animate-marquee` and `.animate-topo` CSS animations.
  - [useReducedMotion.ts](src/hooks/useReducedMotion.ts) disables the hero canvas loop under reduced motion while preserving the `DEV` / `HACKER` toggle.
  - [src/app/layout.tsx](src/app/layout.tsx) preloads `/images/dev-base.webp` (`120,104` bytes) and `/images/dev-hacker.webp` (`84,296` bytes) in `<head>`, while [HackerRevealHero.tsx](src/components/sections/HackerRevealHero.tsx) uses `IntersectionObserver` (`threshold: 0.05`) to pause canvas rendering when the hero is scrolled off-screen.
  - [Modal.tsx](src/components/ui/Modal.tsx) locks background scroll, traps `Tab` / `Shift+Tab` focus, closes on `Escape` or backdrop click, and restores focus to the trigger element on close.

---

## Repository Structure

```text
├── docs/
│   └── ARCHITECTURE.md               # Deep-dive rendering, motion, token & deployment reference
├── public/
│   ├── images/
│   │   ├── dev-base.webp             # Base casual developer portrait (896x1200)
│   │   ├── dev-hacker.webp           # Masked hooded engineer portrait (896x1200)
│   │   ├── profile.webp              # Monochrome signature section portrait
│   │   └── topo-lines.svg            # Hero topographic contour background texture
│   ├── favicon.ico / favicon.svg     # Site icons
│   ├── og-image.png                  # 1200x630 Open Graph / Twitter social preview
│   ├── resume.pdf                    # Downloadable resume PDF
│   ├── robots.txt                    # Crawler directive + sitemap pointer
│   └── sitemap.xml                   # Canonical URLs for `/` and all 8 project pages
├── src/
│   ├── app/
│   │   ├── globals.css               # Tailwind layers, focus rings, marquee & topo keyframes
│   │   ├── layout.tsx                # Root metadata, JSON-LD Person schema, font & image preloads
│   │   ├── not-found.tsx             # 404 fallback page
│   │   ├── page.tsx                  # Main portfolio composition
│   │   └── projects/[slug]/page.tsx  # Statically pre-rendered project case-study route
│   ├── components/
│   │   ├── providers/                # SmoothScrollProvider (Lenis + GSAP ticker sync)
│   │   ├── sections/                 # Hero, Signature, Manifesto, Collage, Split, Projects, Skills, Contact, Navbar, Footer
│   │   └── ui/                       # Badge, Button/LinkButton, Modal, ProjectVisuals, SectionHeader, SkillIcon
│   ├── data/                         # Typed content layer (site, narrative, projects, skills, types)
│   ├── hooks/                        # useReducedMotionPreference
│   └── lib/                          # cn className helper
├── next.config.ts                    # Next.js configuration (images.unoptimized: true)
├── tailwind.config.ts                # Custom 8px spacing, palette, typography & container tokens
├── tsconfig.json                     # Strict TypeScript configuration (`@/*` -> `./src/*`)
├── eslint.config.js                  # ESLint flat config (next/core-web-vitals + next/typescript + prettier)
└── vercel.json                       # Vercel headers (1-year immutable `/images/*`, security headers)
```

---

## Content & Customization Guide

All copy, links, hackathons, skills, and project case studies live in typed modules under `src/data/` so updates rarely require editing section components:

1. **Identity, Navigation & Contact Info ([src/data/site.ts](src/data/site.ts)):** Update `name`, `role`, `tagline`, `email`, `resumeUrl`, `availabilityNote`, `navItems`, and `socials`.
2. **Marquee, Manifesto, Collage & Dual Lens ([src/data/narrative.ts](src/data/narrative.ts)):** Edit `marqueeText`, `manifestoLines`, `collageItems` (including optional `slug` deep links and `parallaxSpeed`), and `splitColumns`.
3. **Projects & Case Studies ([src/data/projects.ts](src/data/projects.ts)):** Add or update `ProjectEntry` objects. Whenever you add a new `slug`:
   - Add a matching emblem and hover schematic config in [src/components/ui/ProjectVisuals.tsx](src/components/ui/ProjectVisuals.tsx) (`ProjectEmblemSvg` and `ProjectHoverPreview`).
   - Add the new `/projects/<slug>` URL to [public/sitemap.xml](public/sitemap.xml).
4. **Skills ([src/data/skills.ts](src/data/skills.ts)):** Edit the 6 Bento `SkillGroup` entries (`frontend`, `languages`, `backend`, `ai`, `tools`, `mobile`) and each `SkillItem` (`brandHex`, `usage`, `projectSlugs`, `related`).
5. **Domain & SEO Metadata:** If deploying to a custom domain instead of `kunalmamgai.vercel.app`, update `metadataBase` and `personJsonLd.url` in [src/app/layout.tsx](src/app/layout.tsx), [public/robots.txt](public/robots.txt), and [public/sitemap.xml](public/sitemap.xml).

---

## Local Development & Verification

```bash
npm install          # Install dependencies
npm run dev          # Start Next.js development server (http://localhost:3000)
npm run typecheck    # Run strict TypeScript typechecking (tsc --noEmit)
npm run lint         # Run ESLint (next/core-web-vitals + next/typescript + Prettier compat)
npm run format       # Format TypeScript, TSX, CSS, and config files with Prettier
npm run format:check # Verify Prettier formatting without modifying files
npm run build        # Build production Next.js bundle and static routes (.next/)
npm run start        # Serve production build locally
```

---

## Deployment (Vercel)

[vercel.json](vercel.json) targets `"framework": "nextjs"` and configures:

- **Immutable Image Caching:** `Cache-Control: public, max-age=31536000, immutable` on `/images/(.*)`.
- **Security Headers on `/(.*)`:** `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, and `X-Frame-Options: SAMEORIGIN`.

[next.config.ts](next.config.ts) sets `images: { unoptimized: true }` to serve static WebP/SVG assets directly without Next.js runtime image resizing.

```bash
vercel --prod
```

---

## Engineering Memory (Forge)

This repository includes [.cursor/rules/forge-memory.mdc](.cursor/rules/forge-memory.mdc), which configures the local **Forge** MCP workflow (`search_memories`, `find_related_failures`, `propose_memory`) so non-trivial architecture decisions, scroll/animation timing fixes, and build configurations can be queried before changes and drafted for review afterward.
