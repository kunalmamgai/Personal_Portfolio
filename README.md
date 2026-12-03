# Kunal Mamgai — Engineering Portfolio

Interactive narrative portfolio built with **Next.js (App Router)**, **React 18**, **TypeScript**, **Tailwind CSS**, **GSAP + ScrollTrigger**, and **Lenis** smooth scroll.

## Architecture & Interactive Sections

- **Hero Liquid Cursor Reveal ([HackerRevealHero.tsx](src/components/sections/HackerRevealHero.tsx)):** Stacks two pupil-aligned `896×1200` transparent portraits ([dev-base.webp](public/images/dev-base.webp) and [dev-hacker.webp](public/images/dev-hacker.webp)) over animated topographic contours ([topo-lines.svg](public/images/topo-lines.svg)). Desktop cursor movement paints an offscreen `destination-in` mask filtered through SVG `#gooey-edge` (`feColorMatrix 0 0 0 22 -9`), while touch devices support `touchmove` dragging plus a radial `DEV / HACKER` clip-path toggle.
- **Dark Theme Scrub + Animated SVG Signature ([SignatureMarqueeSection.tsx](src/components/sections/SignatureMarqueeSection.tsx)):** Smoothly transitions the page palette (`#F4F4F0` -> `#0B1113`) via GSAP `ScrollTrigger`, pairing a seamless dual-span CSS marquee behind [profile.webp](public/images/profile.webp) with an SVG calligraphic stroke draw.
- **Teal Block-Wipe Manifesto ([ManifestoSection.tsx](src/components/sections/ManifestoSection.tsx)):** Scroll-triggered `#2EE6D6` overlay bars wiping across bold uppercase engineering principles (`scaleX: 0 -> 1 -> 0`).
- **Pinned Horizontal Hackathon Collage ([CollageSection.tsx](src/components/sections/CollageSection.tsx)):** Desktop `ScrollTrigger` horizontal pin (`scrub: 1`) with counter-parallax offset cards highlighting **Smart VIT Hackathon 2026 Winner (Top 10 / 174)**, Razorpay, Atomberg, INNOVIT, PlayHack, and HackWithHyderabad 3.0.
- **In Code / Off Screen Split ([CodeLifeSplitSection.tsx](src/components/sections/CodeLifeSplitSection.tsx)):** Dual-column focus shift contrasting shipped technical architecture with competition sprint curiosity.
- **Projects Hall of Fame & Dynamic Case Studies ([ProjectsHallOfFame.tsx](src/components/sections/ProjectsHallOfFame.tsx), [/projects/[slug]](src/app/projects/[slug]/page.tsx)):** Dark CSS Grid (`#11181B`) cards crossfading minimal technical emblems into bespoke SVG architecture previews on hover, with both quick-view modals and statically pre-rendered case study routes.
- **Technical Stack & Contact ([SkillsSection.tsx](src/components/sections/SkillsSection.tsx), [ContactSection.tsx](src/components/sections/ContactSection.tsx)):** Resume-synced skill groups (no percentage bars), validated `mailto:` contact form, copy-to-clipboard email, and direct `/resume.pdf`.

## Accessibility & Performance Guardrails

- **Reduced Motion:** `gsap.matchMedia()` checks `(prefers-reduced-motion: no-preference)` across Lenis and all ScrollTrigger timelines; CSS marquees/topo loops disable automatically under `prefers-reduced-motion: reduce`.
- **Asset Preloading:** Both `dev-base.webp` (`120 KB`) and `dev-hacker.webp` (`84 KB`) are preloaded in `<head>` in [src/app/layout.tsx](src/app/layout.tsx) and paused off-screen via `IntersectionObserver`.

## Commands

```bash
npm install          # Install dependencies
npm run dev          # Start Next.js dev server
npm run typecheck    # Strict TypeScript check
npm run lint         # ESLint + Next Core Web Vitals + jsx-a11y check
npm run format       # Prettier formatting
npm run format:check # Verify Prettier formatting
npm run build        # Production Next.js build (.next/)
npm run start        # Serve production build locally
```

## Deploy (Vercel)

[vercel.json](vercel.json) configures immutable caching on `/images/*` and security headers for native Next.js deployment:

```bash
vercel --prod
```
