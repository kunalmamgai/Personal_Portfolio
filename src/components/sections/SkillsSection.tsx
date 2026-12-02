import { motion } from 'framer-motion'
import { Badge } from '@/components/ui/Badge'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { skillsData } from '@/data/skills'
import { useReducedMotionPreference } from '@/hooks/useReducedMotion'
import { DEFAULT_VIEWPORT, getRevealVariants, getStaggerContainerVariants } from '@/lib/motion'

export function SkillsSection() {
  const reducedMotion = useReducedMotionPreference()
  const itemVariants = getRevealVariants(reducedMotion)
  const containerVariants = getStaggerContainerVariants(reducedMotion)

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-border bg-bg py-8 md:py-12"
    >
      <div className="mx-auto max-w-layout px-2 sm:px-3 lg:px-4">
        <SectionHeader
          index="03"
          eyebrow="Capabilities"
          title="Skills & Tooling"
          description="Grouped by engineering domain—focused on real technologies shipped in projects rather than arbitrary proficiency percentages."
          headingId="skills-heading"
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={DEFAULT_VIEWPORT}
          className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {skillsData.map((group) => (
            <motion.div
              key={group.id}
              variants={itemVariants}
              whileHover={reducedMotion ? undefined : { y: -2 }}
              className="flex flex-col justify-between rounded-lg border border-border bg-surface p-3 transition-colors duration-fast hover:border-accent"
            >
              <div className="space-y-1">
                <h3 className="font-display text-xl font-bold text-text">{group.title}</h3>
                <p className="text-xs text-text-muted">{group.summary}</p>
              </div>

              <ul
                aria-label={`${group.title} technologies`}
                className="mt-3 flex flex-wrap gap-1 border-t border-border pt-2"
              >
                {group.items.map((item) => (
                  <li key={item}>
                    <Badge variant={item.includes('TODO') ? 'outline' : 'default'}>{item}</Badge>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
