'use client'

import { type CSSProperties, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { SkillIcon } from '@/components/ui/SkillIcon'
import { skillsData } from '@/data/skills'
import type { SkillId, SkillItem } from '@/data/types'
import { cn } from '@/lib/cn'

export function SkillsSection() {
  const cardRefs = useRef<Array<HTMLDivElement | null>>([])
  const rafRef = useRef<number | null>(null)
  const lastPointerRef = useRef<{ x: number; y: number } | null>(null)

  const [hoveredId, setHoveredId] = useState<SkillId | null>(null)

  const skillById = useMemo(() => {
    const map = new Map<SkillId, SkillItem>()
    for (const group of skillsData) {
      for (const item of group.items) {
        map.set(item.id, item)
      }
    }
    return map
  }, [])

  const activeSkill = hoveredId ? (skillById.get(hoveredId) ?? null) : null
  const companionSet = useMemo(() => {
    return new Set<SkillId>(activeSkill?.related ?? [])
  }, [activeSkill])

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

  return (
    <section
      id="skills"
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
          className="mb-4"
        />

        {/* Asymmetric 12-Column Bento Grid */}
        <div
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
              className={cn(
                'bento-card group/card flex flex-col rounded-xl border border-obsidian-line bg-[#11181B] p-3 transition-colors duration-200 hover:border-teal-signal/30',
                group.colSpanClass
              )}
            >
              <div className="relative z-10">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-xl font-bold text-bone">{group.title}</h3>
                  <span className="font-mono text-xs tracking-wider text-muted transition-colors duration-200 group-hover/card:text-teal-signal group-focus-within/card:text-teal-signal">
                    {group.indexLabel}
                  </span>
                </div>

                <p className="mt-1 text-xs text-muted">{group.summary}</p>

                <div className="my-2 h-px bg-white/[0.07]" />

                <ul aria-label={`${group.title} technologies`} className="flex flex-wrap gap-1">
                  {group.items.map((skill) => {
                    const isActive = hoveredId === skill.id
                    const isCompanion =
                      !isActive && hoveredId !== null && companionSet.has(skill.id)
                    const isDimmed = hoveredId !== null && !isActive && !isCompanion

                    return (
                      <li key={skill.id}>
                        <button
                          type="button"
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
