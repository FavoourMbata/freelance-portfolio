'use client'

import type { ReactNode } from 'react'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, CheckCircle2, Mail, MessageCircle, Send } from 'lucide-react'
import GithubIcon from '@/components/icons/GithubIcon'
import LinkedinIcon from '@/components/icons/LinkedinIcon'
import FacebookIcon from '@/components/icons/FacebookIcon'
import InstagramIcon from '@/components/icons/InstagramIcon'
import { SERVICES, SITE } from '@/lib/portfolio'

type FormStatus = 'idle' | 'sending' | 'success' | 'fallback' | 'error'

interface FormValues {
  name: string
  email: string
  service: string
  subject: string
  message: string
  website: string // honeypot
}

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  service: '',
  subject: '',
  message: '',
  website: '',
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const EASE = [0.22, 1, 0.36, 1] as const

function validate(values: FormValues): Partial<Record<keyof FormValues, string>> {
  const errors: Partial<Record<keyof FormValues, string>> = {}
  if (!values.name.trim()) errors.name = 'Your name is required.'
  if (!values.email.trim()) {
    errors.email = 'Your email address is required.'
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }
  if (!values.subject.trim()) errors.subject = 'A subject is required.'
  if (values.message.trim().length < 10) {
    errors.message = 'Please share at least 10 characters about your project.'
  }
  return errors
}

const CONTACT_CHANNELS: {
  icon: ReactNode
  label: string
  value: string
  href: string
}[] = [
  {
    icon: <Mail size={18} />,
    label: 'Email',
    value: SITE.email,
    href: `mailto:${SITE.email}`,
  },
  {
    icon: <MessageCircle size={18} />,
    label: 'WhatsApp',
    value: SITE.whatsappDisplay,
    href: SITE.whatsappUrl,
  },
  {
    icon: <LinkedinIcon size={18} />,
    label: 'LinkedIn',
    value: SITE.linkedinLabel,
    href: SITE.linkedinUrl,
  },
  {
    icon: <GithubIcon size={18} />,
    label: 'GitHub',
    value: SITE.githubLabel,
    href: SITE.githubUrl,
  },
  {
    icon: <InstagramIcon size={18} />,
    label: 'Instagram',
    value: SITE.instagramLabel,
    href: SITE.instagramUrl,
  },
  {
    icon: <FacebookIcon size={18} />,
    label: 'Facebook',
    value: SITE.facebookLabel,
    href: SITE.facebookUrl,
  },
]

function buildSummaryText(values: FormValues) {
  return [
    `Hi Favour, my name is ${values.name.trim() || '[Your Name]'}.`,
    values.service ? `Service needed: ${values.service}` : null,
    values.email ? `Reply email: ${values.email.trim()}` : null,
    '',
    values.message.trim(),
  ]
    .filter(Boolean)
    .join('\n')
}

export default function Contact() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES)
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({})
  const [status, setStatus] = useState<FormStatus>('idle')
  const [statusMessage, setStatusMessage] = useState('')
  const [lastSubmitted, setLastSubmitted] = useState<FormValues | null>(null)

  useEffect(() => {
    const onSelectService = (event: Event) => {
      const customEvent = event as CustomEvent<string>
      const selected = customEvent.detail
      if (!selected) return

      setValues((prev) => ({
        ...prev,
        service: selected,
        subject: prev.subject || `Enquiry: ${selected}`,
      }))
      setStatus('idle')
      setStatusMessage('')
    }

    window.addEventListener('portfolio:select-service', onSelectService)
    return () => window.removeEventListener('portfolio:select-service', onSelectService)
  }, [])

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
    if (errors[name as keyof FormValues]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
    if (status !== 'idle' && status !== 'sending') {
      setStatus('idle')
      setStatusMessage('')
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const fieldErrors = validate(values)
    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors)
      return
    }

    setErrors({})
    setStatus('sending')
    setStatusMessage('')

    const snapshot = { ...values }

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(snapshot),
      })

      const data = (await response.json()) as {
        ok?: boolean
        configured?: boolean
        error?: string
        fieldErrors?: Partial<Record<keyof FormValues, string>>
      }

      if (response.ok && data.ok) {
        setStatus('success')
        setStatusMessage(
          'Thank you for reaching out. Your message has been sent and I will get back to you shortly.'
        )
        setValues(INITIAL_VALUES)
        setLastSubmitted(null)
        return
      }

      if (data.fieldErrors) {
        setErrors(data.fieldErrors)
        setStatus('idle')
        return
      }

      setLastSubmitted(snapshot)
      if (data.configured === false) {
        setStatus('fallback')
        setStatusMessage(
          'Direct form email delivery is not configured yet. Send your exact message in one click below.'
        )
      } else {
        setStatus('error')
        setStatusMessage(
          data.error ??
            'Something went wrong while sending your message. Please reach out directly below.'
        )
      }
    } catch {
      setLastSubmitted(snapshot)
      setStatus('error')
      setStatusMessage(
        'Could not reach the server. You can send your exact message directly via Email or WhatsApp below.'
      )
    }
  }

  const activeDraft = lastSubmitted ?? values
  const prefilledMailto = `mailto:${SITE.email}?subject=${encodeURIComponent(
    activeDraft.subject.trim() || 'New project enquiry'
  )}&body=${encodeURIComponent(buildSummaryText(activeDraft))}`

  const prefilledWhatsApp = `${SITE.whatsappUrl}?text=${encodeURIComponent(
    buildSummaryText(activeDraft)
  )}`

  return (
    <section id="contact" className="relative overflow-hidden py-20 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-72 w-[620px] -translate-x-1/2 rounded-full bg-violet-600/10 blur-[130px]"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-12">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 1, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.55, ease: EASE }}
          className="mb-14 max-w-2xl"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-violet-300">
            Contact
          </p>
          <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            Let&apos;s build something{' '}
            <span className="text-violet-400">worth remembering</span>
          </h2>
          <p className="mt-4 text-base leading-7 text-zinc-400">
            Have a website idea, redesign, or freelance enquiry? Send a short
            brief using the form or reach out directly through any verified
            channel below.
          </p>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.35fr] lg:gap-12">
          {/* Contact Channels */}
          <motion.div
            initial={{ opacity: 1, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
            className="space-y-4"
          >
            {CONTACT_CHANNELS.map((channel) => (
              <a
                key={channel.label}
                href={channel.href}
                target={channel.href.startsWith('http') ? '_blank' : undefined}
                rel={channel.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-[#121018] p-5 transition-all duration-300 hover:border-violet-400/35 hover:bg-[#16131f] hover:shadow-[0_10px_30px_rgba(139,92,246,0.1)]"
              >
                <div className="rounded-xl border border-violet-400/20 bg-violet-500/12 p-3 text-violet-300 transition-colors group-hover:bg-violet-500/20">
                  {channel.icon}
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-400">
                    {channel.label}
                  </p>
                  <p className="mt-0.5 truncate text-sm font-medium text-zinc-100 transition-colors group-hover:text-violet-200">
                    {channel.value}
                  </p>
                </div>
                <ArrowUpRight
                  size={16}
                  className="ml-auto shrink-0 text-zinc-500 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-violet-300"
                />
              </a>
            ))}

            <div className="rounded-2xl border border-white/8 bg-white/[0.02] p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-300">
                Direct collaboration
              </p>
              <p className="mt-2 text-sm leading-6 text-zinc-400">
                You work directly with me from discovery through launch — clear
                communication, clean code, and reliable updates.
              </p>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 1, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.55, delay: 0.14, ease: EASE }}
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-white/10 bg-[#121018] p-6 sm:p-8"
            >
              {/* Hidden honeypot for spam bots */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.website}
                  onChange={handleChange}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-1.5 block text-xs font-semibold text-zinc-300"
                  >
                    Your name <span className="text-violet-400">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                    className="w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-violet-400/70 focus:ring-1 focus:ring-violet-400/35 aria-[invalid=true]:border-red-400/70"
                  />
                  {errors.name && (
                    <p id="name-error" className="mt-1.5 text-xs text-red-300">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-1.5 block text-xs font-semibold text-zinc-300"
                  >
                    Email address <span className="text-violet-400">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={handleChange}
                    placeholder="you@domain.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    className="w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-violet-400/70 focus:ring-1 focus:ring-violet-400/35 aria-[invalid=true]:border-red-400/70"
                  />
                  {errors.email && (
                    <p id="email-error" className="mt-1.5 text-xs text-red-300">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="service"
                    className="mb-1.5 block text-xs font-semibold text-zinc-300"
                  >
                    Service needed
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={values.service}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-white/12 bg-[#1a1724] px-4 py-3 text-sm text-white outline-none transition focus:border-violet-400/70 focus:ring-1 focus:ring-violet-400/35"
                  >
                    <option value="">Select a service (optional)</option>
                    {SERVICES.map((service) => (
                      <option key={service.id} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="mb-1.5 block text-xs font-semibold text-zinc-300"
                  >
                    Subject <span className="text-violet-400">*</span>
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    value={values.subject}
                    onChange={handleChange}
                    placeholder="Business website enquiry"
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'subject-error' : undefined}
                    className="w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-violet-400/70 focus:ring-1 focus:ring-violet-400/35 aria-[invalid=true]:border-red-400/70"
                  />
                  {errors.subject && (
                    <p id="subject-error" className="mt-1.5 text-xs text-red-300">
                      {errors.subject}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="message"
                  className="mb-1.5 block text-xs font-semibold text-zinc-300"
                >
                  Project details <span className="text-violet-400">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={values.message}
                  onChange={handleChange}
                  placeholder="Tell me about your business, what you need built or improved, and your ideal timeline."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                  className="w-full resize-y rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-violet-400/70 focus:ring-1 focus:ring-violet-400/35 aria-[invalid=true]:border-red-400/70"
                />
                {errors.message && (
                  <p id="message-error" className="mt-1.5 text-xs text-red-300">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Feedback states */}
              {status === 'success' && (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-3 rounded-xl border border-emerald-400/25 bg-emerald-500/10 px-4 py-3.5 text-sm text-emerald-200"
                >
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
                  <p>{statusMessage}</p>
                </div>
              )}

              {(status === 'fallback' || status === 'error') && (
                <div
                  role="alert"
                  className="mt-5 rounded-xl border border-violet-400/25 bg-violet-500/10 px-4 py-4 text-sm text-zinc-200"
                >
                  <p className="leading-6">{statusMessage}</p>
                  <div className="mt-3 flex flex-wrap gap-3">
                    <a
                      href={prefilledMailto}
                      className="inline-flex items-center gap-2 rounded-lg bg-violet-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-violet-500"
                    >
                      <Mail size={14} /> Open pre-filled email
                    </a>
                    <a
                      href={prefilledWhatsApp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-zinc-100 transition hover:border-violet-400/50 hover:text-violet-200"
                    >
                      <MessageCircle size={14} /> Send via WhatsApp
                    </a>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'sending'}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-violet-500 hover:shadow-[0_0_24px_rgba(139,92,246,0.45)] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === 'sending' ? (
                  'Sending message…'
                ) : (
                  <>
                    <Send size={16} /> Send Message
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
