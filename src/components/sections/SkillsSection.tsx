import { Badge } from '@/components/ui/Badge'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { skillsData } from '@/data/skills'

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
          description="Languages, frameworks, datastores, mobile libraries, and AI tooling used across shipped competition and production systems."
          headingId="skills-heading"
        />

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {skillsData.map((group) => (
            <div
              key={group.id}
              className="flex flex-col justify-between rounded-xl border border-obsidian-line bg-obsidian-card p-3 transition-colors duration-150 hover:border-teal-signal/60"
            >
              <div className="space-y-1">
                <h3 className="font-display text-xl font-bold text-bone">{group.title}</h3>
                <p className="text-xs text-muted">{group.summary}</p>
              </div>

              <ul
                aria-label={`${group.title} technologies`}
                className="mt-3 flex flex-wrap gap-1 border-t border-obsidian-line pt-2"
              >
                {group.items.map((item) => (
                  <li key={item}>
                    <Badge>{item}</Badge>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
