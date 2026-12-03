'use client'

import { ExternalLink, GitBranch } from 'lucide-react'
import Link from 'next/link'
import { Badge } from '@/components/ui/Badge'
import { LinkButton } from '@/components/ui/Button'
import { Modal } from '@/components/ui/Modal'
import type { ProjectEntry } from '@/data/types'

interface ProjectDetailModalProps {
  project: ProjectEntry | null
  onClose: () => void
}

export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  const titleId = project ? `project-modal-${project.slug}` : 'project-modal-title'

  return (
    <Modal isOpen={project !== null} onClose={onClose} titleId={titleId}>
      {project ? (
        <div className="space-y-3 pr-4">
          <div className="flex flex-wrap items-center gap-1">
            <Badge variant="accent">{project.category}</Badge>
            <Badge variant="outline">{project.year}</Badge>
          </div>

          <div className="space-y-1">
            <h3 id={titleId} className="font-display text-2xl font-bold text-bone md:text-3xl">
              {project.title}
            </h3>
            <p className="text-sm text-muted">{project.oneLineProblem}</p>
          </div>

          <div className="rounded-md border border-obsidian-line bg-obsidian/80 p-2">
            <p className="font-mono text-xs uppercase tracking-wider text-muted">
              Outcome / Benchmark
            </p>
            <p className="mt-1 text-sm font-medium text-teal-signal">
              {project.impactMetricOrAward}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <div className="space-y-1">
              <h4 className="font-display text-base font-semibold text-bone">Problem</h4>
              <p className="text-sm text-muted">{project.detail.problem}</p>
            </div>

            <div className="space-y-1">
              <h4 className="font-display text-base font-semibold text-bone">Approach</h4>
              <p className="text-sm text-muted">{project.detail.approach}</p>
            </div>
          </div>

          <div className="space-y-1">
            <h4 className="font-display text-base font-semibold text-bone">Architecture</h4>
            <ul className="list-disc space-y-1 pl-3 text-sm text-muted">
              {project.detail.architecture.map((layer) => (
                <li key={layer}>{layer}</li>
              ))}
            </ul>
          </div>

          <div className="space-y-1">
            <h4 className="font-display text-base font-semibold text-bone">
              What I&apos;d Improve
            </h4>
            <ul className="list-disc space-y-1 pl-3 text-sm text-muted">
              {project.detail.improvements.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-1 border-t border-obsidian-line pt-2">
            {project.stack.map((tech) => (
              <Badge key={tech}>{tech}</Badge>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            {project.links.repo ? (
              <LinkButton
                href={project.links.repo}
                target="_blank"
                rel="noreferrer"
                variant="primary"
                size="md"
              >
                <GitBranch className="h-2 w-2" aria-hidden="true" />
                <span>Repository</span>
              </LinkButton>
            ) : null}

            {project.links.live ? (
              <LinkButton
                href={project.links.live}
                target="_blank"
                rel="noreferrer"
                variant={project.links.repo ? 'secondary' : 'primary'}
                size="md"
              >
                <ExternalLink className="h-2 w-2" aria-hidden="true" />
                <span>Live Deployment</span>
              </LinkButton>
            ) : null}

            <Link
              href={`/projects/${project.slug}`}
              onClick={onClose}
              className="ml-auto font-mono text-xs text-teal-signal underline underline-offset-4"
            >
              Open dedicated page →
            </Link>
          </div>
        </div>
      ) : null}
    </Modal>
  )
}
