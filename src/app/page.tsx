import { CodeLifeSplitSection } from '@/components/sections/CodeLifeSplitSection'
import { CollageSection } from '@/components/sections/CollageSection'
import { ContactSection } from '@/components/sections/ContactSection'
import { Footer } from '@/components/sections/Footer'
import { HackerRevealHero } from '@/components/sections/HackerRevealHero'
import { ManifestoSection } from '@/components/sections/ManifestoSection'
import { Navbar } from '@/components/sections/Navbar'
import { ProjectsHallOfFame } from '@/components/sections/ProjectsHallOfFame'
import { SignatureMarqueeSection } from '@/components/sections/SignatureMarqueeSection'
import { SkillsSection } from '@/components/sections/SkillsSection'

export default function HomePage() {
  return (
    <div id="top" className="flex min-h-screen flex-col">
      <Navbar />

      <main id="main-content" className="flex-1">
        <HackerRevealHero />
        <SignatureMarqueeSection />
        <ManifestoSection />
        <CollageSection />
        <CodeLifeSplitSection />
        <ProjectsHallOfFame />
        <SkillsSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  )
}
