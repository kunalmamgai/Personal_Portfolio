import { ArrowRight, Mail } from 'lucide-react'
import { lazy, Suspense, useCallback, useState } from 'react'
import fallbackSvg from '@/assets/hero-fallback.svg'
import { Badge } from '@/components/ui/Badge'
import { LinkButton } from '@/components/ui/Button'
import { ErrorBoundary } from '@/components/ui/ErrorBoundary'
import { siteConfig } from '@/data/site'
import type { Theme } from '@/hooks/useTheme'
import { useWebGLSupport } from '@/hooks/useWebGLSupport'

const HeroScene3D = lazy(() => import('./HeroScene3D'))

interface HeroProps {
  theme: Theme
  onNavigateAnchor: (href: string) => void
}

function HeroStaticFallback({ caption }: { caption: string }) {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center rounded-md bg-surface-subtle/60 p-3 text-accent">
      <img
        src={fallbackSvg}
        alt="Geometric architectural blueprint prism"
        width={480}
        height={480}
        className="h-full w-full object-contain"
      />
      <span className="sr-only">{caption}</span>
    </div>
  )
}

export function Hero({ theme, onNavigateAnchor }: HeroProps) {
  const { canRender3D, reason } = useWebGLSupport()
  const [contextFailed, setContextFailed] = useState(false)

  const handleContextLost = useCallback(() => {
    setContextFailed(true)
  }, [])

  const show3D = canRender3D && !contextFailed
  const fallbackNode = <HeroStaticFallback caption={reason ?? 'Static geometric illustration'} />

  return (
    <section
      aria-labelledby="hero-heading"
      className="editorial-grid-bg border-b border-border bg-bg py-8 md:py-12"
    >
      <div className="mx-auto grid max-w-layout grid-cols-1 items-center gap-5 px-2 sm:px-3 lg:grid-cols-12 lg:px-4">
        <div className="space-y-3 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-1">
            <Badge variant="accent">B.Tech CSE • 2nd Year</Badge>
            <Badge variant="outline">{siteConfig.location}</Badge>
          </div>

          <div className="space-y-2">
            <h1
              id="hero-heading"
              className="font-display text-4xl font-bold tracking-tight text-text sm:text-5xl"
            >
              {siteConfig.name}
            </h1>
            <p className="max-w-reading font-display text-xl font-medium text-text sm:text-2xl">
              {siteConfig.tagline}
            </p>
            <p className="max-w-reading text-base text-text-muted">{siteConfig.role}.</p>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <LinkButton
              href="#projects"
              size="lg"
              variant="primary"
              onClick={(event) => {
                event.preventDefault()
                onNavigateAnchor('#projects')
              }}
            >
              <span>View work</span>
              <ArrowRight className="h-2 w-2" aria-hidden="true" />
            </LinkButton>

            <LinkButton
              href="#contact"
              size="lg"
              variant="secondary"
              onClick={(event) => {
                event.preventDefault()
                onNavigateAnchor('#contact')
              }}
            >
              <Mail className="h-2 w-2" aria-hidden="true" />
              <span>Contact</span>
            </LinkButton>
          </div>

          <ul
            aria-label="Primary profile links"
            className="flex flex-wrap items-center gap-3 border-t border-border pt-3 text-sm"
          >
            {siteConfig.socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target={social.external ? '_blank' : undefined}
                  rel={social.external ? 'noreferrer' : undefined}
                  className="font-mono text-xs text-text-muted underline decoration-border underline-offset-4 transition-colors duration-fast hover:text-accent hover:decoration-accent"
                >
                  {social.handle}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5">
          <div className="relative mx-auto aspect-square w-full max-w-md overflow-hidden rounded-lg border border-border bg-surface p-2 shadow-sm">
            {show3D ? (
              <ErrorBoundary fallback={fallbackNode}>
                <Suspense fallback={fallbackNode}>
                  <HeroScene3D theme={theme} onContextLost={handleContextLost} />
                </Suspense>
              </ErrorBoundary>
            ) : (
              fallbackNode
            )}

            <div className="pointer-events-none absolute bottom-2 left-2 right-2 flex items-center justify-between rounded-sm border border-border bg-bg/80 px-2 py-0.5 backdrop-blur-sm">
              <span className="font-mono text-xs text-text-muted">
                {show3D ? 'Interactive 3D Polyhedron' : 'Blueprint Fallback'}
              </span>
              <span className="font-mono text-xs text-accent">
                {show3D ? 'Drag to orbit' : 'Lightweight mode'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
