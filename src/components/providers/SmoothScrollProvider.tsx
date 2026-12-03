'use client'

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { type ReactNode, useEffect } from 'react'

gsap.registerPlugin(ScrollTrigger)

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    const mm = gsap.matchMedia()
    let lenis: Lenis | null = null
    let tickerCallback: ((time: number) => void) | null = null

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      lenis = new Lenis({
        lerp: 0.085,
        smoothWheel: true,
      })

      lenis.on('scroll', ScrollTrigger.update)

      tickerCallback = (time: number) => {
        lenis?.raf(time * 1000)
      }

      gsap.ticker.add(tickerCallback)
      gsap.ticker.lagSmoothing(0)

      return () => {
        if (tickerCallback) {
          gsap.ticker.remove(tickerCallback)
        }
        lenis?.destroy()
        lenis = null
      }
    })

    return () => {
      mm.revert()
    }
  }, [])

  return <>{children}</>
}
