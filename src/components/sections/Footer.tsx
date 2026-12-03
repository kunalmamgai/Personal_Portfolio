import { ArrowUp } from 'lucide-react'
import { siteConfig } from '@/data/site'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-obsidian-line bg-obsidian py-4 text-bone">
      <div className="mx-auto flex max-w-layout flex-col items-start justify-between gap-2 px-2 sm:flex-row sm:items-center sm:px-3 lg:px-4">
        <div className="space-y-1">
          <p className="font-display text-sm font-semibold text-bone">
            {siteConfig.name}{' '}
            <span className="font-mono text-xs text-muted">• {siteConfig.location}</span>
          </p>
          <p className="text-xs text-muted">
            © {year} {siteConfig.name}. Built with Next.js App Router, Tailwind CSS, GSAP &amp;
            Lenis.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {siteConfig.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target={social.external ? '_blank' : undefined}
              rel={social.external ? 'noreferrer' : undefined}
              className="text-xs font-medium text-muted transition-colors duration-150 hover:text-teal-signal"
            >
              {social.label}
            </a>
          ))}
          <a
            href="#top"
            aria-label="Back to top"
            className="inline-flex items-center gap-1 rounded-md border border-obsidian-line bg-obsidian-card px-2 py-1 font-mono text-xs text-muted transition-colors duration-150 hover:border-teal-signal hover:text-teal-signal"
          >
            <ArrowUp className="h-2 w-2" aria-hidden="true" />
            <span>Top</span>
          </a>
        </div>
      </div>
    </footer>
  )
}
