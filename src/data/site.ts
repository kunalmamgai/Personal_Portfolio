import type { SiteConfig } from './types'

export const siteConfig: SiteConfig = {
  // Verified identity from repository; update or mark TODO as needed.
  name: 'Kunal Mamgai',
  shortBrand: 'KM.',
  role: 'Second-year B.Tech CSE student who builds full-stack and mobile products and competes in hackathons',
  // TODO: Replace with your final custom one-line tagline if preferred.
  tagline: 'I build full-stack, 3D, and AI systems that ship cleanly under hackathon deadlines.',
  location: 'Haldwani, Uttarakhand, IN',
  email: 'kunalmamgai@gmail.com',
  // TODO: Add your compiled PDF at public/resume.pdf before publishing.
  resumeUrl: '/resume.pdf',
  availabilityNote: 'Open to software engineering internships & hackathon collaborations.',
  navItems: [
    { label: 'Projects', href: '#projects' },
    { label: 'Hackathons', href: '#hackathons' },
    { label: 'Skills', href: '#skills' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ],
  socials: [
    {
      label: 'GitHub',
      href: 'https://github.com/kunalmamgai',
      handle: 'github.com/kunalmamgai',
      external: true,
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/kunal-mamgai-777k/',
      handle: 'linkedin.com/in/kunal-mamgai-777k',
      external: true,
    },
    {
      label: 'Email',
      href: 'mailto:kunalmamgai@gmail.com',
      handle: 'kunalmamgai@gmail.com',
      external: false,
    },
  ],
}
