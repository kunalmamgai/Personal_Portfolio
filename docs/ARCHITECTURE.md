# Architecture & Maintainer Reference

This document details the internal rendering pipeline, GSAP/Lenis scroll lifecycle, custom Tailwind design tokens, accessibility guarantees, and static SEO setup of the **Personal Portfolio** codebase. For setup, quick overview, and CLI commands, see [README.md](../README.md).

---

## 1. Application Shell & Static Rendering

The application uses the **Next.js 15 App Router** with TypeScript (`strict: true`, `@/*` mapped to `./src/*` in [tsconfig.json](../tsconfig.json)).

- **Root Layout ([src/app/layout.tsx](../src/app/layout.tsx)):**
  - Configures global Next.js `Metadata` (`metadataBase: https://kunalmamgai.vercel.app`, title template `%s | Kunal Mamgai`, Open Graph, and Twitter summary large image pointing to `/og-image.png`).
  - Injects Google Fonts (`Inter` `400/500/600` and `Space Grotesk` `500/700`) and `<link rel="preload" as="image">` hints for `/images/dev-base.webp` and `/images/dev-hacker.webp`.
  - Embeds a `schema.org` `Person` JSON-LD script in `<head>` with affiliation (`VIT Bhopal University`) and `sameAs` links.
  - Wraps all pages in [`SmoothScrollProvider`](../src/components/providers/SmoothScrollProvider.tsx).
- **Home Route ([src/app/page.tsx](../src/app/page.tsx)):** Server Component assembling the fixed [`Navbar`](../src/components/sections/Navbar.tsx), eight narrative sections inside `<main id="main-content">`, and [`Footer`](../src/components/sections/Footer.tsx).
- **Case Study Routes ([src/app/projects/[slug]/page.tsx](../src/app/projects/%5Bslug%5D/page.tsx)):**
  - `generateStaticParams()` pre-renders one HTML route for every entry in `projectsData` ([src/data/projects.ts](../src/data/projects.ts)).
  - `generateMetadata()` awaits `params` (`Promise<{ slug: string }>`) and sets per-project page title and `oneLineProblem` description.
  - Invalid slugs invoke `notFound()`, rendering [src/app/not-found.tsx](../src/app/not-found.tsx).
- **Image Optimization ([next.config.ts](../next.config.ts)):** Sets `images: { unoptimized: true }` because raster imagery consists of pre-sized WebP assets served directly with long-lived Vercel cache headers.

---

## 2. Hero Liquid Reveal Canvas Pipeline

[`HackerRevealHero`](../src/components/sections/HackerRevealHero.tsx) renders an interactive dual-persona portrait reveal without WebGL overhead:

### Offscreen & Composite Canvas Stack

1. **Main visible `<canvas>` (`canvasRef`):** Sized to `container.getBoundingClientRect()` scaled by `Math.min(window.devicePixelRatio || 1, 2)`.
2. **`maskCanvas`:** Stores active trail points (`TrailPoint[]`, capped at `36` entries). Each animation frame decrements `alpha -= 0.018` and shrinks `radius *= 0.992` (starting at `Math.min(width, height) * 0.16 * scaleFactor`, with `1.15` scale for touch pointers and `1.2` for `touchmove`), painting soft radial gradients.
3. **`filteredMaskCanvas`:** Applies the hidden SVG `<filter id="gooey-edge">` (`feGaussianBlur stdDeviation="8"` -> `feColorMatrix` `1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9` -> `feComposite operator="atop"`) solely onto the mask canvas so edges coalesce like liquid without blurring portrait pixels.
4. **`hackerLayerCanvas`:** Draws `/images/dev-hacker.webp` aligned to `baseImgRef.getBoundingClientRect()`, masks it with `destination-in` using `filteredMaskCanvas`, and composites onto the main canvas via `source-over` after punching out the base layer with `destination-out` (preventing base collar edges from peeking through soft alpha boundaries).

### Fallbacks, Performance & Accessibility

- **Image Synchronization:** `baseImgRef` (`/images/dev-base.webp`) switches to `opacity-0` whenever `isHackerLock || trailActive` so the static DOM image never double-draws underneath the canvas composite.
- **Off-Screen Pause:** An `IntersectionObserver` (`threshold: 0.05`) toggles `isVisible` to skip drawing frames whenever the hero scrolls out of the viewport.
- **Accessible & Touch Toggle:** A `role="group"` pill (`DEV` / `HACKER`, `aria-pressed`) lets keyboard, screen-reader, and touch users lock `personaMode` to `'hacker'`, smoothly expanding `/images/dev-hacker.webp` via CSS `clipPath: circle(145% at 50% 42%)`.
- **Reduced Motion:** [`useReducedMotionPreference`](../src/hooks/useReducedMotion.ts) prevents the `requestAnimationFrame` canvas loop from mounting when `(prefers-reduced-motion: reduce)` matches, while keeping the `DEV` / `HACKER` toggle operational.

---

## 3. Scroll, Animation & Reduced-Motion Contract

### Lenis + GSAP Synchronization

[`SmoothScrollProvider`](../src/components/providers/SmoothScrollProvider.tsx) registers `ScrollTrigger` and creates a `gsap.matchMedia()` block restricted to `(prefers-reduced-motion: no-preference)`:

- Initializes `Lenis` with `{ lerp: 0.085, smoothWheel: true }`.
- Connects `lenis.on('scroll', ScrollTrigger.update)` so pinned and scrubbed triggers never lag behind smooth scroll position.
- Drives `lenis.raf(time * 1000)` inside `gsap.ticker` with `gsap.ticker.lagSmoothing(0)`.
- Cleans up ticker callback, Lenis instance, and `matchMedia` listeners on unmount.

### Section ScrollTrigger & CSS Timelines

| Component / File                                                                      | Trigger / Condition                                                          | Behavior                                                                                                                                               | Reduced-Motion Behavior                                                                |
| :------------------------------------------------------------------------------------ | :--------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------- |
| [SignatureMarqueeSection.tsx](../src/components/sections/SignatureMarqueeSection.tsx) | `start: 'top 72%'`, `end: 'top 25%'`, `scrub: true`                          | Tweens `document.body` from `#F4F4F0` / `#0B1113` to `#0B1113` / `#F4F4F0`.                                                                            | Skips background scrub; reveals signature immediately (`strokeDashoffset: 0`).         |
| [SignatureMarqueeSection.tsx](../src/components/sections/SignatureMarqueeSection.tsx) | `portraitWrapRef` (`start: 'top 75%'`, `end: 'bottom 55%'`, `scrub: 1`)      | Draws SVG `<path>` calligraphic signature via `strokeDasharray` / `strokeDashoffset`.                                                                  | Full stroke visible immediately.                                                       |
| [ManifestoSection.tsx](../src/components/sections/ManifestoSection.tsx)               | Each `[data-wipe-group]` (`start: 'top 84%'`, `once: true`, `0.08s` stagger) | Expands `#2EE6D6` bar (`scaleX: 0 -> 1` from left), reveals text, retracts (`1 -> 0` to right).                                                        | Sets text `opacity: 1` and bar `scaleX(0)` inline.                                     |
| [CollageSection.tsx](../src/components/sections/CollageSection.tsx)                   | `(min-width: 768px) and (prefers-reduced-motion: no-preference)`             | Pins section (`end: '+=2000'`, `scrub: 1`), translates track `xPercent: -55`, and applies vertical `y: parallaxSpeed` via nested `containerAnimation`. | Renders as a static single-column grid without pinning.                                |
| [globals.css](../src/app/globals.css)                                                 | `.animate-marquee`, `.animate-topo`                                          | `28s` horizontal `-50%` dual-span marquee and `18s` SVG stroke-dashoffset contour drift.                                                               | Disabled via `@media (prefers-reduced-motion: reduce)` (`animation: none !important`). |

---

## 4. Design Tokens & Custom `8px` Spacing System

[tailwind.config.ts](../tailwind.config.ts) **replaces** Tailwind CSS's default `4px`-based spacing scale with a custom `8px` grid. Contributors must check this scale before using spacing utilities (`p-*`, `m-*`, `gap-*`, `h-*`, `w-*`):

| Token | Value  | Token | Value   |
| :---- | :----- | :---- | :------ |
| `px`  | `1px`  | `6`   | `48px`  |
| `0`   | `0px`  | `7`   | `56px`  |
| `0.5` | `4px`  | `8`   | `64px`  |
| `1`   | `8px`  | `9`   | `72px`  |
| `2`   | `16px` | `10`  | `80px`  |
| `3`   | `24px` | `12`  | `96px`  |
| `4`   | `32px` | `16`  | `128px` |
| `5`   | `40px` | `20`  | `160px` |

### Color, Typography & Layout Tokens

- **Colors:**
  - `bone`: `#F4F4F0` (hero background & dark-mode primary text)
  - `obsidian`: `#0B1113` (dark canvas & light-mode primary text)
  - `obsidian-card`: `#11181B` (card & modal surface)
  - `obsidian-line`: `#1D292E` (hairline borders & dividers)
  - `teal-signal`: `#2EE6D6` (primary signal accent, active states, focus ring)
  - `teal-ink`: `#061517` (foreground text on `teal-signal` surfaces)
  - `muted`: `#8FA2A8` (secondary text on dark surfaces)
  - `muted-dark`: `#4E585B` (secondary text on light `bone` surfaces)
- **Fonts:** `--font-display` (`Space Grotesk`), `--font-body` (`Inter`), plus monospace system stack.
- **Container Max Widths:** `layout` (`78rem`), `reading` (`42rem`), `modal` (`48rem`).
- **Radii:** `none` (`0px`), `sm` (`4px`), `md` (`8px`), `lg` (`16px`), `xl` (`20px`), `full` (`9999px`).

---

## 5. Projects Hall of Fame, Visuals & Modal Behavior

### Registered Projects (`src/data/projects.ts`)

| Slug                        | Title                                            | Category        | Year   | Links                       |
| :-------------------------- | :----------------------------------------------- | :-------------- | :----- | :-------------------------- |
| `surya-vpp`                 | SURYA: Hybrid Renewable Virtual Power Plant      | `Full-Stack`    | `2026` | GitHub repo                 |
| `revise-agent`              | ReVise: AI Code Review Agent                     | `AI / Agents`   | `2026` | Live (`re-vise.vercel.app`) |
| `marlin`                    | MARLIN: Marine Analytics & Intelligence Network  | `Full-Stack`    | `2026` | —                           |
| `razorpay-agentic-commerce` | AI Growth & Agentic Commerce Agent (Razorpay)    | `AI / Agents`   | `2025` | GitHub repo                 |
| `adaptive-dsa`              | Adaptive DSA Learning Platform                   | `Full-Stack`    | `2025` | —                           |
| `aquapulse-atomberg`        | AquaPulse: Water Purifier Prognostics (Atomberg) | `Systems & IoT` | `2025` | GitHub repo                 |
| `vigil-bot-detection`       | VIGIL: Passive Bot & CAPTCHA Intelligence Layer  | `Systems & IoT` | `2025` | —                           |
| `ar-chaelogist`             | AR-Chaelogist: Heritage & Culture Portal         | `Full-Stack`    | `2024` | GitHub repo + Live          |

### Visuals & Accessible Quick-View Modal

- [`ProjectVisuals.tsx`](../src/components/ui/ProjectVisuals.tsx) pairs each slug with a vector emblem (`ProjectEmblemSvg`) and an SVG schematic preview (`ProjectHoverPreview`, using unique `<pattern id="grid-${slug}">` definitions) that crossfades on card hover or `focus-within`.
- [`Modal.tsx`](../src/components/ui/Modal.tsx) manages quick-view accessibility for [`ProjectDetailModal`](../src/components/sections/ProjectDetailModal.tsx):
  - Captures `document.activeElement` before opening and restores focus upon close.
  - Locks `document.body.style.overflow = 'hidden'` while mounted.
  - Traps `Tab` and `Shift+Tab` inside focusable modal controls and closes on `Escape` or overlay click.

---

## 6. SEO, Static Assets & Deployment

- **Preloaded Portraits (`public/images/`):**
  - `dev-base.webp` (`120,104` B) and `dev-hacker.webp` (`84,296` B) — preloaded in `<head>`.
  - `profile.webp` (`207,728` B) — lazy-loaded (`loading="lazy"`, `decoding="async"`) in `SignatureMarqueeSection`.
  - `topo-lines.svg` (`917` B) — tiled vector backdrop in `HackerRevealHero`.
- **Crawlers & Sitemaps:** [public/robots.txt](../public/robots.txt) allows all paths and references `https://kunalmamgai.vercel.app/sitemap.xml`; [public/sitemap.xml](../public/sitemap.xml) lists `/` and all 8 `/projects/<slug>` pages.
- **Vercel Headers ([vercel.json](../vercel.json)):** Applies `public, max-age=31536000, immutable` to `/images/(.*)` and `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, and `X-Frame-Options: SAMEORIGIN` to `/(.*)`.
