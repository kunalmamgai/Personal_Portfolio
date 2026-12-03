import { ArrowLeft, ExternalLink, GitBranch } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Footer } from '@/components/sections/Footer'
import { Navbar } from '@/components/sections/Navbar'
import { Badge } from '@/components/ui/Badge'
import { LinkButton } from '@/components/ui/Button'
import { ProjectHoverPreview } from '@/components/ui/ProjectVisuals'
import { projectsData } from '@/data/projects'

export function generateStaticParams() {
  return projectsData.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const project = projectsData.find((p) => p.slug === slug)
  if (!project) {
    return { title: 'Project Not Found' }
  }
  return {
    title: project.title,
    description: project.oneLineProblem,
  }
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = projectsData.find((p) => p.slug === slug)

  if (!project) {
    notFound()
  }

  return (
    <div id="top" className="flex min-h-screen flex-col bg-obsidian text-bone">
      <Navbar />

      <main id="main-content" className="flex-1 pt-12 pb-12">
        <article className="mx-auto max-w-layout px-2 sm:px-3 lg:px-4">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-1 font-mono text-xs text-teal-signal hover:underline"
          >
            <ArrowLeft className="h-2 w-2" aria-hidden="true" />
            <span>Back to Projects Hall of Fame</span>
          </Link>

          <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-1">
                <Badge variant="accent">{project.category}</Badge>
                <Badge variant="outline">{project.year}</Badge>
              </div>

              <h1 className="font-display text-3xl font-bold tracking-tight text-bone md:text-5xl">
                {project.title}
              </h1>

              <p className="text-base text-muted">{project.oneLineProblem}</p>

              <div className="rounded-xl border border-obsidian-line bg-obsidian-card p-3">
                <p className="font-mono text-xs uppercase tracking-widest text-muted">
                  Outcome &amp; Impact
                </p>
                <p className="mt-1 text-base font-semibold text-teal-signal">
                  {project.impactMetricOrAward}
                </p>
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
                    <span>GitHub Repository</span>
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
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="aspect-square overflow-hidden rounded-xl border border-obsidian-line bg-obsidian-card">
                <ProjectHoverPreview slug={project.slug} />
              </div>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 border-t border-obsidian-line pt-6 md:grid-cols-2">
            <section className="rounded-xl border border-obsidian-line bg-obsidian-card p-3">
              <h2 className="font-display text-xl font-bold text-bone">Problem</h2>
              <p className="mt-2 text-sm text-muted">{project.detail.problem}</p>
            </section>

            <section className="rounded-xl border border-obsidian-line bg-obsidian-card p-3">
              <h2 className="font-display text-xl font-bold text-bone">Approach</h2>
              <p className="mt-2 text-sm text-muted">{project.detail.approach}</p>
            </section>

            <section className="rounded-xl border border-obsidian-line bg-obsidian-card p-3">
              <h2 className="font-display text-xl font-bold text-bone">Architecture</h2>
              <ul className="mt-2 list-disc space-y-1 pl-3 text-sm text-muted">
                {project.detail.architecture.map((layer) => (
                  <li key={layer}>{layer}</li>
                ))}
              </ul>
            </section>

            <section className="rounded-xl border border-obsidian-line bg-obsidian-card p-3">
              <h2 className="font-display text-xl font-bold text-bone">What I&apos;d Improve</h2>
              <ul className="mt-2 list-disc space-y-1 pl-3 text-sm text-muted">
                {project.detail.improvements.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          </div>

          <div className="mt-5 flex flex-wrap gap-1">
            {project.stack.map((tech) => (
              <Badge key={tech}>{tech}</Badge>
            ))}
          </div>
        </article>
      </main>

      <Footer />
    </div>
  )
}
