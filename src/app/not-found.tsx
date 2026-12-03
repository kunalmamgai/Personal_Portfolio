import Link from 'next/link'
import { Footer } from '@/components/sections/Footer'
import { Navbar } from '@/components/sections/Navbar'

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-obsidian text-bone">
      <Navbar />
      <main
        id="main-content"
        className="flex flex-1 flex-col items-center justify-center px-2 py-12 text-center"
      >
        <p className="font-mono text-xs uppercase tracking-widest text-teal-signal">404</p>
        <h1 className="mt-2 font-display text-4xl font-bold text-bone">Page Not Found</h1>
        <p className="mt-2 max-w-reading text-sm text-muted">
          The requested project or route does not exist. Return to the main portfolio to browse
          shipped work.
        </p>
        <Link
          href="/"
          className="mt-4 inline-flex items-center rounded-md bg-teal-signal px-3 py-1 font-mono text-xs font-semibold text-teal-ink"
        >
          Back to Home
        </Link>
      </main>
      <Footer />
    </div>
  )
}
