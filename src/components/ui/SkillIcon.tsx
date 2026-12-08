import { ArrowLeftRight, Blocks, Bot, BrainCircuit, ScanEye, Terminal, Wind } from 'lucide-react'
import {
  siCplusplus,
  siCursor,
  siExpo,
  siFastapi,
  siGit,
  siGithub,
  siGooglegemini,
  siGreensock,
  siJavascript,
  siNextdotjs,
  siPostgresql,
  siPython,
  siReact,
  siRedis,
  siRender,
  siShadcnui,
  siSqlite,
  siTailwindcss,
  siThreedotjs,
  siTypescript,
  siVercel,
  siVite,
  siX,
} from 'simple-icons'
import type { SkillId } from '@/data/types'
import { cn } from '@/lib/cn'

interface SimpleIconShape {
  path: string
}

const SIMPLE_ICON_MAP: Partial<Record<SkillId, SimpleIconShape>> = {
  cpp: siCplusplus,
  python: siPython,
  javascript: siJavascript,
  typescript: siTypescript,
  react: siReact,
  'react-native': siReact,
  nextjs: siNextdotjs,
  vite: siVite,
  tailwindcss: siTailwindcss,
  threejs: siThreedotjs,
  shadcn: siShadcnui,
  gsap: siGreensock,
  fastapi: siFastapi,
  postgresql: siPostgresql,
  sqlite: siSqlite,
  redis: siRedis,
  expo: siExpo,
  gemini: siGooglegemini,
  grok: siX,
  git: siGit,
  github: siGithub,
  cursor: siCursor,
  vercel: siVercel,
  render: siRender,
}

export function SkillIcon({ iconKey, className }: { iconKey: SkillId; className?: string }) {
  const si = SIMPLE_ICON_MAP[iconKey]
  if (si) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className={cn('h-2 w-2 shrink-0', className)}
      >
        <path d={si.path} />
      </svg>
    )
  }

  switch (iconKey) {
    case 'restful-apis':
      return <ArrowLeftRight className={cn('h-2 w-2 shrink-0', className)} aria-hidden="true" />
    case 'ai-agents':
      return <Bot className={cn('h-2 w-2 shrink-0', className)} aria-hidden="true" />
    case 'hindsight':
      return <BrainCircuit className={cn('h-2 w-2 shrink-0', className)} aria-hidden="true" />
    case 'edge-vision':
      return <ScanEye className={cn('h-2 w-2 shrink-0', className)} aria-hidden="true" />
    case 'nativewind':
      return <Wind className={cn('h-2 w-2 shrink-0', className)} aria-hidden="true" />
    case 'zustand':
      return <Blocks className={cn('h-2 w-2 shrink-0', className)} aria-hidden="true" />
    case 'forge-cli':
    default:
      return <Terminal className={cn('h-2 w-2 shrink-0', className)} aria-hidden="true" />
  }
}
