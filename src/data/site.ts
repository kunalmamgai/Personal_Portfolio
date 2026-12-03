import type { SiteConfig } from './types'

export const siteConfig: SiteConfig = {
  name: 'Kunal Mamgai',
  shortBrand: 'KM.',
  role: 'Second-year B.Tech CSE student at VIT Bhopal University building full-stack, mobile, and applied AI systems',
  tagline:
    'Winner of Smart VIT Hackathon 2026 (Top 10 / 174) — shipping full-stack, 3D, and AI systems under deadline.',
  location: 'Uttarakhand, India',
  email: 'kunalmamgai@gmail.com',
  resumeUrl: '/resume.pdf',
  availabilityNote:
    'Seeking a full-stack / AI software engineering internship & hackathon collaborations.',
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
      href: 'https://www.linkedin.com/in/kunal-mamgai-37620638b/',
      handle: 'linkedin.com/in/kunal-mamgai-37620638b',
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
