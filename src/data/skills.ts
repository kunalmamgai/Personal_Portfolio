import type { SkillGroup } from './types'

export const skillsData: SkillGroup[] = [
  {
    id: 'frontend',
    indexLabel: '01 // 07',
    colSpanClass: 'lg:col-span-7',
    title: 'Frontend',
    summary: 'Component systems, smooth motion, design tokens, and interactive 3D canvases.',
    items: [
      {
        id: 'react',
        name: 'React',
        iconKey: 'react',
        brandHex: '#61DAFB',
        usage:
          'Primary UI architecture powering interactive telemetry dashboards, workspace views, and heritage portals.',
        projectSlugs: ['surya-vpp', 'marlin', 'adaptive-dsa', 'ar-chaelogist'],
        related: ['nextjs', 'typescript', 'tailwindcss', 'vite', 'threejs', 'react-native'],
      },
      {
        id: 'nextjs',
        name: 'Next.js',
        iconKey: 'nextjs',
        brandHex: '#F4F4F0',
        usage:
          'Powers this App Router portfolio with SSG case-study routes, font optimization, and image preloading.',
        projectSlugs: ['surya-vpp', 'revise-agent'],
        related: ['react', 'typescript', 'tailwindcss', 'gsap', 'vercel'],
      },
      {
        id: 'vite',
        name: 'Vite',
        iconKey: 'vite',
        brandHex: '#9135FF',
        usage:
          'Fast ESM build pipeline used for rapid hackathon SPAs and earlier 3D digital twin iteration.',
        projectSlugs: ['surya-vpp', 'marlin', 'ar-chaelogist'],
        related: ['react', 'typescript', 'tailwindcss', 'javascript'],
      },
      {
        id: 'tailwindcss',
        name: 'Tailwind CSS',
        iconKey: 'tailwindcss',
        brandHex: '#06B6D4',
        usage:
          'Design-token utility styling system driving all responsive layouts, Bento surfaces, and modals.',
        projectSlugs: ['surya-vpp', 'marlin', 'ar-chaelogist'],
        related: ['react', 'nextjs', 'shadcn', 'nativewind', 'gsap'],
      },
      {
        id: 'threejs',
        name: 'Three.js',
        iconKey: 'threejs',
        brandHex: '#F4F4F0',
        usage:
          'Built the interactive 3D campus digital twin visualizing hybrid solar/wind dispatch for SURYA.',
        projectSlugs: ['surya-vpp'],
        related: ['react', 'javascript', 'tailwindcss', 'fastapi'],
      },
      {
        id: 'shadcn',
        name: 'shadcn/ui',
        iconKey: 'shadcn',
        brandHex: '#F4F4F0',
        usage:
          'Composable, keyboard-accessible primitives and dark-theme UI patterns across web tools.',
        projectSlugs: ['marlin', 'adaptive-dsa'],
        related: ['react', 'tailwindcss', 'typescript'],
      },
      {
        id: 'gsap',
        name: 'GSAP',
        iconKey: 'gsap',
        brandHex: '#88CE02',
        usage:
          'Drives Lenis-synced ScrollTrigger theme transitions, SVG signature draws, wipes, and collages.',
        projectSlugs: ['surya-vpp', 'ar-chaelogist'],
        related: ['nextjs', 'typescript', 'tailwindcss', 'javascript'],
      },
    ],
  },
  {
    id: 'languages',
    indexLabel: '02 // 04',
    colSpanClass: 'lg:col-span-5',
    title: 'Languages',
    summary: 'Core statically typed, scripting, and systems algorithmic programming languages.',
    items: [
      {
        id: 'cpp',
        name: 'C++',
        iconKey: 'cpp',
        brandHex: '#3B9EFF',
        usage:
          'Data structures, algorithmic foundations, and performance problem solving behind pattern training.',
        projectSlugs: ['adaptive-dsa'],
        related: ['python', 'typescript', 'fastapi'],
      },
      {
        id: 'python',
        name: 'Python',
        iconKey: 'python',
        brandHex: '#3776AB',
        usage:
          'Core backend language for FastAPI services, AI agents, RUL prognostics, and local Forge tooling.',
        projectSlugs: [
          'surya-vpp',
          'razorpay-agentic-commerce',
          'aquapulse-atomberg',
          'ar-chaelogist',
        ],
        related: ['fastapi', 'sqlite', 'postgresql', 'gemini', 'ai-agents', 'forge-cli'],
      },
      {
        id: 'javascript',
        name: 'JavaScript',
        iconKey: 'javascript',
        brandHex: '#F7DF1E',
        usage:
          'Powers dynamic client interactions, canvas visualizers, and early hackathon rapid prototypes.',
        projectSlugs: ['surya-vpp', 'ar-chaelogist'],
        related: ['react', 'threejs', 'vite', 'typescript'],
      },
      {
        id: 'typescript',
        name: 'TypeScript',
        iconKey: 'typescript',
        brandHex: '#3178C6',
        usage:
          'Strict compile-time type safety across data layers, Next.js components, and analytical UIs.',
        projectSlugs: ['marlin', 'adaptive-dsa'],
        related: ['react', 'nextjs', 'tailwindcss', 'react-native', 'zustand'],
      },
    ],
  },
  {
    id: 'backend',
    indexLabel: '03 // 05',
    colSpanClass: 'lg:col-span-6',
    title: 'Backend & Data',
    summary: 'High-throughput APIs, relational graphs, embedded storage, and caching layers.',
    items: [
      {
        id: 'fastapi',
        name: 'FastAPI',
        iconKey: 'fastapi',
        brandHex: '#009688',
        usage:
          'Async Python REST backbone serving SURYA dispatch engines, Razorpay guardrails, Adaptive DSA & AR heritage data.',
        projectSlugs: ['surya-vpp', 'razorpay-agentic-commerce', 'adaptive-dsa', 'ar-chaelogist'],
        related: ['python', 'postgresql', 'sqlite', 'redis', 'restful-apis'],
      },
      {
        id: 'postgresql',
        name: 'PostgreSQL',
        iconKey: 'postgresql',
        brandHex: '#5B8DEF',
        usage:
          'Models algorithmic prerequisite knowledge graphs, mastery progression, and relational telemetry.',
        projectSlugs: ['adaptive-dsa'],
        related: ['fastapi', 'python', 'redis', 'restful-apis'],
      },
      {
        id: 'sqlite',
        name: 'SQLite',
        iconKey: 'sqlite',
        brandHex: '#38BDF8',
        usage:
          'Zero-latency embedded ledger and hybrid FTS5/vector store in Razorpay Agentic Commerce & Forge.',
        projectSlugs: ['razorpay-agentic-commerce'],
        related: ['fastapi', 'python', 'forge-cli'],
      },
      {
        id: 'redis',
        name: 'Redis',
        iconKey: 'redis',
        brandHex: '#FF4438',
        usage:
          'In-memory caching layer accelerating spaced-repetition scheduling and session looksups.',
        projectSlugs: ['adaptive-dsa'],
        related: ['fastapi', 'postgresql', 'restful-apis'],
      },
      {
        id: 'restful-apis',
        name: 'RESTful APIs',
        iconKey: 'restful-apis',
        brandHex: '#2EE6D6',
        usage:
          'Typed HTTP contracts bridging GitHub webhooks, Razorpay simulations, and React frontends.',
        projectSlugs: [
          'surya-vpp',
          'revise-agent',
          'razorpay-agentic-commerce',
          'adaptive-dsa',
          'ar-chaelogist',
        ],
        related: ['fastapi', 'postgresql', 'redis', 'react', 'vercel'],
      },
    ],
  },
  {
    id: 'ai',
    indexLabel: '04 // 05',
    colSpanClass: 'lg:col-span-6',
    title: 'Applied AI',
    summary: 'Autonomous reasoning agents, structured policy guardrails, and persistent memory.',
    items: [
      {
        id: 'gemini',
        name: 'Gemini API',
        iconKey: 'gemini',
        brandHex: '#A78BFA',
        usage:
          'Powers the Brain reasoning layer generating bounded upsell/campaign proposals inside Razorpay Buildathon.',
        projectSlugs: ['razorpay-agentic-commerce'],
        related: ['ai-agents', 'fastapi', 'sqlite', 'python'],
      },
      {
        id: 'grok',
        name: 'Grok (xAI)',
        iconKey: 'grok',
        brandHex: '#F4F4F0',
        usage:
          'Drives automated multi-file code review diagnostics for any supplied repository in ReVise.',
        projectSlugs: ['revise-agent'],
        related: ['hindsight', 'ai-agents', 'github', 'vercel'],
      },
      {
        id: 'ai-agents',
        name: 'AI Agents',
        iconKey: 'ai-agents',
        brandHex: '#2EE6D6',
        usage:
          'Multi-module decision orchestration with deterministic safety gates (Brain/Cage/Ledger & VPP dispatch).',
        projectSlugs: [
          'surya-vpp',
          'revise-agent',
          'razorpay-agentic-commerce',
          'vigil-bot-detection',
        ],
        related: ['gemini', 'grok', 'hindsight', 'fastapi', 'python'],
      },
      {
        id: 'hindsight',
        name: 'Hindsight Memory',
        iconKey: 'hindsight',
        brandHex: '#38BDF8',
        usage:
          'Persistent agent memory layer allowing ReVise to retain repository conventions across code reviews.',
        projectSlugs: ['revise-agent'],
        related: ['grok', 'ai-agents', 'github', 'forge-cli'],
      },
      {
        id: 'edge-vision',
        name: 'Edge Vision (ONNX)',
        iconKey: 'edge-vision',
        brandHex: '#2EE6D6',
        usage:
          'Evaluated YOLOv8 Nano models exported via ONNX and TensorRT on Jetson Orin Nano for marine telemetry.',
        projectSlugs: ['marlin', 'aquapulse-atomberg'],
        related: ['python', 'cpp', 'react'],
      },
    ],
  },
  {
    id: 'tools',
    indexLabel: '05 // 06',
    colSpanClass: 'lg:col-span-7',
    title: 'Tools',
    summary: 'Version control, local knowledge graphs, AI editors, and production deploys.',
    items: [
      {
        id: 'git',
        name: 'Git',
        iconKey: 'git',
        brandHex: '#F03C2E',
        usage:
          'Structured conventional commit history hooked cleanly into post-commit Forge engineering indexing.',
        projectSlugs: ['surya-vpp', 'revise-agent', 'razorpay-agentic-commerce'],
        related: ['github', 'forge-cli', 'cursor'],
      },
      {
        id: 'github',
        name: 'GitHub',
        iconKey: 'github',
        brandHex: '#F4F4F0',
        usage:
          'Repository hosting and live GitHub API target source ingested dynamically by the ReVise code agent.',
        projectSlugs: [
          'surya-vpp',
          'revise-agent',
          'razorpay-agentic-commerce',
          'aquapulse-atomberg',
          'ar-chaelogist',
        ],
        related: ['git', 'grok', 'hindsight', 'vercel'],
      },
      {
        id: 'cursor',
        name: 'Cursor',
        iconKey: 'cursor',
        brandHex: '#F4F4F0',
        usage:
          'AI-native editor workflow paired with MCP servers for rapid full-stack hackathon velocity.',
        projectSlugs: ['revise-agent', 'adaptive-dsa'],
        related: ['typescript', 'nextjs', 'forge-cli', 'git'],
      },
      {
        id: 'vercel',
        name: 'Vercel',
        iconKey: 'vercel',
        brandHex: '#F4F4F0',
        usage:
          'Zero-config production edge deployment for ReVise, AR-Chaelogist portal, and this Next.js portfolio.',
        projectSlugs: ['revise-agent', 'ar-chaelogist'],
        related: ['nextjs', 'react', 'github', 'render'],
      },
      {
        id: 'render',
        name: 'Render',
        iconKey: 'render',
        brandHex: '#E2E8F0',
        usage:
          'Managed cloud hosting for Python FastAPI backend APIs paired with Vercel frontends.',
        projectSlugs: ['ar-chaelogist'],
        related: ['fastapi', 'python', 'vercel', 'postgresql'],
      },
      {
        id: 'forge-cli',
        name: 'Forge CLI',
        iconKey: 'forge-cli',
        brandHex: '#2EE6D6',
        usage:
          'Local-first engineering memory graph tracking commits, fixes, and decisions across this repository.',
        projectSlugs: ['razorpay-agentic-commerce', 'surya-vpp'],
        related: ['python', 'sqlite', 'git', 'hindsight'],
      },
    ],
  },
  {
    id: 'mobile',
    indexLabel: '06 // 04',
    colSpanClass: 'lg:col-span-5',
    title: 'Mobile',
    summary: 'Cross-platform native interfaces with utility styling and reactive state.',
    items: [
      {
        id: 'react-native',
        name: 'React Native',
        iconKey: 'react-native',
        brandHex: '#61DAFB',
        usage:
          'Cross-platform iOS/Android component toolkit sharing React mental models and TypeScript contracts.',
        projectSlugs: ['surya-vpp', 'ar-chaelogist'],
        related: ['expo', 'nativewind', 'zustand', 'react', 'typescript'],
      },
      {
        id: 'expo',
        name: 'Expo',
        iconKey: 'expo',
        brandHex: '#F4F4F0',
        usage:
          'Managed native build pipeline, file-based routing, and rapid device previewing on mobile.',
        projectSlugs: ['ar-chaelogist'],
        related: ['react-native', 'nativewind', 'zustand', 'typescript'],
      },
      {
        id: 'nativewind',
        name: 'NativeWind',
        iconKey: 'nativewind',
        brandHex: '#38BDF8',
        usage:
          'Brings utility-first Tailwind styling semantics cleanly from web dashboards into React Native screens.',
        projectSlugs: ['marlin'],
        related: ['react-native', 'expo', 'tailwindcss'],
      },
      {
        id: 'zustand',
        name: 'Zustand',
        iconKey: 'zustand',
        brandHex: '#F59E0B',
        usage:
          'Lightweight selector-based client state management avoiding context re-render overhead.',
        projectSlugs: ['adaptive-dsa'],
        related: ['react-native', 'react', 'typescript', 'expo'],
      },
    ],
  },
]
