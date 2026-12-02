import { useCallback } from 'react'
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { Footer } from '@/components/sections/Footer'
import { Navbar } from '@/components/sections/Navbar'
import { siteConfig } from '@/data/site'
import { useTheme } from '@/hooks/useTheme'

function PortfolioShell() {
  const { theme, toggleTheme } = useTheme()
  const navigate = useNavigate()
  const location = useLocation()

  const handleNavigateAnchor = useCallback(
    (href: string) => {
      const targetId = href.replace('#', '')
      const scrollNow = () => {
        if (targetId === 'top') {
          window.scrollTo({ top: 0 })
          return
        }
        document.getElementById(targetId)?.scrollIntoView({ block: 'start' })
      }

      if (location.pathname !== '/') {
        navigate('/')
        window.setTimeout(scrollNow, 50)
        return
      }
      scrollNow()
    },
    [location.pathname, navigate]
  )

  return (
    <div id="top" className="flex min-h-screen flex-col bg-bg text-text">
      <Navbar theme={theme} onToggleTheme={toggleTheme} onNavigateAnchor={handleNavigateAnchor} />

      <main id="main-content" className="flex-1">
        <section className="mx-auto max-w-layout px-2 py-12 sm:px-3 lg:px-4">
          <div className="rounded-lg border border-border bg-surface p-4">
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              Phase 1 Layout Shell
            </p>
            <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-text md:text-5xl">
              {siteConfig.name}
            </h1>
            <p className="mt-2 max-w-reading text-base text-text-muted">{siteConfig.role}</p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export function App() {
  return (
    <Routes>
      <Route path="/" element={<PortfolioShell />} />
      <Route path="/projects/:slug" element={<PortfolioShell />} />
      <Route path="*" element={<PortfolioShell />} />
    </Routes>
  )
}

export default App
