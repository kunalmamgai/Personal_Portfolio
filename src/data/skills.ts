import type { SkillGroup } from './types'

export const skillsData: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Languages',
    summary: 'Core statically typed, scripting, and systems algorithmic programming languages.',
    items: ['C++', 'Python', 'JavaScript', 'TypeScript'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    summary: 'Component systems, smooth motion, design tokens, and interactive 3D canvases.',
    items: ['React', 'Next.js', 'Vite', 'Tailwind CSS', 'Three.js', 'shadcn/ui', 'GSAP'],
  },
  {
    id: 'backend',
    title: 'Backend & Data',
    summary: 'High-throughput APIs, relational graphs, embedded storage, and caching layers.',
    items: ['FastAPI', 'PostgreSQL', 'SQLite', 'Redis', 'RESTful APIs'],
  },
  {
    id: 'mobile',
    title: 'Mobile',
    summary: 'Cross-platform native interfaces with utility styling and reactive state.',
    items: ['React Native', 'Expo', 'NativeWind', 'Zustand'],
  },
  {
    id: 'ai',
    title: 'Applied AI',
    summary: 'Autonomous reasoning agents, structured policy guardrails, and persistent memory.',
    items: ['Gemini API', 'Grok (xAI)', 'AI Agents', 'Hindsight Memory', 'Edge Vision (ONNX)'],
  },
  {
    id: 'tools',
    title: 'Tools',
    summary: 'Version control, local knowledge graphs, AI editors, and production deploys.',
    items: ['Git', 'GitHub', 'Cursor', 'Vercel', 'Render', 'Forge CLI'],
  },
]
