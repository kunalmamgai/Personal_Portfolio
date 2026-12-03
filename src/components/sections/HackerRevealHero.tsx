'use client'

import { ArrowDownRight, FileText, Mail, Terminal } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Badge } from '@/components/ui/Badge'
import { siteConfig } from '@/data/site'
import { useReducedMotionPreference } from '@/hooks/useReducedMotion'
import { cn } from '@/lib/cn'

interface TrailPoint {
  x: number
  y: number
  radius: number
  alpha: number
}

export function HackerRevealHero() {
  const containerRef = useRef<HTMLElement>(null)
  const baseImgRef = useRef<HTMLImageElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reducedMotion = useReducedMotionPreference()

  const [personaMode, setPersonaMode] = useState<'dev' | 'hacker'>('dev')
  const [hasInteracted, setHasInteracted] = useState(false)
  const [trailActive, setTrailActive] = useState(false)

  useEffect(() => {
    if (reducedMotion) return

    const canvas = canvasRef.current
    const container = containerRef.current
    const baseImgEl = baseImgRef.current
    if (!canvas || !container || !baseImgEl) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const maskCanvas = document.createElement('canvas')
    const maskCtx = maskCanvas.getContext('2d')
    if (!maskCtx) return

    const filteredMaskCanvas = document.createElement('canvas')
    const filteredMaskCtx = filteredMaskCanvas.getContext('2d')

    const hackerLayerCanvas = document.createElement('canvas')
    const hackerLayerCtx = hackerLayerCanvas.getContext('2d')

    const baseImg = new Image()
    baseImg.src = '/images/dev-base.webp'

    const hackerImg = new Image()
    hackerImg.src = '/images/dev-hacker.webp'

    let width = 0
    let height = 0
    let rafId = 0
    let isVisible = true
    let wasTrailActive = false
    const trail: TrailPoint[] = []

    const resize = () => {
      const rect = container.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = rect.width
      height = rect.height

      for (const c of [canvas, maskCanvas, filteredMaskCanvas, hackerLayerCanvas]) {
        c.width = width * dpr
        c.height = height * dpr
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      maskCtx.setTransform(dpr, 0, 0, dpr, 0, 0)
      filteredMaskCtx?.setTransform(dpr, 0, 0, dpr, 0, 0)
      hackerLayerCtx?.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const pushPoint = (clientX: number, clientY: number, scaleFactor = 1) => {
      const rect = container.getBoundingClientRect()
      const x = clientX - rect.left
      const y = clientY - rect.top
      const radius = Math.min(width, height) * 0.16 * scaleFactor

      trail.push({ x, y, radius, alpha: 1 })
      if (trail.length > 36) trail.shift()
      setHasInteracted(true)
    }

    const handlePointerMove = (e: PointerEvent) => {
      pushPoint(e.clientX, e.clientY, e.pointerType === 'touch' ? 1.15 : 1)
    }

    const handleTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0]
      if (touch) {
        pushPoint(touch.clientX, touch.clientY, 1.2)
      }
    }

    const render = () => {
      if (!isVisible) {
        rafId = requestAnimationFrame(render)
        return
      }

      ctx.clearRect(0, 0, width, height)
      maskCtx.clearRect(0, 0, width, height)

      for (let i = trail.length - 1; i >= 0; i--) {
        const p = trail[i]
        p.alpha -= 0.018
        p.radius *= 0.992

        if (p.alpha <= 0.01) {
          trail.splice(i, 1)
          continue
        }

        const grad = maskCtx.createRadialGradient(p.x, p.y, p.radius * 0.35, p.x, p.y, p.radius)
        grad.addColorStop(0, `rgba(0, 0, 0, ${p.alpha})`)
        grad.addColorStop(0.62, `rgba(0, 0, 0, ${p.alpha * 0.85})`)
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)')

        maskCtx.fillStyle = grad
        maskCtx.beginPath()
        maskCtx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        maskCtx.fill()
      }

      const active =
        trail.length > 0 &&
        baseImg.complete &&
        baseImg.naturalWidth > 0 &&
        hackerImg.complete &&
        hackerImg.naturalWidth > 0

      if (active !== wasTrailActive) {
        wasTrailActive = active
        setTrailActive(active)
      }

      if (active && hackerLayerCtx) {
        const containerRect = container.getBoundingClientRect()
        const imgRect = baseImgEl.getBoundingClientRect()
        const drawX = imgRect.left - containerRect.left
        const drawY = imgRect.top - containerRect.top
        const drawW = imgRect.width
        const drawH = imgRect.height

        if (drawW > 0 && drawH > 0) {
          // Prepare gooey liquid edge ONLY on the mask canvas
          let activeMaskCanvas = maskCanvas
          if (filteredMaskCtx) {
            filteredMaskCtx.clearRect(0, 0, width, height)
            filteredMaskCtx.filter = 'url(#gooey-edge)'
            filteredMaskCtx.drawImage(maskCanvas, 0, 0, width, height)
            filteredMaskCtx.filter = 'none'
            activeMaskCanvas = filteredMaskCanvas
          }

          // 1. Draw base dev portrait and punch out masked blob cleanly so collar flaps never peek
          ctx.globalCompositeOperation = 'source-over'
          ctx.drawImage(baseImg, drawX, drawY, drawW, drawH)
          ctx.globalCompositeOperation = 'destination-out'
          ctx.drawImage(activeMaskCanvas, 0, 0, width, height)

          // 2. Isolate masked hacker layer and composite cleanly on top
          hackerLayerCtx.globalCompositeOperation = 'source-over'
          hackerLayerCtx.clearRect(0, 0, width, height)
          hackerLayerCtx.drawImage(hackerImg, drawX, drawY, drawW, drawH)
          hackerLayerCtx.globalCompositeOperation = 'destination-in'
          hackerLayerCtx.drawImage(activeMaskCanvas, 0, 0, width, height)

          ctx.globalCompositeOperation = 'source-over'
          ctx.drawImage(hackerLayerCanvas, 0, 0, width, height)
        }
      }

      rafId = requestAnimationFrame(render)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting
      },
      { threshold: 0.05 }
    )

    resize()
    observer.observe(container)
    window.addEventListener('resize', resize)
    container.addEventListener('pointermove', handlePointerMove)
    container.addEventListener('touchmove', handleTouchMove, { passive: true })
    rafId = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(rafId)
      observer.disconnect()
      window.removeEventListener('resize', resize)
      container.removeEventListener('pointermove', handlePointerMove)
      container.removeEventListener('touchmove', handleTouchMove)
    }
  }, [reducedMotion])

  const isHackerLock = personaMode === 'hacker'
  const hideBaseImg = isHackerLock || trailActive

  return (
    <section
      ref={containerRef}
      aria-labelledby="hero-heading"
      className="relative flex min-h-screen w-full select-none flex-col justify-end overflow-hidden bg-bone pt-9 text-obsidian sm:pt-8"
    >
      {/* Subtle Topographic Background Texture + Animated Contour Strokes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[url('/images/topo-lines.svg')] bg-cover bg-center opacity-30"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 900"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
        fill="none"
      >
        <path
          d="M-60 220 C 240 120, 480 320, 760 210 C 1040 100, 1260 260, 1500 160"
          stroke="#0B1113"
          strokeWidth="1.25"
          className="animate-topo"
        />
        <path
          d="M-60 660 C 260 540, 520 740, 820 620 C 1080 510, 1300 690, 1500 580"
          stroke="#0D6E52"
          strokeWidth="1.25"
          className="animate-topo"
        />
      </svg>

      {/* Stacked Aligned Portraits */}
      <div className="relative z-10 mx-auto flex w-full max-w-layout flex-1 items-end justify-center px-2">
        <div className="relative flex items-end justify-center">
          <img
            ref={baseImgRef}
            src="/images/dev-base.webp"
            alt="Portrait of Kunal Mamgai in casual developer attire"
            width={896}
            height={1200}
            className={cn(
              'pointer-events-none h-[42vh] w-auto select-none object-contain transition-opacity duration-300 sm:h-[82vh] md:h-[86vh]',
              hideBaseImg ? 'opacity-0' : 'opacity-100'
            )}
          />

          {/* Mobile / Keyboard / Accessibility Pill Radial Sweep Layer */}
          <img
            src="/images/dev-hacker.webp"
            alt="Portrait of Kunal Mamgai in hooded engineer persona"
            width={896}
            height={1200}
            aria-hidden={!isHackerLock}
            className="pointer-events-none absolute inset-0 h-full w-full select-none object-contain transition-[clip-path] duration-500 ease-out"
            style={{
              clipPath: isHackerLock ? 'circle(145% at 50% 42%)' : 'circle(0% at 50% 42%)',
            }}
          />
        </div>
      </div>

      {/* Liquid Gooey Canvas Composite Layer */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-0 z-20 h-full w-full',
          isHackerLock ? 'opacity-0' : 'opacity-100'
        )}
      />

      {/* SVG Gooey Filter applied purely onto the offscreen mask canvas */}
      <svg className="hidden" aria-hidden="true">
        <defs>
          <filter id="gooey-edge">
            <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9"
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>

      {/* Foreground Editorial Framing Typography & Controls (stacked below portrait on mobile, overlaid in corners on sm+) */}
      <div className="pointer-events-none relative z-30 mx-auto flex w-full max-w-layout flex-col gap-2 px-2 pb-3 sm:absolute sm:inset-x-0 sm:bottom-0 sm:flex-row sm:items-end sm:justify-between sm:px-3 sm:pb-4 lg:px-4">
        {/* Persona Pill Toggle — cleanly positioned above card on mobile, bottom-right on sm+ */}
        <div className="pointer-events-auto order-1 flex items-center justify-between gap-2 rounded-xl border border-obsidian/15 bg-bone/90 px-2 py-1 shadow-md backdrop-blur-md sm:order-2 sm:flex-col sm:items-end sm:gap-1 sm:p-2 sm:shadow-lg">
          <div className="flex items-center gap-1 font-mono text-xs text-muted-dark">
            <Terminal className="h-2 w-2 text-obsidian" aria-hidden="true" />
            <span>{hasInteracted ? 'Liquid mask active' : 'Drag or toggle'}</span>
          </div>

          <div
            role="group"
            aria-label="Toggle portrait persona mode"
            className="inline-flex rounded-md border border-obsidian/20 bg-obsidian/5 p-0.5"
          >
            <button
              type="button"
              aria-pressed={!isHackerLock}
              onClick={() => setPersonaMode('dev')}
              className={cn(
                'rounded-sm px-2 py-0.5 font-mono text-xs font-semibold transition-colors duration-150',
                !isHackerLock ? 'bg-obsidian text-bone' : 'text-muted-dark hover:text-obsidian'
              )}
            >
              DEV
            </button>
            <button
              type="button"
              aria-pressed={isHackerLock}
              onClick={() => setPersonaMode('hacker')}
              className={cn(
                'rounded-sm px-2 py-0.5 font-mono text-xs font-semibold transition-colors duration-150',
                isHackerLock
                  ? 'bg-obsidian text-teal-signal'
                  : 'text-muted-dark hover:text-obsidian'
              )}
            >
              HACKER
            </button>
          </div>
        </div>

        {/* Left Identity & CTAs Card */}
        <div className="pointer-events-auto order-2 max-w-reading rounded-xl border border-obsidian/15 bg-bone/90 p-2 shadow-md backdrop-blur-md sm:order-1 sm:p-3 sm:shadow-lg">
          <div className="flex flex-wrap items-center gap-1">
            <Badge variant="solid">SVH 2026 WINNER • TOP 10 / 174</Badge>
            <Badge variant="outline" className="border-obsidian/25 text-obsidian">
              B.Tech CSE • 2nd Year
            </Badge>
          </div>

          <h1
            id="hero-heading"
            className="mt-1 font-display text-3xl font-bold tracking-tight text-obsidian sm:mt-2 sm:text-5xl"
          >
            {siteConfig.name}
          </h1>

          <p className="mt-1 text-sm font-medium text-muted-dark sm:text-base">
            Full-stack, 3D &amp; applied AI systems that ship under deadline.
          </p>

          <div className="mt-2 flex flex-wrap items-center gap-1">
            <a
              href="#projects"
              className="inline-flex items-center gap-1 rounded-md bg-obsidian px-2 py-1 text-xs font-semibold text-bone transition-colors duration-150 hover:bg-teal-signal hover:text-teal-ink sm:text-sm"
            >
              <span>View Work</span>
              <ArrowDownRight className="h-2 w-2" aria-hidden="true" />
            </a>

            <a
              href={siteConfig.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-md border border-obsidian/25 bg-bone px-2 py-1 text-xs font-semibold text-obsidian transition-colors duration-150 hover:border-obsidian sm:text-sm"
            >
              <FileText className="h-2 w-2" aria-hidden="true" />
              <span>Resume PDF</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-1 rounded-md border border-obsidian/25 bg-bone px-2 py-1 text-xs font-semibold text-obsidian transition-colors duration-150 hover:border-obsidian sm:text-sm"
            >
              <Mail className="h-2 w-2" aria-hidden="true" />
              <span>Contact</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
