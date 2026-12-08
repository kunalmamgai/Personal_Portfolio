import type { CSSProperties } from 'react'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { SkillIcon } from '@/components/ui/SkillIcon'
import { skillsData } from '@/data/skills'
import { cn } from '@/lib/cn'

export function SkillsSection() {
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
        <div className="grid grid-cols-1 gap-2 md:grid-cols-2 md:gap-3 lg:grid-cols-12">
          {skillsData.map((group) => (
            <div
              key={group.id}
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
                  {group.items.map((skill) => (
                    <li key={skill.id}>
                      <button
                        type="button"
                        style={{ '--brand': skill.brandHex } as CSSProperties}
                        className="skill-pill inline-flex items-center gap-1 whitespace-nowrap rounded-md border border-white/[0.08] bg-white/[0.02] px-2 py-1 font-mono text-xs text-bone/90 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-signal"
                      >
                        <SkillIcon iconKey={skill.iconKey} className="skill-pill-icon" />
                        <span>{skill.name}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
