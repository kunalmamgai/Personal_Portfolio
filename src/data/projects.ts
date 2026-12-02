import type { ProjectEntry } from './types'

export const projectsData: ProjectEntry[] = [
  {
    slug: 'surya-vpp',
    title: 'SURYA — Hybrid Renewable VPP & 3D Digital Twin',
    category: 'Full-Stack',
    year: '2025',
    oneLineProblem:
      'Campus microgrid operators lacked a live spatial interface to visualize distributed solar, wind, and battery dispatch under changing weather.',
    stack: ['React', 'Three.js', 'JavaScript', 'Tailwind CSS', '3D Digital Twin'],
    impactMetricOrAward:
      'Built full-campus 3D simulator with live weather yield toggles (TODO: add verified bench latency/kW telemetry metric)',
    isTodo: false,
    links: {
      repo: 'https://github.com/kunalmamgai/Hybrid-Renewable-VPP',
      // TODO: Add verified live deployment URL when hosted
    },
    detail: {
      problem:
        'Tabular energy dashboards make it hard to trace spatial generation bottlenecks and storage state across multiple campus buildings simultaneously.',
      approach:
        'Paired an interactive Three.js 3D campus digital twin with React state controls for sunny, overcast, and rainy weather simulation and battery dispatch telemetry.',
      architecture: [
        'React simulation state layer managing solar irradiance, wind curve, and battery charge telemetry',
        'Three.js 3D building scene synchronized with live generation vs load balance states',
        'Tailwind CSS analytical panel presenting net grid dispatch and clean power distribution',
      ],
      improvements: [
        'Connect to real IoT inverter MQTT telemetry streams instead of synthetic weather presets',
        'Add WebWorker offloading and instanced geometry batching for lower-end mobile GPUs',
      ],
    },
  },
  {
    slug: 'razorpay-ai-agent',
    title: 'Razorpay AI Payment Risk & Recovery Agent',
    category: 'AI / Backend',
    year: '2025',
    oneLineProblem:
      'Automated fraud filters often block legitimate high-value payments without clear explanations or smart retry paths for merchants.',
    stack: ['Python', 'FastAPI', 'AI Agent', 'RESTful APIs', 'Webhook Simulator'],
    impactMetricOrAward:
      'Razorpay AI Buildathon submission (TODO: add verified accuracy / false-decline eval benchmark)',
    isTodo: false,
    links: {
      repo: 'https://github.com/kunalmamgai/Razorpay-Buildathon',
      // TODO: Add live demo or walkthrough video URL
    },
    detail: {
      problem:
        'Flagged and failed payment events leave merchants with opaque error codes, losing recoverable revenue or forcing slow manual fraud reviews.',
      approach:
        'Engineered a policy-gated Python reasoning agent behind FastAPI endpoints that evaluates velocity and transaction anomalies and emits structured Allow / Review / Retry / Block outcomes.',
      architecture: [
        'FastAPI webhook ingestion endpoint validating simulated Razorpay payment payloads',
        'Rule + AI reasoning pipeline emitting plain-language risk explanations for merchants',
        'Deterministic policy gate separating reversible recovery retries from hard fraud blocks',
      ],
      improvements: [
        'Add persisted audit logs in PostgreSQL with idempotent webhook replay protection',
        'Run offline evaluation suite measuring precision/recall on synthetic chargeback cases',
      ],
    },
  },
  {
    slug: 'ar-chaelogist',
    title: 'AR-Chaelogist — Heritage & Culture Portal',
    category: 'Full-Stack',
    year: '2024',
    oneLineProblem:
      'Travelers and students rarely have interactive spatial previews of Indian heritage monuments before visiting in person.',
    stack: ['React', 'Tailwind CSS', 'FastAPI', 'Python', 'AR/VR', 'Vercel', 'Render'],
    impactMetricOrAward: 'National Finalist — INNOVIT Hackathon',
    isTodo: false,
    links: {
      repo: 'https://github.com/kunalmamgai/INNOVIT-HACKATHON',
      live: 'https://heritage-and-culture-portal.vercel.app/',
    },
    detail: {
      problem:
        'Static tourism portals fail to communicate monument architecture, historical timelines, and cultural context interactively.',
      approach:
        'Built an accessible AR/VR web experience combining interactive 3D monument previews and audio storytelling backed by a FastAPI heritage metadata service.',
      architecture: [
        'React + Tailwind CSS frontend deployed on Vercel with interactive 3D/AR model viewer',
        'FastAPI REST backend hosted on Render serving site coordinates, metadata, and tour cues',
        'Audio-guided narrative synchronization layered cleanly over site views',
      ],
      improvements: [
        'Compress 3D glTF monument meshes using Draco + KTX2 textures for faster 4G loads',
        'Add offline PWA caching for low-connectivity monument visits on mobile browsers',
      ],
    },
  },
  {
    slug: 'hackmatrix-ewaste',
    title: 'HackMatrix — Smart AI E-Waste Recycling Hub',
    category: 'AI / Backend',
    year: '2024',
    oneLineProblem:
      'Consumers discard broken electronics in general waste because sorting components and finding certified e-waste drop-offs is confusing.',
    stack: ['React', 'JavaScript', 'AI/ML', 'RESTful APIs', 'Tailwind CSS'],
    impactMetricOrAward:
      'Built & demoed at HackMatrix Hackathon by Linpack Club (TODO: add placement if applicable)',
    isTodo: false,
    links: {
      repo: 'https://github.com/kunalmamgai/HackMatrix_AI-Alchemists',
      // TODO: Add live demo URL if hosted
    },
    detail: {
      problem:
        'Improper disposal of batteries, PCBs, and consumer devices leaks toxic metals while wasting recoverable materials.',
      approach:
        'Created a unified classification and drop-off locator prototype pairing an AI component classifier with nearby verified recycling point lookup.',
      architecture: [
        'React UI capturing device/component inputs and surfacing hazard/toxicity guidance',
        'REST API classifier workflow mapping items to eco-credits and certified disposal bins',
        'Geolocation finder displaying nearby collection hubs',
      ],
      improvements: [
        'Integrate on-device image classification inference so users can scan devices without uploading photos',
        'Add verified municipal recycling center API sync instead of static hackathon seed locations',
      ],
    },
  },
  {
    slug: 'todo-mobile-product',
    title: 'TODO: Mobile Product Case Study',
    category: 'Mobile',
    year: 'TODO',
    oneLineProblem:
      'TODO: Replace with your mobile app problem statement (e.g., React Native / Expo / Flutter product shipped for users or hackathons).',
    stack: ['React Native (TODO)', 'Expo (TODO)', 'TypeScript'],
    impactMetricOrAward: 'TODO: Add verified store download count, user count, or hackathon award',
    isTodo: true,
    links: {
      repo: 'https://github.com/kunalmamgai',
      // TODO: Update with exact mobile repository URL & App Store / APK release link
    },
    detail: {
      problem:
        'TODO: Document the exact user pain point and mobile hardware/offline constraint your mobile app solved.',
      approach:
        'TODO: Explain key UX, state, offline sync, or native module decisions that made the mobile experience fast.',
      architecture: [
        'TODO: Client navigation, local persistence (SQLite / AsyncStorage), and state layer',
        'TODO: Backend API / push notification or real-time sync architecture',
      ],
      improvements: [
        'TODO: List concrete performance, battery, or test coverage improvements you would ship next',
      ],
    },
  },
]
