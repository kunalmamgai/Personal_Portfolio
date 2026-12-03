import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { SmoothScrollProvider } from '@/components/providers/SmoothScrollProvider'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://kunalmamgai.vercel.app'),
  title: {
    default: 'Kunal Mamgai — Full-Stack, 3D & AI Engineer',
    template: '%s | Kunal Mamgai',
  },
  description:
    'Portfolio of Kunal Mamgai — Second-year B.Tech CSE student at VIT Bhopal, Winner of Smart VIT Hackathon 2026 (Top 10 / 174), shipping full-stack, mobile & applied AI systems.',
  authors: [{ name: 'Kunal Mamgai' }],
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', type: 'image/x-icon' },
    ],
  },
  openGraph: {
    type: 'website',
    url: '/',
    title: 'Kunal Mamgai — Full-Stack, 3D & AI Engineer',
    description:
      'Winner of Smart VIT Hackathon 2026 — building full-stack, mobile, 3D digital twin, and applied AI systems that ship under deadline.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Kunal Mamgai Portfolio' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kunal Mamgai — Full-Stack, 3D & AI Engineer',
    description:
      'Second-year B.Tech CSE student shipping full-stack, mobile, 3D, and AI systems under deadline.',
    images: ['/og-image.png'],
  },
}

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Kunal Mamgai',
  jobTitle: 'Full-Stack & AI Software Engineer',
  affiliation: 'VIT Bhopal University',
  url: 'https://kunalmamgai.vercel.app/',
  sameAs: ['https://github.com/kunalmamgai', 'https://www.linkedin.com/in/kunal-mamgai-37620638b/'],
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@500;700&display=swap"
          rel="stylesheet"
        />
        <link rel="preload" as="image" href="/images/dev-base.webp" />
        <link rel="preload" as="image" href="/images/dev-hacker.webp" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="font-sans antialiased">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  )
}
