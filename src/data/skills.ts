import type { SkillGroup } from './types'

export const skillsData: SkillGroup[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    summary: 'Component systems, responsive interfaces, state architecture, and browser 3D.',
    items: [
      'React',
      'TypeScript',
      'JavaScript (ES2022+)',
      'Tailwind CSS',
      'Three.js / R3F',
      'Framer Motion',
      'HTML5 & Semantic CSS',
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    summary: 'RESTful API services, agent pipelines, data modeling, and algorithmic CS in C++.',
    items: [
      'Python',
      'FastAPI',
      'Node.js',
      'MongoDB',
      'RESTful APIs',
      'C++ & DSA',
      'AI Risk / Agent Workflows',
    ],
  },
  {
    id: 'mobile',
    title: 'Mobile',
    summary:
      'Cross-platform mobile UI and responsive PWA foundations (TODO: confirm shipped SDKs).',
    items: [
      'Responsive Mobile Web / PWA',
      'React Native (TODO: verify)',
      'Expo (TODO: verify)',
      'Offline Storage Patterns (TODO: verify)',
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    summary: 'Version control, local knowledge graphs, API verification, and cloud shipping.',
    items: [
      'Git & GitHub',
      'Vite',
      'ESLint & Prettier',
      'Postman',
      'Vercel',
      'Render',
      'Forge CLI',
    ],
  },
]
