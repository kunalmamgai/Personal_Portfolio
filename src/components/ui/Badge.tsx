import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

type BadgeVariant = 'default' | 'accent' | 'outline'

interface BadgeProps {
  children: ReactNode
  variant?: BadgeVariant
  className?: string
}

const BADGE_CLASSES: Record<BadgeVariant, string> = {
  default: 'bg-surface-subtle text-text-muted border border-border',
  accent: 'bg-accent/10 text-accent border border-accent/30',
  outline: 'bg-transparent text-text border border-border',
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
