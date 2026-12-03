/**
 * Crisp dark-mode technical emblems (default card layer) and architectural UI mockups
 * (hover crossfade layer) for the Projects Hall of Fame.
 */

export function ProjectEmblemSvg({ slug }: { slug: string }) {
  switch (slug) {
    case 'surya-vpp':
      return (
        <svg
          viewBox="0 0 120 120"
          className="h-10 w-10 text-teal-signal"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="60"
            cy="60"
            r="38"
            stroke="currentColor"
            strokeOpacity="0.3"
            strokeWidth="1.5"
          />
          <polygon
            points="60,24 92,42 92,78 60,96 28,78 28,42"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle
            cx="60"
            cy="60"
            r="10"
            fill="currentColor"
            fillOpacity="0.25"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      )
    case 'revise-agent':
      return (
        <svg
          viewBox="0 0 120 120"
          className="h-10 w-10 text-teal-signal"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="24"
            y="28"
            width="72"
            height="64"
            rx="8"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="M40 52 L50 60 L40 68"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line
            x1="58"
            y1="68"
            x2="80"
            y2="68"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      )
    case 'marlin':
      return (
        <svg
          viewBox="0 0 120 120"
          className="h-10 w-10 text-teal-signal"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="60"
            cy="60"
            r="36"
            stroke="currentColor"
            strokeOpacity="0.25"
            strokeWidth="1.5"
          />
          <path d="M26 58 Q43 44 60 58 T94 58" stroke="currentColor" strokeWidth="2" />
          <path
            d="M26 70 Q43 56 60 70 T94 70"
            stroke="currentColor"
            strokeOpacity="0.65"
            strokeWidth="1.8"
          />
          <circle cx="60" cy="40" r="4" fill="currentColor" />
        </svg>
      )
    case 'razorpay-agentic-commerce':
      return (
        <svg
          viewBox="0 0 120 120"
          className="h-10 w-10 text-teal-signal"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="24"
            y="24"
            width="72"
            height="18"
            rx="4"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <rect
            x="24"
            y="51"
            width="72"
            height="18"
            rx="4"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <rect
            x="24"
            y="78"
            width="72"
            height="18"
            rx="4"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <circle cx="36" cy="33" r="3" fill="currentColor" />
          <circle cx="36" cy="60" r="3" fill="currentColor" />
          <circle cx="36" cy="87" r="3" fill="currentColor" />
        </svg>
      )
    case 'adaptive-dsa':
      return (
        <svg
          viewBox="0 0 120 120"
          className="h-10 w-10 text-teal-signal"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="60" cy="30" r="8" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="34" cy="78" r="8" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="86" cy="78" r="8" stroke="currentColor" strokeWidth="1.8" />
          <line x1="55" y1="37" x2="38" y2="71" stroke="currentColor" strokeWidth="1.5" />
          <line x1="65" y1="37" x2="82" y2="71" stroke="currentColor" strokeWidth="1.5" />
          <line
            x1="42"
            y1="78"
            x2="78"
            y2="78"
            stroke="currentColor"
            strokeOpacity="0.4"
            strokeWidth="1.5"
          />
        </svg>
      )
    case 'aquapulse-atomberg':
      return (
        <svg
          viewBox="0 0 120 120"
          className="h-10 w-10 text-teal-signal"
          fill="none"
          aria-hidden="true"
        >
          <polyline
            points="20,64 38,64 46,38 56,84 66,48 74,64 100,64"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )
    case 'vigil-bot-detection':
      return (
        <svg
          viewBox="0 0 120 120"
          className="h-10 w-10 text-teal-signal"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M60 22 L90 34 V58 C90 77 77 91 60 98 C43 91 30 77 30 58 V34 L60 22 Z"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <circle cx="60" cy="58" r="9" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      )
    default:
      return (
        <svg
          viewBox="0 0 120 120"
          className="h-10 w-10 text-teal-signal"
          fill="none"
          aria-hidden="true"
        >
          <polygon points="60,24 94,88 26,88" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="60" cy="64" r="10" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      )
  }
}

export function ProjectHoverPreview({ slug }: { slug: string }) {
  const previewConfig: Record<
    string,
    { label: string; header: string; metrics: [string, string, string]; bars: number[] }
  > = {
    'surya-vpp': {
      label: '3D DIGITAL TWIN • VNM/GNM',
      header: '8 AI Dispatch Modules + RERC 2025',
      metrics: ['SVH 2026', '10 / 174', '3D Grid'],
      bars: [76, 92, 64, 88, 95],
    },
    'revise-agent': {
      label: 'AUTONOMOUS PR AGENT',
      header: 'Grok (xAI) + Hindsight Memory',
      metrics: ['Live App', 'GitHub API', 'Memory'],
      bars: [85, 70, 94, 81, 90],
    },
    marlin: {
      label: 'CMLRE MARINE NETWORK',
      header: 'Ocean + Fisheries + eDNA Fusion',
      metrics: ['Jetson Nano', 'YOLOv8', 'TensorRT'],
      bars: [68, 88, 79, 91, 84],
    },
    'razorpay-agentic-commerce': {
      label: 'BRAIN / CAGE / LEDGER',
      header: 'Bounded Upsell & Payment Guardrails',
      metrics: ['Gemini', 'FastAPI', 'SQLite Ledger'],
      bars: [90, 82, 76, 96, 88],
    },
    'adaptive-dsa': {
      label: 'KNOWLEDGE-GRAPH CORE',
      header: '6 Pattern Mastery & Interview Engines',
      metrics: ['PostgreSQL', 'Redis Cache', 'AI Tutor'],
      bars: [80, 94, 72, 86, 91],
    },
    'aquapulse-atomberg': {
      label: 'BLDC DIAGNOSTIC TELEMETRY',
      header: 'Current + Flow + TDS + pH -> RUL',
      metrics: ['ESP32', 'INA219', '3-Stage RUL'],
      bars: [64, 86, 90, 74, 82],
    },
    'vigil-bot-detection': {
      label: 'PASSIVE CAPTCHA ENGINE',
      header: 'UIDAI / MeitY Zero-Friction Risk Score',
      metrics: ['Passive', 'Zero Puzzle', 'Graduated'],
      bars: [92, 84, 78, 89, 95],
    },
    'ar-chaelogist': {
      label: 'AR/VR HERITAGE PORTAL',
      header: '3D Monument Viewer + Audio Narratives',
      metrics: ['INNOVIT', 'Finalist', 'Vercel + FastAPI'],
      bars: [88, 76, 92, 84, 90],
    },
  }

  const cfg = previewConfig[slug] ?? previewConfig['surya-vpp']

  return (
    <svg
      viewBox="0 0 400 400"
      className="h-full w-full bg-[#091215]"
      fill="none"
      role="img"
      aria-label={`${cfg.label} schematic preview`}
    >
      <defs>
        <pattern id={`grid-${slug}`} width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" stroke="#2EE6D6" strokeOpacity="0.12" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="400" height="400" fill={`url(#grid-${slug})`} />

      <rect
        x="24"
        y="24"
        width="352"
        height="352"
        rx="14"
        fill="#0E171B"
        stroke="#2EE6D6"
        strokeOpacity="0.35"
      />

      <rect
        x="44"
        y="44"
        width="196"
        height="24"
        rx="5"
        fill="#132A2E"
        stroke="#2EE6D6"
        strokeOpacity="0.45"
      />
      <text x="56" y="60" fill="#2EE6D6" fontSize="10" fontFamily="monospace" fontWeight="bold">
        {cfg.label}
      </text>

      <text x="44" y="98" fill="#F4F4F0" fontSize="14" fontFamily="sans-serif" fontWeight="bold">
        {cfg.header}
      </text>

      {cfg.metrics.map((metric, idx) => {
        const x = 44 + idx * 106
        return (
          <g key={metric}>
            <rect x={x} y="122" width="96" height="44" rx="6" fill="#111D22" stroke="#1E3138" />
            <text x={x + 12} y="148" fill="#2EE6D6" fontSize="11" fontFamily="monospace">
              {metric}
            </text>
          </g>
        )
      })}

      <rect x="44" y="186" width="312" height="148" rx="8" fill="#0B1317" stroke="#1E3138" />
      {cfg.bars.map((val, idx) => {
        const bx = 66 + idx * 58
        const bh = val * 1.05
        const by = 314 - bh
        return (
          <g key={idx}>
            <rect x={bx} y="206" width="32" height="108" rx="4" fill="#132026" />
            <rect
              x={bx}
              y={by}
              width="32"
              height={bh}
              rx="4"
              fill="#2EE6D6"
              fillOpacity={0.35 + idx * 0.12}
            />
          </g>
        )
      })}
    </svg>
  )
}
