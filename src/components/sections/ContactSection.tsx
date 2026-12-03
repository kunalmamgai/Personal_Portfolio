'use client'

import { Check, Copy, ExternalLink, Send } from 'lucide-react'
import { type FormEvent, useState } from 'react'
import { Button } from '@/components/ui/Button'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { siteConfig } from '@/data/site'

interface FormErrors {
  name?: string
  email?: string
  message?: string
}

export function ContactSection() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<FormErrors>({})
  const [statusMessage, setStatusMessage] = useState('')
  const [copied, setCopied] = useState(false)

  const validate = (): FormErrors => {
    const next: FormErrors = {}
    if (!name.trim()) next.name = 'Please enter your name.'
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = 'Please enter a valid email address.'
    }
    if (message.trim().length < 10) {
      next.message = 'Please include a short message (at least 10 characters).'
    }
    return next
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      setStatusMessage('Please fix the highlighted form fields before sending.')
      return
    }

    const subject = encodeURIComponent(`Portfolio inquiry from ${name.trim()}`)
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\nMessage:\n${message.trim()}`
    )
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`
    setStatusMessage('Opening your email client with a pre-filled message.')
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email)
      setCopied(true)
      setStatusMessage(`Copied ${siteConfig.email} to clipboard.`)
      window.setTimeout(() => setCopied(false), 2500)
    } catch {
      setStatusMessage(`Email: ${siteConfig.email}`)
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-obsidian-line bg-obsidian py-10 text-bone md:py-12"
    >
      <div className="mx-auto max-w-layout px-2 sm:px-3 lg:px-4">
        <SectionHeader
          index="07"
          eyebrow="Connect"
          title="Let’s Build Something Solid"
          description={siteConfig.availabilityNote}
          headingId="contact-heading"
        />

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <form
            noValidate
            onSubmit={handleSubmit}
            className="space-y-3 rounded-xl border border-obsidian-line bg-obsidian-card p-3 md:p-4 lg:col-span-7"
          >
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="space-y-1">
                <label htmlFor="contact-name" className="block text-sm font-medium text-bone">
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  placeholder="Your name"
                  className="w-full rounded-md border border-obsidian-line bg-obsidian px-2 py-1 text-sm text-bone placeholder:text-muted focus:border-teal-signal"
                />
                {errors.name ? (
                  <p id="contact-name-error" className="text-xs text-teal-signal">
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div className="space-y-1">
                <label htmlFor="contact-email" className="block text-sm font-medium text-bone">
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  placeholder="you@example.com"
                  className="w-full rounded-md border border-obsidian-line bg-obsidian px-2 py-1 text-sm text-bone placeholder:text-muted focus:border-teal-signal"
                />
                {errors.email ? (
                  <p id="contact-email-error" className="text-xs text-teal-signal">
                    {errors.email}
                  </p>
                ) : null}
              </div>
            </div>

            <div className="space-y-1">
              <label htmlFor="contact-message" className="block text-sm font-medium text-bone">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                placeholder="Internship opportunity, hackathon sprint, or engineering question..."
                className="w-full rounded-md border border-obsidian-line bg-obsidian px-2 py-1 text-sm text-bone placeholder:text-muted focus:border-teal-signal"
              />
              {errors.message ? (
                <p id="contact-message-error" className="text-xs text-teal-signal">
                  {errors.message}
                </p>
              ) : null}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <Button type="submit" variant="primary" size="md">
                <Send className="h-2 w-2" aria-hidden="true" />
                <span>Send via Email Client</span>
              </Button>
              <p className="font-mono text-xs text-muted">Direct mailto fallback</p>
            </div>

            <p role="status" aria-live="polite" className="text-xs text-teal-signal">
              {statusMessage}
            </p>
          </form>

          <aside className="flex flex-col justify-between gap-3 rounded-xl border border-obsidian-line bg-obsidian-card p-3 md:p-4 lg:col-span-5">
            <div className="space-y-2">
              <h3 className="font-display text-xl font-bold text-bone">Direct Channels</h3>
              <p className="text-sm text-muted">
                Copy my email directly or inspect repositories, resume PDF, and LinkedIn profile.
              </p>

              <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-obsidian-line bg-obsidian p-2">
                <span className="truncate font-mono text-xs text-bone">{siteConfig.email}</span>
                <Button type="button" variant="secondary" size="sm" onClick={handleCopyEmail}>
                  {copied ? (
                    <>
                      <Check className="h-2 w-2 text-teal-signal" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-2 w-2" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </Button>
              </div>
            </div>

            <ul aria-label="Social links" className="space-y-1 border-t border-obsidian-line pt-3">
              {siteConfig.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target={social.external ? '_blank' : undefined}
                    rel={social.external ? 'noreferrer' : undefined}
                    className="flex items-center justify-between rounded-md border border-obsidian-line bg-obsidian px-2 py-1 text-sm text-bone transition-colors duration-150 hover:border-teal-signal hover:text-teal-signal"
                  >
                    <span className="font-medium">{social.label}</span>
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-muted">
                      <span>{social.handle}</span>
                      {social.external ? (
                        <ExternalLink className="h-2 w-2" aria-hidden="true" />
                      ) : null}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  )
}
