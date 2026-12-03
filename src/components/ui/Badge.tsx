import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

type BadgeVariant = 'default' | 'accent' | 'outline' | 'solid'

interface BadgeProps {
  children: ReactNode
  variant?: BadgeVariant
  className?: string
}

const BADGE_CLASSES: Record<BadgeVariant, string> = {
  default: 'bg-obsidian-card text-muted border border-obsidian-line',
  accent: 'bg-teal-signal/15 text-teal-signal border border-teal-signal/35',
  outline: 'bg-transparent text-current border border-current/25',
  solid: 'bg-obsidian text-teal-signal border border-obsidian',
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-sm px-1 py-0.5 font-mono text-xs tracking-tight',
        BADGE_CLASSES[variant],
        className
      )}
    >
      {children}
    </span>
  )
}
