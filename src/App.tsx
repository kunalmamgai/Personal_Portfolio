import { useCallback, useMemo } from 'react'
import { Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom'
import { AboutSection } from '@/components/sections/AboutSection'
import { ContactSection } from '@/components/sections/ContactSection'
import { Footer } from '@/components/sections/Footer'
import { HackathonsSection } from '@/components/sections/HackathonsSection'
import { Hero } from '@/components/sections/Hero'
import { Navbar } from '@/components/sections/Navbar'
import { ProjectDetailModal } from '@/components/sections/ProjectDetailModal'
import { ProjectsSection } from '@/components/sections/ProjectsSection'
import { SkillsSection } from '@/components/sections/SkillsSection'
import { projectsData } from '@/data/projects'
import type { ProjectEntry } from '@/data/types'
import { useTheme } from '@/hooks/useTheme'

function PortfolioPage() {
  const { theme, toggleTheme } = useTheme()
  const navigate = useNavigate()
  const location = useLocation()
  const { slug } = useParams<{ slug?: string }>()

  const selectedProject = useMemo<ProjectEntry | null>(() => {
    if (!slug) return null
    return projectsData.find((project) => project.slug === slug) ?? null
  }, [slug])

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

  const handleSelectProject = useCallback(
    (project: ProjectEntry) => {
      navigate(`/projects/${project.slug}`)
    },
    [navigate]
  )

  const handleCloseProject = useCallback(() => {
    navigate('/')
  }, [navigate])

  return (
    <div id="top" className="flex min-h-screen flex-col bg-bg text-text">
      <Navbar theme={theme} onToggleTheme={toggleTheme} onNavigateAnchor={handleNavigateAnchor} />

      <main id="main-content" className="flex-1">
        <Hero theme={theme} onNavigateAnchor={handleNavigateAnchor} />
        <ProjectsSection onSelectProject={handleSelectProject} />
        <HackathonsSection />
        <SkillsSection />
        <AboutSection />
        <ContactSection />
      </main>

      <Footer />

      <ProjectDetailModal project={selectedProject} onClose={handleCloseProject} />
    </div>
  )
}

export function App() {
  return (
    <Routes>
      <Route path="/" element={<PortfolioPage />} />
      <Route path="/projects/:slug" element={<PortfolioPage />} />
      <Route path="*" element={<PortfolioPage />} />
    </Routes>
  )
}

export default App
