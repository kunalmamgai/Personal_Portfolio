import { motion } from 'framer-motion'
import { MapPin } from 'lucide-react'
import profilePhotoJpeg from '@/assets/profile.jpeg'
import profilePhotoWebp from '@/assets/profile.webp'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { aboutData } from '@/data/about'
import { siteConfig } from '@/data/site'
import { useReducedMotionPreference } from '@/hooks/useReducedMotion'
import { DEFAULT_VIEWPORT, getRevealVariants } from '@/lib/motion'

export function AboutSection() {
  const reducedMotion = useReducedMotionPreference()
  const revealVariants = getRevealVariants(reducedMotion)

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-border bg-surface/35 py-8 md:py-12"
    >
      <div className="mx-auto max-w-layout px-2 sm:px-3 lg:px-4">
        <SectionHeader index="04" eyebrow="Background" title="About" headingId="about-heading" />

        <motion.div
          variants={revealVariants}
          initial="hidden"
          whileInView="visible"
          viewport={DEFAULT_VIEWPORT}
          className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12"
        >
          <div className="space-y-3 lg:col-span-7">
            <h3 className="font-display text-2xl font-bold tracking-tight text-text">
              {aboutData.headline}
            </h3>

            <div className="space-y-2 text-base text-text-muted">
              <p>{aboutData.paragraphs[0]}</p>
              <p>{aboutData.paragraphs[1]}</p>
            </div>

            <div className="rounded-lg border border-border bg-surface p-3">
              <p className="font-mono text-xs uppercase tracking-wider text-accent">
                Current Focus Areas
              </p>
              <ul className="mt-2 space-y-1 text-sm text-text">
                {aboutData.focusAreas.map((area) => (
                  <li key={area} className="flex items-center gap-1">
                    <span aria-hidden="true" className="text-accent">
                      →
                    </span>
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5">
            <figure className="mx-auto max-w-sm overflow-hidden rounded-lg border border-border bg-surface p-2">
              <div className="overflow-hidden rounded-md bg-surface-subtle">
                <picture>
                  <source srcSet={profilePhotoWebp} type="image/webp" />
                  <img
                    src={profilePhotoJpeg}
                    alt={aboutData.portraitAlt}
                    width={720}
                    height={960}
                    loading="lazy"
                    decoding="async"
                    className="block h-auto w-full rounded-md"
                  />
                </picture>
              </div>

              <figcaption className="mt-2 flex items-center justify-between gap-2 rounded-md border border-border bg-surface-subtle/60 px-2 py-1">
                <div>
                  <p className="font-display text-sm font-bold text-text">{siteConfig.name}</p>
                  <p className="text-xs text-text-muted">B.Tech CSE • Full-Stack &amp; AI</p>
                </div>
                <div className="inline-flex items-center gap-1 font-mono text-xs text-text-muted">
                  <MapPin className="h-2 w-2 text-accent" aria-hidden="true" />
                  <span>Haldwani, IN</span>
                </div>
              </figcaption>
            </figure>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
