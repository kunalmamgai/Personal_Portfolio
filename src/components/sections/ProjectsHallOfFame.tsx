'use client'

import { ArrowUpRight, FolderGit2, Layers } from 'lucide-react'
import Link from 'next/link'
import { useMemo, useState } from 'react'
import { ProjectDetailModal } from '@/components/sections/ProjectDetailModal'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { ProjectEmblemSvg, ProjectHoverPreview } from '@/components/ui/ProjectVisuals'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { projectsData } from '@/data/projects'
import type { ProjectCategory, ProjectEntry } from '@/data/types'
import { cn } from '@/lib/cn'

const CATEGORIES: ProjectCategory[] = ['All', 'Full-Stack', 'AI / Agents', 'Systems & IoT']

export function ProjectsHallOfFame() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All')
  const [selectedProject, setSelectedProject] = useState<ProjectEntry | null>(null)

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
      className="border-t border-obsidian-line bg-obsidian py-10 text-bone md:py-12"
    >
      <div className="mx-auto max-w-layout px-2 sm:px-3 lg:px-4">
        <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <SectionHeader
            index="05"
            eyebrow="Hall of Fame"
            title="Projects & Shipped Systems"
            description="Hover any card to crossfade from emblem to schematic preview. Inspect full architecture via modal or dedicated route."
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
                    'rounded-md border px-2 py-1 font-mono text-xs transition-colors duration-150',
                    selected
                      ? 'border-teal-signal bg-teal-signal font-semibold text-teal-ink'
                      : 'border-obsidian-line bg-obsidian-card text-muted hover:border-teal-signal hover:text-bone'
                  )}
                >
                  {category}
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <article
              key={project.slug}
              className="group flex flex-col justify-between overflow-hidden rounded-xl border border-obsidian-line bg-obsidian-card transition-colors duration-300 hover:border-teal-signal/70"
            >
              <div>
                {/* Crossfade Visual Surface */}
                <div className="relative aspect-square w-full overflow-hidden border-b border-obsidian-line bg-[#0B1316]">
                  {/* Minimal Default Emblem Layer */}
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-3 transition-opacity duration-500 group-hover:opacity-15 group-focus-within:opacity-15">
                    <ProjectEmblemSvg slug={project.slug} />
                    <span className="font-mono text-xs uppercase tracking-widest text-muted">
                      {project.category} • {project.year}
                    </span>
                  </div>

                  {/* Full-Bleed Architectural UI Preview on Hover */}
                  <div className="pointer-events-none absolute inset-0 scale-105 opacity-0 transition-all duration-500 ease-out group-hover:scale-100 group-hover:opacity-100 group-focus-within:scale-100 group-focus-within:opacity-100">
                    <ProjectHoverPreview slug={project.slug} />
                  </div>

                  <div className="pointer-events-none absolute left-2 top-2">
                    <Badge variant="accent" className="bg-obsidian/90 backdrop-blur-sm">
                      {project.year}
                    </Badge>
                  </div>
                </div>

                {/* Metadata Body */}
                <div className="space-y-2 p-3">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="block font-display text-xl font-bold text-bone transition-colors duration-150 hover:text-teal-signal"
                  >
                    {project.title}
                  </Link>

                  <p className="text-sm text-muted">{project.oneLineProblem}</p>

                  <div className="rounded-md border border-obsidian-line bg-obsidian/70 p-2">
                    <p className="font-mono text-xs text-muted">Impact / Outcome</p>
                    <p className="mt-0.5 text-xs font-medium text-teal-signal">
                      {project.impactMetricOrAward}
                    </p>
                  </div>

                  <ul aria-label={`${project.title} stack`} className="flex flex-wrap gap-1 pt-0.5">
                    {project.stack.map((tech) => (
                      <li key={tech}>
                        <Badge>{tech}</Badge>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-obsidian-line px-3 py-2">
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setSelectedProject(project)}
                    className="px-1 text-bone hover:text-teal-signal"
                  >
                    <Layers className="h-2 w-2" aria-hidden="true" />
                    <span>Quick View</span>
                  </Button>

                  <Link
                    href={`/projects/${project.slug}`}
                    className="font-mono text-xs text-teal-signal underline decoration-teal-signal/40 underline-offset-4 hover:decoration-teal-signal"
                  >
                    Case Study
                  </Link>
                </div>

                <div className="flex items-center gap-2">
                  {project.links.repo ? (
                    <a
                      href={project.links.repo}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} GitHub repository`}
                      className="inline-flex items-center gap-1 font-mono text-xs text-muted transition-colors duration-150 hover:text-teal-signal"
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
                      aria-label={`${project.title} live deployment`}
                      className="inline-flex items-center gap-1 font-mono text-xs font-medium text-teal-signal transition-opacity duration-150 hover:opacity-80"
                    >
                      <span>Live</span>
                      <ArrowUpRight className="h-2 w-2" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ProjectDetailModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  )
}
