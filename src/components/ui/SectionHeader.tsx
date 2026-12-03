import { cn } from '@/lib/cn'

interface SectionHeaderProps {
  index: string
  eyebrow: string
  title: string
  description?: string
  headingId?: string
  className?: string
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  headingId,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn('mb-5 max-w-reading space-y-1', className)}>
      <div className="flex items-center gap-1 font-mono text-xs uppercase tracking-widest text-teal-signal">
        <span>{index}</span>
        <span aria-hidden="true">/</span>
        <span>{eyebrow}</span>
      </div>
      <h2
        id={headingId}
        className="font-display text-3xl font-bold tracking-tight text-bone md:text-5xl"
      >
        {title}
      </h2>
      {description ? <p className="text-base text-muted">{description}</p> : null}
    </div>
  )
}
