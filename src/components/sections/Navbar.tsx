import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { ThemeToggle } from '@/components/ui/ThemeToggle'
import { siteConfig } from '@/data/site'
import type { Theme } from '@/hooks/useTheme'

interface NavbarProps {
  theme: Theme
  onToggleTheme: () => void
  onNavigateAnchor: (href: string) => void
}

export function Navbar({ theme, onToggleTheme, onNavigateAnchor }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) return
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [menuOpen])

  const handleLinkClick = (href: string) => {
    setMenuOpen(false)
    onNavigateAnchor(href)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/90 backdrop-blur-md">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-50 focus:rounded-md focus:bg-accent focus:px-2 focus:py-1 focus:text-sm focus:font-semibold focus:text-accent-fg"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex h-8 max-w-layout items-center justify-between gap-2 px-2 sm:px-3 lg:px-4">
        <a
          href="#top"
          onClick={(event) => {
            event.preventDefault()
            handleLinkClick('#top')
          }}
          className="flex min-w-0 items-center gap-1 font-display text-base font-bold tracking-tight text-text transition-colors duration-fast hover:text-accent"
        >
          <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-sm bg-accent font-mono text-xs font-bold text-accent-fg">
            {siteConfig.shortBrand}
          </span>
          <span className="whitespace-nowrap">{siteConfig.name}</span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-2 md:flex lg:gap-3">
          {siteConfig.navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(event) => {
                event.preventDefault()
                handleLinkClick(item.href)
              }}
              className="text-sm font-medium text-text-muted transition-colors duration-fast hover:text-text"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <a
            href={siteConfig.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden h-5 items-center rounded-md border border-border bg-surface px-2 text-xs font-medium text-text transition-colors duration-fast hover:border-accent hover:text-accent sm:inline-flex"
          >
            Resume
          </a>

          <ThemeToggle theme={theme} onToggle={onToggleTheme} />

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-5 w-5 items-center justify-center rounded-md border border-border bg-surface text-text transition-colors duration-fast hover:border-accent md:hidden"
          >
            {menuOpen ? (
              <X className="h-2 w-2" aria-hidden="true" />
            ) : (
              <Menu className="h-2 w-2" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-border bg-surface px-2 py-2 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {siteConfig.navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(event) => {
                    event.preventDefault()
                    handleLinkClick(item.href)
                  }}
                  className="block rounded-md px-2 py-1 text-sm font-medium text-text hover:bg-surface-subtle hover:text-accent"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={siteConfig.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="block rounded-md px-2 py-1 text-sm font-medium text-accent hover:bg-surface-subtle"
              >
                Resume (PDF / TODO)
              </a>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  )
}
