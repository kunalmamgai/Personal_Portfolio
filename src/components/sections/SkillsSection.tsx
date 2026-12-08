'use client'

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight, Sparkles, X } from 'lucide-react'
import Link from 'next/link'
import { type CSSProperties, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { SkillIcon } from '@/components/ui/SkillIcon'
import { projectsData } from '@/data/projects'
import { skillsData } from '@/data/skills'
import type { SkillId, SkillItem } from '@/data/types'
import { useReducedMotionPreference } from '@/hooks/useReducedMotion'
import { cn } from '@/lib/cn'

gsap.registerPlugin(ScrollTrigger)

const SCRAMBLE_CHARS = '0123456789ABCDEF/#*'

const PROOF_PROJECT_LABELS: Record<string, string> = {
  'razorpay-agentic-commerce': 'Razorpay Agent',
  'adaptive-dsa': 'Adaptive DSA',
}

function getProofProjectLabel(slug: string, title: string): string {
  return PROOF_PROJECT_LABELS[slug] ?? title.split(':')[0]
}

interface IndexBadgeProps {
  label: string
  triggerCount: number
  reducedMotion: boolean
}

function CardIndexBadge({ label, triggerCount, reducedMotion }: IndexBadgeProps) {
  const [scrambledText, setScrambledText] = useState<string | null>(null)

  useEffect(() => {
    if (reducedMotion || triggerCount === 0) {
      return
    }

    let step = 0
    const totalSteps = 4
    const timer = window.setInterval(() => {
      step += 1
      if (step >= totalSteps) {
        window.clearInterval(timer)
        setScrambledText(null)
        return
      }
      const next = label
        .split('')
        .map((ch) => {
          if (ch === ' ' || ch === '/') return ch
          return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)]
        })
        .join('')
      setScrambledText(next)
    }, 45)

    return () => {
      window.clearInterval(timer)
    }
  }, [label, triggerCount, reducedMotion])

  return (
    <span className="font-mono text-xs tracking-wider text-muted transition-colors duration-200 group-hover/card:text-teal-signal group-focus-within/card:text-teal-signal">
      {reducedMotion ? label : (scrambledText ?? label)}
    </span>
  )
}

export function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<Array<HTMLDivElement | null>>([])
  const rafRef = useRef<number | null>(null)
  const lastPointerRef = useRef<{ x: number; y: number } | null>(null)

  const reducedMotion = useReducedMotionPreference()
  const [hoveredId, setHoveredId] = useState<SkillId | null>(null)
  const [lockedId, setLockedId] = useState<SkillId | null>(null)
  const [scrambleCounts, setScrambleCounts] = useState<Record<string, number>>({})

  const skillById = useMemo(() => {
    const map = new Map<SkillId, SkillItem>()
    for (const group of skillsData) {
      for (const item of group.items) {
        map.set(item.id, item)
      }
    }
    return map
  }, [])

  const projectsBySlug = useMemo(() => {
    const map = new Map<string, (typeof projectsData)[number]>()
    for (const project of projectsData) {
      map.set(project.slug, project)
    }
    return map
  }, [])

  const activeId = hoveredId ?? lockedId
  const activeSkill = activeId ? (skillById.get(activeId) ?? null) : null
  const companionSet = useMemo(() => {
    return new Set<SkillId>(activeSkill?.related ?? [])
  }, [activeSkill])

  // Escape & outside pointer click reset locked proof inspection cleanly
  useEffect(() => {
    if (lockedId === null) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLockedId(null)
        setHoveredId(null)
      }
    }

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null
      if (sectionRef.current && target && !sectionRef.current.contains(target)) {
        setLockedId(null)
        setHoveredId(null)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('pointerdown', handlePointerDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('pointerdown', handlePointerDown)
    }
  }, [lockedId])

  // GSAP ScrollTrigger card stagger entrance (skipped under prefers-reduced-motion)
  useEffect(() => {
    const gridEl = gridRef.current
    if (!gridEl) return

    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const cards = cardRefs.current.filter((el): el is HTMLDivElement => el !== null)
      if (cards.length === 0) return

      const ctx = gsap.context(() => {
        gsap.from(cards, {
          y: 24,
          opacity: 0,
          duration: 0.5,
          stagger: 0.07,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: gridEl,
            start: 'top 84%',
            once: true,
          },
        })
      }, sectionRef)

      return () => ctx.revert()
    })

    return () => {
      mm.revert()
    }
  }, [])

  // Cleanup any pending spotlight rAF on unmount
  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current)
      }
    }
  }, [])

  const handleGridPointerMove = useCallback((event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch') return
    lastPointerRef.current = { x: event.clientX, y: event.clientY }

    if (rafRef.current !== null) return

    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null
      const coords = lastPointerRef.current
      if (!coords) return

      for (const card of cardRefs.current) {
        if (!card) continue
        const rect = card.getBoundingClientRect()
        const relX = coords.x - rect.left
        const relY = coords.y - rect.top
        card.style.setProperty('--mouse-x', `${relX}px`)
        card.style.setProperty('--mouse-y', `${relY}px`)
        card.style.setProperty('--spotlight-opacity', '1')
      }
    })
  }, [])

  const handleGridPointerLeave = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }
    for (const card of cardRefs.current) {
      if (!card) continue
      card.style.setProperty('--spotlight-opacity', '0')
    }
  }, [])

  const triggerCardScramble = useCallback((groupId: string) => {
    setScrambleCounts((prev) => ({
      ...prev,
      [groupId]: (prev[groupId] ?? 0) + 1,
    }))
  }, [])

  const proofProjects = useMemo(() => {
    if (!activeSkill) return []
    return activeSkill.projectSlugs
      .map((slug) => projectsBySlug.get(slug))
      .filter((proj): proj is (typeof projectsData)[number] => Boolean(proj))
  }, [activeSkill, projectsBySlug])

  return (
    <section
      id="skills"
      ref={sectionRef}
      aria-labelledby="skills-heading"
      className="border-t border-obsidian-line bg-obsidian py-10 text-bone md:py-12"
    >
      <div className="mx-auto max-w-layout px-2 sm:px-3 lg:px-4">
        <SectionHeader
          index="06"
          eyebrow="Capabilities"
          title="Technical Stack"
          description="Languages, frameworks, datastores, mobile libraries, and AI tooling connected directly to shipped systems."
          headingId="skills-heading"
          className="mb-3"
        />

        {/* Interactive "Shipped In" Proof Telemetry Bar */}
        <div
          aria-live="polite"
          className="mb-4 rounded-xl border border-white/[0.08] bg-[#11181B] px-2 py-2 transition-colors duration-200 md:flex md:min-h-12 md:items-center md:px-3 md:py-1 lg:min-h-10"
        >
          {activeSkill ? (
            <div className="flex w-full min-w-0 flex-col gap-1 lg:flex-row lg:items-center lg:justify-between lg:gap-2">
              <div className="flex min-w-0 flex-1 items-start gap-1 sm:items-center">
                <span
                  style={{
                    color: activeSkill.brandHex,
                    borderColor: `color-mix(in srgb, ${activeSkill.brandHex} 45%, transparent)`,
                    backgroundColor: `color-mix(in srgb, ${activeSkill.brandHex} 12%, transparent)`,
                  }}
                  className="inline-flex shrink-0 items-center gap-1 rounded-md border px-1 py-0.5 font-mono text-xs font-semibold"
                >
                  <SkillIcon iconKey={activeSkill.iconKey} />
                  <span>{activeSkill.name}</span>
                </span>

                <p className="min-w-0 flex-1 text-xs leading-snug text-bone/90 sm:text-sm lg:line-clamp-2">
                  {activeSkill.usage}
                </p>
              </div>

              <div className="flex min-w-0 max-w-full shrink-0 flex-wrap items-center gap-1">
                {proofProjects.length > 0 ? (
                  <>
                    <span className="font-mono text-xs text-muted">SHIPPED IN:</span>
                    {proofProjects.map((project) => (
                      <Link
                        key={project.slug}
                        href={`/projects/${project.slug}`}
                        title={project.title}
                        className="inline-flex max-w-full min-w-0 items-center gap-0.5 rounded-md border border-teal-signal/35 bg-teal-signal/10 px-1 py-0.5 font-mono text-xs font-medium text-teal-signal transition-colors duration-150 hover:border-teal-signal hover:bg-teal-signal hover:text-teal-ink"
                      >
                        <span className="min-w-0 truncate sm:max-w-xs">
                          {getProofProjectLabel(project.slug, project.title)}
                        </span>
                        <ArrowUpRight className="h-2 w-2 shrink-0" aria-hidden="true" />
                      </Link>
                    ))}
                  </>
                ) : null}

                {lockedId !== null ? (
                  <button
                    type="button"
                    onClick={() => {
                      setLockedId(null)
                      setHoveredId(null)
                    }}
                    aria-label="Clear selected technology"
                    className="ml-1 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-md border border-white/[0.12] bg-white/[0.04] text-muted transition-colors duration-150 hover:border-teal-signal hover:text-teal-signal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-signal"
                  >
                    <X className="h-2 w-2" aria-hidden="true" />
                  </button>
                ) : null}
              </div>
            </div>
          ) : (
            <div className="flex w-full min-w-0 items-center gap-1 font-mono text-xs tracking-wide text-muted">
              <Sparkles className="h-2 w-2 shrink-0 text-teal-signal" aria-hidden="true" />
              <span className="min-w-0">
                INSPECTOR // HOVER OR CLICK ANY TECHNOLOGY TO TRACE SHIPPED SYSTEMS
              </span>
            </div>
          )}
        </div>

        {/* Asymmetric 12-Column Bento Grid */}
        <div
          ref={gridRef}
          onPointerMove={handleGridPointerMove}
          onPointerLeave={handleGridPointerLeave}
          className="grid grid-cols-1 gap-2 md:grid-cols-2 md:gap-3 lg:grid-cols-12"
        >
          {skillsData.map((group, idx) => (
            <div
              key={group.id}
              ref={(el) => {
                cardRefs.current[idx] = el
              }}
              onMouseEnter={() => triggerCardScramble(group.id)}
              onFocusCapture={() => triggerCardScramble(group.id)}
              className={cn(
                'bento-card group/card flex flex-col rounded-xl border border-obsidian-line bg-[#11181B] p-3 transition-colors duration-200 hover:border-teal-signal/30',
                group.colSpanClass
              )}
            >
              <div className="relative z-10">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-xl font-bold text-bone">{group.title}</h3>
                  <CardIndexBadge
                    label={group.indexLabel}
                    triggerCount={scrambleCounts[group.id] ?? 0}
                    reducedMotion={reducedMotion}
                  />
                </div>

                <p className="mt-1 text-xs text-muted">{group.summary}</p>

                <div className="my-2 h-px bg-white/[0.07]" />

                <ul aria-label={`${group.title} technologies`} className="flex flex-wrap gap-1">
                  {group.items.map((skill) => {
                    const isActive = activeId === skill.id
                    const isLocked = lockedId === skill.id
                    const isCompanion = !isActive && activeId !== null && companionSet.has(skill.id)
                    const isDimmed = activeId !== null && !isActive && !isCompanion

                    return (
                      <li key={skill.id}>
                        <button
                          type="button"
                          aria-pressed={isLocked}
                          data-active={isActive ? 'true' : undefined}
                          data-companion={isCompanion ? 'true' : undefined}
                          data-dimmed={isDimmed ? 'true' : undefined}
                          style={{ '--brand': skill.brandHex } as CSSProperties}
                          onMouseEnter={() => setHoveredId(skill.id)}
                          onMouseLeave={() =>
                            setHoveredId((prev) => (prev === skill.id ? null : prev))
                          }
                          onFocus={() => setHoveredId(skill.id)}
                          onBlur={() => setHoveredId((prev) => (prev === skill.id ? null : prev))}
                          onClick={() =>
                            setLockedId((prev) => (prev === skill.id ? null : skill.id))
                          }
                          className="skill-pill inline-flex items-center gap-1 whitespace-nowrap rounded-md border border-white/[0.08] bg-white/[0.02] px-2 py-1 font-mono text-xs text-bone/90 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-signal"
                        >
                          <SkillIcon iconKey={skill.iconKey} className="skill-pill-icon" />
                          <span>{skill.name}</span>
                        </button>
                      </li>
                    )
                  })}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
