'use client'

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect, useRef } from 'react'
import { narrativeData } from '@/data/narrative'

gsap.registerPlugin(ScrollTrigger)

export function ManifestoSection() {
  const containerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const mm = gsap.matchMedia()
    const wipeTargets = Array.from(container.querySelectorAll<HTMLElement>('[data-wipe-group]'))

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        wipeTargets.forEach((group, index) => {
          const textEl = group.querySelector<HTMLElement>('[data-wipe-text]')
          const barEl = group.querySelector<HTMLElement>('[data-wipe-bar]')
          if (!textEl || !barEl) return

          gsap.set(textEl, { opacity: 0 })
          gsap.set(barEl, { scaleX: 0, transformOrigin: 'left center' })

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: group,
              start: 'top 84%',
              once: true,
            },
            delay: index * 0.08,
          })

          tl.to(barEl, {
            scaleX: 1,
            duration: 0.34,
            ease: 'power3.inOut',
          })
            .set(textEl, { opacity: 1 })
            .to(barEl, {
              scaleX: 0,
              transformOrigin: 'right center',
              duration: 0.34,
              ease: 'power3.inOut',
            })
        })
      }, container)

      return () => ctx.revert()
    })

    mm.add('(prefers-reduced-motion: reduce)', () => {
      wipeTargets.forEach((group) => {
        const textEl = group.querySelector<HTMLElement>('[data-wipe-text]')
        const barEl = group.querySelector<HTMLElement>('[data-wipe-bar]')
        if (textEl) textEl.style.opacity = '1'
        if (barEl) barEl.style.transform = 'scaleX(0)'
      })
    })

    return () => mm.revert()
  }, [])

  return (
    <section
      ref={containerRef}
      aria-labelledby="manifesto-heading"
      className="border-t border-obsidian-line bg-obsidian py-12 text-bone md:py-16"
    >
      <div className="mx-auto max-w-layout px-2 sm:px-3 lg:px-4">
        <p
          id="manifesto-heading"
          className="mb-4 font-mono text-xs uppercase tracking-widest text-teal-signal"
        >
          02 / {narrativeData.manifestoEyebrow}
        </p>

        <div className="space-y-2 md:space-y-3">
          {narrativeData.manifestoLines.map((line) => (
            <p
              key={line.id}
              className="font-display text-2xl font-bold uppercase leading-tight tracking-tight text-bone sm:text-4xl lg:text-5xl"
            >
              <span>{line.prefix} </span>
              <span data-wipe-group className="relative inline-block overflow-hidden align-bottom">
                <span data-wipe-text className="relative z-10 inline-block px-1 text-teal-signal">
                  {line.highlight}
                </span>
                <span
                  data-wipe-bar
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-20 origin-left bg-teal-signal"
                />
              </span>
              {line.suffix ? <span> {line.suffix}</span> : null}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}
