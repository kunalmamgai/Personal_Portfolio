import type { AchievementEntry } from './types'

export const achievementsData: AchievementEntry[] = [
  {
    id: 'razorpay-buildathon-2025',
    period: '2025',
    title: 'Autonomous Payment Risk & Recovery Agent',
    eventOrOrg: 'Razorpay AI Buildathon',
    type: 'Buildathon',
    outcome: 'Shipped Working AI Agent Prototype',
    summary:
      'Architected a FastAPI + Python AI reasoning pipeline evaluating payment risk signals and surfacing transparent allow/review/block decisions.',
    highlights: [
      'Designed policy-gated decision logic reducing opaque hard declines',
      'Built live webhook simulation workflow for repeatable merchant testing',
    ],
  },
  {
    id: 'innovit-finalist-2024',
    period: '2024',
    title: 'INNOVIT National Hackathon Finalist',
    eventOrOrg: 'VIT Bhopal University — INNOVIT Hackathon',
    type: 'Hackathon',
    outcome: 'National Finalist',
    summary:
      'Led full-stack engineering for AR-Chaelogist, an interactive AR/VR heritage portal combining React on Vercel with a FastAPI service on Render.',
    highlights: [
      'Selected among national finalist teams for technical execution and cultural UX',
      'Shipped live end-to-end deployment during competition timelines',
    ],
  },
  {
    id: 'hackmatrix-2024',
    period: '2024',
    title: 'Smart AI E-Waste Classification & Drop-off Hub',
    eventOrOrg: 'HackMatrix Hackathon (Linpack Club)',
    type: 'Hackathon',
    outcome: 'Working Prototype Presented',
    summary:
      'Collaborated on a GreenTech web application pairing AI e-waste categorization with recycling hub discovery and eco-credit incentives.',
    highlights: [
      'Delivered complete frontend classification workflow and drop-off lookup UI',
      'Modeled toxicity scoring and sustainability reward tracking',
    ],
  },
  {
    id: 'cbse-topper-2023',
    period: '2023',
    title: 'CBSE Class 10th School Topper & C++ Foundations',
    eventOrOrg: 'D.A.V. Centenary Public School, Haldwani',
    type: 'Academic',
    outcome: 'CBSE 10th Topper',
    summary:
      'Achieved top school ranking in CBSE Class 10th board examinations before diving deep into C++ Data Structures & Algorithms and web systems.',
    highlights: [
      'Established strong foundations in mathematics, algorithms, and systems debugging',
      'Transitioned from core C++ DSA practice into full-stack product engineering',
    ],
  },
  {
    id: 'todo-hackathon-slot',
    period: 'TODO: 2025–2026',
    title: 'TODO: Add Latest Hackathon Win / Milestone',
    eventOrOrg: 'TODO: Event / Competition Name',
    type: 'Hackathon',
    outcome: 'TODO: Finalist / Winner / Rank',
    summary:
      'TODO: Replace with your latest B.Tech 2nd-year hackathon, open-source fellowship, or campus engineering milestone.',
    highlights: [
      'TODO: Key technical contribution or shipped artifact',
      'TODO: Verified outcome or judging highlight',
    ],
  },
]
