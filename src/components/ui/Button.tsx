import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/cn'

type Variant = 'primary' | 'secondary' | 'ghost'
type Size = 'sm' | 'md' | 'lg'

const VARIANT_CLASSES: Record<Variant, string> = {
  primary:
    'bg-teal-signal text-teal-ink border border-transparent hover:opacity-90 active:opacity-80 font-semibold',
  secondary:
    'bg-obsidian-card text-bone border border-obsidian-line hover:border-teal-signal hover:text-teal-signal font-medium',
  ghost:
    'bg-transparent text-muted border border-transparent hover:text-bone hover:bg-obsidian-card font-medium',
}

const SIZE_CLASSES: Record<Size, string> = {
  sm: 'px-2 py-1 text-xs rounded-md',
  md: 'px-3 py-1 text-sm rounded-md',
  lg: 'px-3 py-2 text-base rounded-md',
}

const BASE_CLASSES =
  'inline-flex items-center justify-center gap-1 font-sans transition-all duration-150 disabled:opacity-50 disabled:pointer-events-none'

interface SharedProps {
  variant?: Variant
  size?: Size
  children: ReactNode
  className?: string
}

export type ButtonProps = SharedProps & ButtonHTMLAttributes<HTMLButtonElement>

export function Button({
  variant = 'primary',
  size = 'md',
  type = 'button',
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(BASE_CLASSES, VARIANT_CLASSES[variant], SIZE_CLASSES[size], className)}
      {...props}
    >
      {children}
    </button>
  )
}

export type LinkButtonProps = SharedProps & AnchorHTMLAttributes<HTMLAnchorElement>

export function LinkButton({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: LinkButtonProps) {
  return (
    <a
      className={cn(BASE_CLASSES, VARIANT_CLASSES[variant], SIZE_CLASSES[size], className)}
      {...props}
    >
      {children}
    </a>
  )
}
