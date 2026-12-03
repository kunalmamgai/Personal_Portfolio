import { motion } from 'framer-motion'
import { ArrowUpRight, FolderGit2, Layers } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { projectsData } from '@/data/projects'
import type { ProjectCategory, ProjectEntry } from '@/data/types'
import { useReducedMotionPreference } from '@/hooks/useReducedMotion'
import { cn } from '@/lib/cn'
import { DEFAULT_VIEWPORT, getRevealVariants, getStaggerContainerVariants } from '@/lib/motion'

const CATEGORIES: ProjectCategory[] = ['All', 'Full-Stack', 'AI / Agents', 'Systems & IoT']

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectEntry) => void
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All')
  const reducedMotion = useReducedMotionPreference()
  const itemVariants = getRevealVariants(reducedMotion)
  const containerVariants = getStaggerContainerVariants(reducedMotion)

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') {
      return projectsData
    }
    return projectsData.filter((project) => project.category === activeCategory)
  }, [activeCategory])

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-border bg-bg py-8 md:py-12"
    >
      <div className="mx-auto max-w-layout px-2 sm:px-3 lg:px-4">
        <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <SectionHeader
            index="01"
            eyebrow="Selected Work"
            title="Projects & Systems"
            description="Shipped full-stack products, AI reasoning agents, and hackathon systems—each clickable for architecture notes and post-mortem improvements."
            headingId="projects-heading"
            className="mb-0"
          />

          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-1"
          >
            {CATEGORIES.map((category) => {
              const selected = activeCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActiveCategory(category)}
                  className={cn(
                    'rounded-md border px-2 py-1 font-mono text-xs transition-colors duration-fast',
                    selected
                      ? 'border-accent bg-accent font-semibold text-accent-fg'
                      : 'border-border bg-surface text-text-muted hover:border-accent hover:text-text'
                  )}
                >
                  {category}
                </button>
              )
            })}
          </div>
        </div>

        <motion.div
          key={activeCategory}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={DEFAULT_VIEWPORT}
          className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3"
        >
          {filteredProjects.map((project) => (
            <motion.article
              key={project.slug}
              variants={itemVariants}
              whileHover={reducedMotion ? undefined : { y: -2 }}
              className={cn(
                'flex flex-col justify-between rounded-lg border bg-surface p-3 transition-colors duration-fast hover:border-accent',
                project.isTodo ? 'border-dashed border-border' : 'border-border'
              )}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant={project.isTodo ? 'outline' : 'accent'}>{project.category}</Badge>
                  <span className="font-mono text-xs text-text-muted">{project.year}</span>
                </div>

                <h3 className="font-display text-xl font-bold text-text">{project.title}</h3>

                <p className="text-sm text-text-muted">{project.oneLineProblem}</p>

                <div className="rounded-md border border-border bg-surface-subtle/60 p-2">
                  <p className="font-mono text-xs text-text-muted">Impact / Recognition</p>
                  <p className="mt-0.5 text-xs font-medium text-text">
                    {project.impactMetricOrAward}
                  </p>
                </div>

                <ul
                  aria-label={`${project.title} technology stack`}
                  className="flex flex-wrap gap-1"
                >
                  {project.stack.map((tech) => (
                    <li key={tech}>
                      <Badge>{tech}</Badge>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onSelectProject(project)}
                  className="px-1 text-text hover:text-accent"
                >
                  <Layers className="h-2 w-2" aria-hidden="true" />
                  <span>Details &amp; Architecture</span>
                </Button>

                <div className="flex items-center gap-2">
                  {project.links.repo ? (
                    <a
                      href={project.links.repo}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} GitHub repository`}
                      className="inline-flex items-center gap-1 font-mono text-xs text-text-muted transition-colors duration-fast hover:text-accent"
                    >
                      <FolderGit2 className="h-2 w-2" aria-hidden="true" />
                      <span>Repo</span>
                    </a>
                  ) : null}

                  {project.links.live ? (
                    <a
                      href={project.links.live}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} live site`}
                      className="inline-flex items-center gap-1 font-mono text-xs font-medium text-accent transition-opacity duration-fast hover:opacity-80"
                    >
                      <span>Live</span>
                      <ArrowUpRight className="h-2 w-2" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
