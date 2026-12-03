'use client'

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect, useRef } from 'react'
import { narrativeData } from '@/data/narrative'

gsap.registerPlugin(ScrollTrigger)

export function SignatureMarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const signaturePathRef = useRef<SVGPathElement>(null)
  const portraitWrapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const sigPath = signaturePathRef.current
    const portraitWrap = portraitWrapRef.current
    if (!section || !sigPath || !portraitWrap) return

    const totalLen = sigPath.getTotalLength()
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.set(sigPath, {
        strokeDasharray: totalLen,
        strokeDashoffset: totalLen,
      })

      const bgTween = gsap.to(document.body, {
        backgroundColor: '#0B1113',
        color: '#F4F4F0',
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top 72%',
          end: 'top 25%',
          scrub: true,
        },
      })

      const sigTween = gsap.to(sigPath, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: portraitWrap,
          start: 'top 75%',
          end: 'bottom 55%',
          scrub: 1,
        },
      })

      return () => {
        bgTween.kill()
        sigTween.kill()
      }
    })

    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set(sigPath, { strokeDasharray: totalLen, strokeDashoffset: 0 })
    })

    return () => {
      mm.revert()
    }
  }, [])

  return (
    <section
      id="signature-section"
      ref={sectionRef}
      aria-label="Signature identity transition"
      className="relative overflow-hidden py-12 md:py-16"
    >
      {/* Seamless CSS Infinite Marquee Behind Monochrome Portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden opacity-20"
      >
        <div className="animate-marquee font-display text-5xl font-bold uppercase tracking-tight text-teal-signal md:text-6xl">
          <span className="pr-4">{narrativeData.marqueeText}</span>
          <span className="pr-4">{narrativeData.marqueeText}</span>
        </div>
      </div>

      {/* Centered Monochrome Portrait + Animated SVG Signature Overlay */}
      <div className="relative z-10 mx-auto flex max-w-layout flex-col items-center px-2 sm:px-3 lg:px-4">
        <div
          ref={portraitWrapRef}
          className="relative w-full max-w-sm overflow-hidden rounded-xl border border-obsidian-line/60 bg-obsidian-card p-2 shadow-2xl"
        >
          <div className="overflow-hidden rounded-lg bg-obsidian">
            <img
              src="/images/profile.webp"
              alt="Monochrome portrait of Kunal Mamgai"
              width={720}
              height={960}
              loading="lazy"
              decoding="async"
              className="block h-auto w-full rounded-lg grayscale contrast-125"
            />
          </div>

          {/* Calligraphic Developer Monogram / Signature SVG Path Draw */}
          <div className="mt-2 flex items-center justify-between gap-2 rounded-lg border border-obsidian-line bg-obsidian/90 px-3 py-2">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-teal-signal">
                Signature
              </p>
              <p className="font-display text-sm font-bold text-bone">Kunal Mamgai</p>
            </div>

            <svg
              viewBox="0 0 220 68"
              className="h-6 w-20 text-teal-signal"
              fill="none"
              role="img"
              aria-label="Kunal Mamgai calligraphic signature"
            >
              <path
                ref={signaturePathRef}
                d="M14 54 L14 14 M14 36 L38 14 M22 28 L42 54 C 48 44, 56 32, 66 44 C 72 52, 82 28, 92 42 C 98 50, 108 32, 118 46 C 128 36, 138 30, 146 48 C 154 22, 166 12, 164 50 C 174 34, 186 38, 206 32"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
