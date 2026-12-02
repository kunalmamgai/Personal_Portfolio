import { Moon, Sun } from 'lucide-react'
import type { Theme } from '@/hooks/useTheme'

interface ThemeToggleProps {
  theme: Theme
  onToggle: () => void
}

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      aria-pressed={isDark}
      className="inline-flex h-5 items-center gap-1 rounded-md border border-border bg-surface px-2 text-xs font-medium text-text-muted transition-colors duration-fast hover:border-accent hover:text-text"
    >
      {isDark ? (
        <>
          <Sun className="h-2 w-2 text-accent" aria-hidden="true" />
          <span className="hidden sm:inline">Light</span>
        </>
      ) : (
        <>
          <Moon className="h-2 w-2 text-accent" aria-hidden="true" />
          <span className="hidden sm:inline">Dark</span>
        </>
      )}
    </button>
  )
}
