'use client'

import { ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
import { narrativeData } from '@/data/narrative'
import { cn } from '@/lib/cn'

export function CodeLifeSplitSection() {
  const [hoveredCol, setHoveredCol] = useState<'code' | 'life' | null>(null)

  return (
    <section
      id="about"
      aria-labelledby="code-life-heading"
      className="border-t border-obsidian-line bg-obsidian py-10 text-bone md:py-12"
    >
      <div className="mx-auto max-w-layout px-2 sm:px-3 lg:px-4">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-teal-signal">
              04 / Dual Lens
            </p>
            <h2
              id="code-life-heading"
              className="mt-1 font-display text-3xl font-bold tracking-tight text-bone md:text-5xl"
            >
              In Code / Off Screen
            </h2>
          </div>
          <p className="max-w-reading text-sm text-muted">
            Hover or focus either side to shift focus between engineering architecture and hackathon
            sprint discipline.
          </p>
        </div>

        <div className="grid grid-cols-1 overflow-hidden rounded-xl border border-obsidian-line md:grid-cols-2">
          {narrativeData.splitColumns.map((col, idx) => {
            const isActive = hoveredCol === col.id
            const isDimmed = hoveredCol !== null && hoveredCol !== col.id
            const isExternalPdf = col.ctaHref.endsWith('.pdf')

            return (
              <div
                key={col.id}
                onMouseEnter={() => setHoveredCol(col.id)}
                onMouseLeave={() => setHoveredCol(null)}
                onFocusCapture={() => setHoveredCol(col.id)}
                onBlurCapture={() => setHoveredCol(null)}
                className={cn(
                  'flex flex-col justify-between gap-3 p-3 transition-all duration-300 md:p-5',
                  idx === 0 ? 'border-b border-obsidian-line md:border-b-0 md:border-r' : '',
                  isActive ? 'bg-obsidian-card' : 'bg-obsidian',
                  isDimmed ? 'opacity-65' : 'opacity-100'
                )}
              >
                <div className="space-y-2">
                  <p className="font-mono text-xs uppercase tracking-widest text-teal-signal">
                    {col.eyebrow}
                  </p>
                  <h3 className="font-display text-2xl font-bold text-bone md:text-3xl">
                    {col.title}
                  </h3>
                  <p className="text-sm text-muted md:text-base">{col.subtitle}</p>

                  <ul className="space-y-1 border-t border-obsidian-line pt-2 text-sm text-bone">
                    {col.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-1">
                        <span aria-hidden="true" className="text-teal-signal">
                          →
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2">
                  <a
                    href={col.ctaHref}
                    target={isExternalPdf ? '_blank' : undefined}
                    rel={isExternalPdf ? 'noreferrer' : undefined}
                    className="inline-flex items-center gap-1 rounded-md border border-obsidian-line bg-obsidian-card px-2 py-1 font-mono text-xs font-semibold text-teal-signal transition-colors duration-150 hover:border-teal-signal hover:bg-teal-signal hover:text-teal-ink"
                  >
                    <span>{col.ctaLabel}</span>
                    <ArrowUpRight className="h-2 w-2" aria-hidden="true" />
                  </a>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
