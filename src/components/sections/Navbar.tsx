'use client'

import { FileText, Menu, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { siteConfig } from '@/data/site'

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()
  const isHome = pathname === '/'

  useEffect(() => {
    if (!menuOpen) return
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [menuOpen])

  const resolveHref = (href: string) => (isHome ? href : `/${href}`)

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-obsidian-line/50 bg-obsidian/90 text-bone backdrop-blur-md">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-50 focus:rounded-md focus:bg-teal-signal focus:px-2 focus:py-1 focus:text-sm focus:font-semibold focus:text-teal-ink"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex h-8 max-w-layout items-center justify-between gap-2 px-2 sm:px-3 lg:px-4">
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="flex items-center gap-1 font-display text-base font-bold tracking-tight text-bone transition-colors duration-150 hover:text-teal-signal"
        >
          <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-sm bg-teal-signal font-mono text-xs font-bold text-teal-ink">
            {siteConfig.shortBrand}
          </span>
          <span className="whitespace-nowrap">{siteConfig.name}</span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-3 md:flex">
          {siteConfig.navItems.map((item) => (
            <a
              key={item.href}
              href={resolveHref(item.href)}
              className="text-sm font-medium text-muted transition-colors duration-150 hover:text-teal-signal"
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
            className="inline-flex h-5 items-center gap-1 rounded-md border border-obsidian-line bg-obsidian-card px-2 text-xs font-medium text-bone transition-colors duration-150 hover:border-teal-signal hover:text-teal-signal"
          >
            <FileText className="h-2 w-2 text-teal-signal" aria-hidden="true" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-5 w-5 items-center justify-center rounded-md border border-obsidian-line bg-obsidian-card text-bone transition-colors duration-150 hover:border-teal-signal md:hidden"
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
          className="border-t border-obsidian-line bg-obsidian px-2 py-2 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {siteConfig.navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={resolveHref(item.href)}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-md px-2 py-1 text-sm font-medium text-bone hover:bg-obsidian-card hover:text-teal-signal"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  )
}
