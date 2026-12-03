'use client'

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight, Trophy } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useRef } from 'react'
import { Badge } from '@/components/ui/Badge'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { narrativeData } from '@/data/narrative'
import { cn } from '@/lib/cn'

gsap.registerPlugin(ScrollTrigger)

export function CollageSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const track = trackRef.current
    if (!section || !track) return

    const mm = gsap.matchMedia()

    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const horizTween = gsap.to(track, {
          xPercent: -55,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            pin: true,
            scrub: 1,
            end: '+=2000',
            invalidateOnRefresh: true,
          },
        })

        const cards = track.querySelectorAll<HTMLElement>('[data-parallax-card]')
        cards.forEach((card) => {
          const speed = Number(card.dataset.parallaxSpeed ?? '0')
          if (!speed) return
          gsap.to(card, {
            y: speed,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              containerAnimation: horizTween,
              start: 'left right',
              end: 'right left',
              scrub: true,
            },
          })
        })
      }, section)

      return () => ctx.revert()
    })

    return () => mm.revert()
  }, [])

  return (
    <section
      id="hackathons"
      ref={sectionRef}
      aria-labelledby="hackathons-heading"
      className="overflow-hidden border-t border-obsidian-line bg-obsidian py-10 text-bone md:py-12"
    >
      <div className="mx-auto max-w-layout px-2 sm:px-3 lg:px-4">
        <SectionHeader
          index="03"
          eyebrow={narrativeData.collageEyebrow}
          title={narrativeData.collageTitle}
          description={narrativeData.collageSubtitle}
          headingId="hackathons-heading"
        />
      </div>

      <div className="mt-4 px-2 sm:px-3 lg:px-4">
        <div
          ref={trackRef}
          className="grid grid-cols-1 gap-3 md:flex md:w-max md:flex-row md:items-start md:gap-4 md:py-4"
        >
          {narrativeData.collageItems.map((item) => (
            <article
              key={item.id}
              data-parallax-card
              data-parallax-speed={item.parallaxSpeed}
              className={cn(
                'flex flex-col justify-between rounded-xl border border-obsidian-line bg-obsidian-card p-3 transition-colors duration-150 hover:border-teal-signal/70 md:w-96 md:shrink-0',
                item.offsetClass
              )}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="accent">{item.tag}</Badge>
                  <span className="font-mono text-xs text-muted">{item.year}</span>
                </div>

                <div>
                  <h3 className="font-display text-xl font-bold text-bone">{item.title}</h3>
                  <p className="mt-0.5 font-mono text-xs text-muted">{item.event}</p>
                </div>

                <div className="flex items-center gap-1 rounded-md border border-obsidian-line bg-obsidian/70 p-2">
                  <Trophy className="h-2 w-2 shrink-0 text-teal-signal" aria-hidden="true" />
                  <span className="text-xs font-semibold text-teal-signal">{item.metric}</span>
                </div>

                <ul aria-label={`${item.title} technologies`} className="flex flex-wrap gap-1">
                  {item.stack.map((tech) => (
                    <li key={tech}>
                      <Badge>{tech}</Badge>
                    </li>
                  ))}
                </ul>
              </div>

              {item.slug ? (
                <div className="mt-3 border-t border-obsidian-line pt-2">
                  <Link
                    href={`/projects/${item.slug}`}
                    className="inline-flex items-center gap-1 font-mono text-xs font-medium text-teal-signal hover:underline"
                  >
                    <span>Read build architecture</span>
                    <ArrowUpRight className="h-2 w-2" aria-hidden="true" />
                  </Link>
                </div>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
