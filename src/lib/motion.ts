import type { Variants } from 'framer-motion'

export const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

export const DEFAULT_VIEWPORT = {
  once: true,
  amount: 0.16,
} as const

/**
 * Fade-up reveal preset that settles cleanly for editorial section blocks.
 */
export function getRevealVariants(reducedMotion: boolean): Variants {
  if (reducedMotion) {
    return {
      hidden: { opacity: 1, y: 0 },
      visible: { opacity: 1, y: 0, transition: { duration: 0 } },
    }
  }

  return {
    hidden: { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.35, ease: EDITORIAL_EASE },
    },
  }
}

/**
 * Stagger container preset for grids and chronological timelines.
 */
export function getStaggerContainerVariants(reducedMotion: boolean): Variants {
  if (reducedMotion) {
    return {
      hidden: { opacity: 1 },
      visible: { opacity: 1 },
    }
  }

  return {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.06,
      },
    },
  }
}
