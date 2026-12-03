import type { ProjectEntry } from './types'

export const projectsData: ProjectEntry[] = [
  {
    slug: 'surya-vpp',
    title: 'SURYA: Hybrid Renewable Virtual Power Plant',
    category: 'Full-Stack',
    year: '2026',
    oneLineProblem:
      'Rajasthan Government DTE problem statement: unifying hybrid solar/wind generation forecasts, dispatch decisions, and regulatory VNM/GNM rules inside one operator interface.',
    stack: ['React', 'FastAPI', 'Three.js', 'AI Modules', 'Tailwind CSS'],
    impactMetricOrAward:
      'Winner, Smart VIT Hackathon (SVH) 2026 — ranked Top 10 of 174 teams (top 6%)',
    links: {
      repo: 'https://github.com/kunalmamgai/Hybrid-Renewable-VPP',
    },
    detail: {
      problem:
        'Distributed renewable grids struggle to coordinate weather-dependent generation, storage dispatch, and regulatory compliance without fragmented tools.',
      approach:
        'Built a Virtual Power Plant platform pairing a FastAPI backend with 8 AI decision modules, a React dashboard, a Three.js 3D digital twin simulator, and RERC Third Amendment 2025 VNM/GNM compliance.',
      architecture: [
        'FastAPI backend coordinating 8 modular AI decision engines for generation forecasting and dispatch',
        'Three.js 3D digital twin simulator visualizing live campus/plant behavior under weather states',
        'React dashboard modeling RERC Third Amendment 2025 VNM/GNM billing & compliance logic',
      ],
      improvements: [
        'Ingest real inverter telemetry over MQTT instead of simulated weather profiles',
        'Use instanced 3D geometries and WebWorker physics stepping for lighter mobile GPU frames',
      ],
    },
  },
  {
    slug: 'revise-agent',
    title: 'ReVise: AI Code Review Agent',
    category: 'AI / Agents',
    year: '2026',
    oneLineProblem:
      'Stateless automated code reviewers repeat noisy suggestions because they forget repository conventions and past review decisions.',
    stack: ['Grok (xAI)', 'Hindsight Memory', 'GitHub API', 'Vercel'],
    impactMetricOrAward:
      'Built and deployed live at re-vise.vercel.app with persistent Hindsight agent memory',
    links: {
      live: 'https://re-vise.vercel.app/',
    },
    detail: {
      problem:
        'Single-shot LLM code review tools treat every pull request or repository audit from scratch without accumulating codebase-specific signal over time.',
      approach:
        'Engineered and deployed an autonomous review agent that fetches user-supplied GitHub repositories via the GitHub API, reasons with Grok (xAI), and retains feedback patterns through Hindsight memory.',
      architecture: [
        'GitHub API repository fetcher parsing structure and code diffs on demand',
        'Grok (xAI) review pipeline producing structured architectural and defect feedback',
        'Hindsight agent memory layer recalling historical codebase context across review runs',
      ],
      improvements: [
        'Add webhook-triggered PR inline diff comments and confidence threshold controls',
        'Benchmark false-positive rates across language ecosystems with golden evaluation suites',
      ],
    },
  },
  {
    slug: 'marlin',
    title: 'MARLIN: Marine Analytics & Intelligence Network',
    category: 'Full-Stack',
    year: '2026',
    oneLineProblem:
      'Marine scientists at CMLRE needed one analytical surface unifying oceanography, fisheries, and eDNA datasets with vision-ready AI evaluation.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'YOLOv8 Nano', 'TensorRT', 'ONNX'],
    impactMetricOrAward:
      'Designed for CMLRE fusing 3 marine data domains plus edge-AI Jetson Orin Nano evaluation',
    links: {},
    detail: {
      problem:
        'Oceanographic sensors, fisheries catch logs, and environmental DNA sequencing records typically live in disconnected silos.',
      approach:
        'Built the React, TypeScript, and Tailwind CSS interface for cross-domain analytics while evaluating edge-AI vision inference with Jetson Orin Nano, YOLOv8 Nano, TensorRT, and ONNX.',
      architecture: [
        'React + TypeScript analytics interface unifying ocean, fisheries, and eDNA correlation views',
        'Edge-AI vision pipeline benchmarked with YOLOv8 Nano exported to ONNX and TensorRT on Jetson Orin Nano',
      ],
      improvements: [
        'Stream live vessel edge detections back into web telemetry with offline queue reconciliation',
        'Add spatial bounding-box playback filters for verification against manual marine surveys',
      ],
    },
  },
  {
    slug: 'razorpay-agentic-commerce',
    title: 'AI Growth & Agentic Commerce Agent (Razorpay)',
    category: 'AI / Agents',
    year: '2025',
    oneLineProblem:
      'Autonomous growth and upsell agents risk unsafe or opaque financial actions without strict policy boundaries and audit trails.',
    stack: ['Gemini', 'FastAPI', 'SQLite', 'Razorpay APIs', 'Python'],
    impactMetricOrAward:
      'Razorpay Agentic Commerce Buildathon — 3-layer Brain / Cage / Ledger safety architecture',
    links: {
      repo: 'https://github.com/kunalmamgai/Razorpay-Buildathon',
    },
    detail: {
      problem:
        'Allowing LLMs to orchestrate payment links, upsells, and merchant campaigns requires deterministic safeguards around money movement.',
      approach:
        'Architected a 3-layer Brain / Cage / Ledger design using Gemini, FastAPI, SQLite, and Razorpay APIs so every proposed commerce action is constrained, explainable, and persisted in an immutable audit log.',
      architecture: [
        'Brain layer (Gemini) generating campaign and upsell/cross-sell action proposals',
        'Cage policy layer enforcing strict spend limits, merchant rules, and deterministic validation',
        'Ledger layer in SQLite + FastAPI recording every Razorpay API action for full auditability',
      ],
      improvements: [
        'Migrate SQLite ledger writes to PostgreSQL with idempotency keys for concurrent webhooks',
        'Add replayable simulation scenarios testing adversarial prompt inputs against Cage limits',
      ],
    },
  },
  {
    slug: 'adaptive-dsa',
    title: 'Adaptive DSA Learning Platform',
    category: 'Full-Stack',
    year: '2025',
    oneLineProblem:
      'Static coding sheets push rote memorization instead of teaching algorithmic pattern mastery and timed recall.',
    stack: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Redis'],
    impactMetricOrAward:
      'Architected 6 learning engines on a unified algorithmic knowledge-graph core',
    links: {},
    detail: {
      problem:
        'Learners jump between disjointed resources for concepts, practice, debugging hints, spaced repetition, and mock interviews.',
      approach:
        'Designed a pattern-based platform around 6 coordinated engines—curriculum, learning, practice, AI tutor, mastery/spaced repetition, and interview simulator—backed by FastAPI, PostgreSQL, and Redis.',
      architecture: [
        'Knowledge-graph schema in PostgreSQL modeling algorithmic pattern prerequisites and dependencies',
        'FastAPI backend serving 6 coordinated engines with Redis caching for low-latency spaced repetition scheduling',
        'React + TypeScript workspace integrating practice state, tutor hints, and timed interview simulations',
      ],
      improvements: [
        'Run sandboxed code execution workers with per-language memory and CPU quotas',
        'Export mastery decay telemetry to visualize weak graph clusters ahead of interviews',
      ],
    },
  },
  {
    slug: 'aquapulse-atomberg',
    title: 'AquaPulse: Water Purifier Prognostics (Atomberg)',
    category: 'Systems & IoT',
    year: '2025',
    oneLineProblem:
      'Smart water purifiers fail unpredictably on filter clogging or pump wear without continuous diagnostic telemetry.',
    stack: ['ESP32', 'INA219', 'Python', 'Embedded Sensors', 'Diagnostics'],
    impactMetricOrAward:
      'Atomberg competition architecture — 4-sensor BLDC pump prognostics & 3-stage RUL roadmap',
    links: {
      repo: 'https://github.com/kunalmamgai/Atomberg',
    },
    detail: {
      problem:
        'Fixed maintenance timers miss actual usage spikes and water quality variations, causing premature filter replacements or pump strain.',
      approach:
        'Proposed using the BLDC pump itself as a diagnostic sensor combining INA219 current readings with flow, TDS, and pH inputs across a 3-stage roadmap from telemetry collection to remaining-useful-life (RUL) prediction.',
      architecture: [
        'ESP32 acquisition loop sampling INA219 pump current signature alongside flow, TDS, and pH sensors',
        'Python feature extraction pipeline mapping current-vs-flow drift to filter fouling signatures',
        '3-stage deployment progression from civic water telemetry to fleet-wide RUL forecasting',
      ],
      improvements: [
        'Collect longer multi-TDS bench datasets to calibrate pump degradation curves quantitatively',
        'Add OTA firmware telemetry buffering when local Wi-Fi drops out',
      ],
    },
  },
  {
    slug: 'vigil-bot-detection',
    title: 'VIGIL: Passive Bot & CAPTCHA Intelligence Layer',
    category: 'Systems & IoT',
    year: '2025',
    oneLineProblem:
      'Explicit CAPTCHA puzzles degrade accessibility and user conversion while still failing against modern solver farms.',
    stack: ['Bot Detection', 'Telemetry Scoring', 'Passive Verification', 'Security'],
    impactMetricOrAward:
      'UIDAI / MeitY problem statement — passive graduated visitor assessment without puzzles',
    links: {},
    detail: {
      problem:
        'Public digital infrastructure experiences friction when every user faces visual puzzles regardless of behavioral confidence.',
      approach:
        'Worked on a passive graduated intelligence layer assessing visitor interaction signals silently so low-risk sessions pass without explicit challenges.',
      architecture: [
        'Non-intrusive behavioral signal collector capturing interaction cadence without PII',
        'Graduated risk scoring pipeline routing only anomalous sessions to step-up verification',
      ],
      improvements: [
        'Validate false-positive rates across assistive-technology inputs like screen readers and switch devices',
        'Publish reproducible synthetic bot replay benchmarks in CI',
      ],
    },
  },
  {
    slug: 'ar-chaelogist',
    title: 'AR-Chaelogist: Heritage & Culture Portal',
    category: 'Full-Stack',
    year: '2024',
    oneLineProblem:
      'Travelers and students lack interactive spatial previews of Indian cultural landmarks before visiting in person.',
    stack: ['React', 'Tailwind CSS', 'FastAPI', 'Python', 'AR/VR', 'Vercel', 'Render'],
    impactMetricOrAward: 'National Finalist — INNOVIT Hackathon (VIT Bhopal)',
    links: {
      repo: 'https://github.com/kunalmamgai/INNOVIT-HACKATHON',
      live: 'https://heritage-and-culture-portal.vercel.app/',
    },
    detail: {
      problem:
        'Static tourism pages fail to communicate monument geometry, historical context, and guided cultural storytelling.',
      approach:
        'Led full-stack development for an AR/VR web portal combining interactive monument views with audio-guided narratives powered by React on Vercel and FastAPI on Render.',
      architecture: [
        'React + Tailwind CSS portal deployed on Vercel with interactive 3D/AR model views',
        'FastAPI REST service hosted on Render delivering site coordinates and historical metadata',
      ],
      improvements: [
        'Apply Draco + KTX2 compression on monument meshes for faster mobile loading',
        'Add offline service-worker caching for low-connectivity monument exploration',
      ],
    },
  },
]
