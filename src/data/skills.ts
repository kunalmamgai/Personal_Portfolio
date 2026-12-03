import type { SkillGroup } from './types'

export const skillsData: SkillGroup[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    summary: 'Component systems, design tokens, interactive browser 3D, and responsive UI.',
    items: [
      'React',
      'TypeScript',
      'JavaScript',
      'Vite',
      'Tailwind CSS',
      'Three.js',
      'shadcn/ui',
      'Framer Motion',
    ],
  },
  {
    id: 'backend',
    title: 'Backend & AI',
    summary: 'FastAPI services, relational/cache stores, C++ systems, and stateful AI agents.',
    items: [
      'Python',
      'FastAPI',
      'C++',
      'PostgreSQL',
      'SQLite',
      'Redis',
      'Gemini & Grok (xAI)',
      'AI Agents & Memory',
    ],
  },
  {
    id: 'mobile',
    title: 'Mobile',
    summary: 'Cross-platform mobile apps, utility-first native styling, and lightweight state.',
    items: ['React Native', 'Expo', 'NativeWind', 'Zustand', 'Responsive PWA'],
  },
  {
    id: 'tools',
    title: 'Tools',
    summary: 'Version control, AI-assisted editors, cloud deployments, and engineering memory.',
    items: ['Git', 'GitHub', 'Cursor', 'Vercel', 'Render', 'ESLint & Prettier', 'Forge CLI'],
  },
]
