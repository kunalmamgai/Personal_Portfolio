import { motion } from 'framer-motion'
import { Trophy } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { achievementsData } from '@/data/achievements'
import { useReducedMotionPreference } from '@/hooks/useReducedMotion'
import { DEFAULT_VIEWPORT, getRevealVariants, getStaggerContainerVariants } from '@/lib/motion'

export function HackathonsSection() {
  const reducedMotion = useReducedMotionPreference()
  const itemVariants = getRevealVariants(reducedMotion)
  const containerVariants = getStaggerContainerVariants(reducedMotion)

  return (
    <section
      id="hackathons"
      aria-labelledby="hackathons-heading"
      className="border-b border-border bg-surface/35 py-8 md:py-12"
    >
      <div className="mx-auto max-w-layout px-2 sm:px-3 lg:px-4">
        <SectionHeader
          index="02"
          eyebrow="Timeline"
          title="Hackathons & Achievements"
          description="Chronological log of shipped competition prototypes, national finals, and foundational engineering milestones."
          headingId="hackathons-heading"
        />

        <motion.ol
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={DEFAULT_VIEWPORT}
          className="relative ml-1 space-y-4 border-l border-border pl-3 md:ml-2 md:pl-4"
        >
          {achievementsData.map((entry) => (
            <motion.li key={entry.id} variants={itemVariants} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-3 top-2 flex h-2 w-2 -translate-x-1/2 items-center justify-center rounded-full border border-accent bg-bg md:-left-4"
              >
                <span className="h-1 w-1 rounded-full bg-accent" />
              </span>

              <div className="rounded-lg border border-border bg-surface p-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1">
                    <Badge variant="outline">{entry.period}</Badge>
                    <Badge variant="accent">{entry.type}</Badge>
                  </div>
                  <div className="inline-flex items-center gap-1 font-mono text-xs font-medium text-accent">
                    <Trophy className="h-2 w-2" aria-hidden="true" />
                    <span>{entry.outcome}</span>
                  </div>
                </div>

                <h3 className="mt-2 font-display text-xl font-bold text-text">{entry.title}</h3>
                <p className="font-mono text-xs text-text-muted">{entry.eventOrOrg}</p>
                <p className="mt-2 text-sm text-text-muted">{entry.summary}</p>

                <ul className="mt-2 space-y-1 border-t border-border pt-2 text-xs text-text-muted">
                  {entry.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-1">
                      <span aria-hidden="true" className="text-accent">
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  )
}
