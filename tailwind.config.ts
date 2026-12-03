import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    spacing: {
      px: '1px',
      0: '0px',
      '0.5': '4px',
      1: '8px',
      2: '16px',
      3: '24px',
      4: '32px',
      5: '40px',
      6: '48px',
      7: '56px',
      8: '64px',
      9: '72px',
      10: '80px',
      12: '96px',
      16: '128px',
      20: '160px',
    },
    extend: {
      colors: {
        bone: '#F4F4F0',
        obsidian: '#0B1113',
        'obsidian-card': '#11181B',
        'obsidian-line': '#1D292E',
        'teal-signal': '#2EE6D6',
        'teal-ink': '#061517',
        muted: '#8FA2A8',
        'muted-dark': '#4E585B',
      },
      fontFamily: {
        display: ['var(--font-display)', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['var(--font-body)', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
      },
      borderRadius: {
        none: '0px',
        sm: '4px',
        md: '8px',
        lg: '16px',
        xl: '20px',
        full: '9999px',
      },
      maxWidth: {
        layout: '78rem',
        reading: '42rem',
        modal: '48rem',
      },
    },
  },
  plugins: [],
}

export default config
