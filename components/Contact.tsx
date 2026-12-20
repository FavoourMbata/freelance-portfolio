'use client'

import type { ReactNode } from 'react'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Mail, MessageCircle, Send } from 'lucide-react'
import LinkedinIcon from '@/components/icons/LinkedinIcon'
import GithubIcon from '@/components/icons/GithubIcon'

type FormState = 'idle' | 'sending' | 'error'

interface FormValues {
  name: string
  email: string
  subject: string
  message: string
}

const INITIAL: FormValues = { name: '', email: '', subject: '', message: '' }

function validate(values: FormValues): Partial<Record<keyof FormValues, string>> {
  const errors: Partial<Record<keyof FormValues, string>> = {}
  if (!values.name.trim()) errors.name = 'Your name is required.'
  if (!values.email.trim()) {
    errors.email = 'Your email address is required.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = 'Please enter a valid email address.'
  }
  if (!values.subject.trim()) errors.subject = 'A subject is required.'
  if (!values.message.trim()) errors.message = 'A message is required.'
  return errors
}

const contactInfo: { icon: ReactNode; label: string; value: string; href: string }[] = [
  {
    icon: <Mail size={18} />,
    label: 'Email',
    value: 'favourmbata520@gmail.com',
    href: 'mailto:favourmbata520@gmail.com',
  },
  {
    icon: <MessageCircle size={18} />,
    label: 'WhatsApp',
    value: '+234 810 442 7559',
    href: 'https://wa.me/2348104427559',
  },
  {
    icon: <LinkedinIcon size={18} />,
    label: 'LinkedIn',
    value: 'linkedin.com/in/favour-mbata',
    href: 'https://linkedin.com/in/favour-mbata-12626a278/',
  },
  {
    icon: <GithubIcon size={18} />,
    label: 'GitHub',
    value: 'github.com/Favourmbata',
    href: 'https://github.com/Favourmbata',
  },
]

export default function Contact() {
  const [values, setValues] = useState<FormValues>(INITIAL)
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({})
  const [formState, setFormState] = useState<FormState>('idle')

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = e.target
    setValues((prev) => ({ ...prev, [name]: value }))
    if (errors[name as keyof FormValues]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const fieldErrors = validate(values)
    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors)
      return
    }
    setErrors({})
    setFormState('sending')
    // No submission service configured yet — direct visitors to email/WhatsApp
    setTimeout(() => setFormState('error'), 800)
  }

  return (
    <section id="contact" className="relative overflow-hidden py-24 lg:py-32">
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-[600px] -translate-x-1/2 rounded-full bg-violet-600/8 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-12">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 max-w-2xl"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-violet-400">
            Contact
          </p>
          <h2 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Let&apos;s work{' '}
            <span className="text-violet-500">together</span>
          </h2>
          <p className="mt-5 text-base leading-8 text-zinc-400">
            Have a project in mind? I&apos;d love to hear about it. Fill in the
            form or reach out directly through any of the channels below.
          </p>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-4"
          >
            {contactInfo.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                className="group flex items-center gap-4 rounded-2xl border border-white/8 bg-[#14121A] p-5 transition-all duration-300 hover:border-violet-500/30 hover:shadow-[0_0_30px_rgba(139,92,246,0.08)]"
              >
                <div className="rounded-lg bg-violet-500/15 p-2.5 text-violet-400 transition-colors group-hover:bg-violet-500/25 group-hover:text-violet-300">
                  {item.icon}
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
                    {item.label}
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-zinc-300 transition-colors group-hover:text-violet-300">
                    {item.value}
                  </p>
                </div>
                <ArrowUpRight
                  size={15}
                  className="ml-auto shrink-0 text-zinc-700 transition-colors group-hover:text-violet-400"
                />
              </a>
            ))}
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-white/8 bg-[#14121A] p-7 sm:p-9"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-xs font-semibold text-zinc-400">
                    Your name <span className="text-violet-500">*</span>
                  </label>
                  <input
                    id="name" name="name" type="text"
                    value={values.name} onChange={handleChange}
                    placeholder="John Smith"
                    aria-invalid={!!errors.name}
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition focus:border-violet-500/60 focus:ring-1 focus:ring-violet-500/30 aria-[invalid=true]:border-red-500/60"
                  />
                  {errors.name && <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-xs font-semibold text-zinc-400">
                    Email address <span className="text-violet-500">*</span>
                  </label>
                  <input
                    id="email" name="email" type="email"
                    value={values.email} onChange={handleChange}
                    placeholder="hello@example.com"
                    aria-invalid={!!errors.email}
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition focus:border-violet-500/60 focus:ring-1 focus:ring-violet-500/30 aria-[invalid=true]:border-red-500/60"
                  />
                  {errors.email && <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>}
                </div>
              </div>

              {/* Subject */}
              <div className="mt-5">
                <label htmlFor="subject" className="mb-1.5 block text-xs font-semibold text-zinc-400">
                  Subject <span className="text-violet-500">*</span>
                </label>
                <input
                  id="subject" name="subject" type="text"
                  value={values.subject} onChange={handleChange}
                  placeholder="I need a business website"
                  aria-invalid={!!errors.subject}
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition focus:border-violet-500/60 focus:ring-1 focus:ring-violet-500/30 aria-[invalid=true]:border-red-500/60"
                />
                {errors.subject && <p className="mt-1.5 text-xs text-red-400">{errors.subject}</p>}
              </div>

              {/* Message */}
              <div className="mt-5">
                <label htmlFor="message" className="mb-1.5 block text-xs font-semibold text-zinc-400">
                  Message <span className="text-violet-500">*</span>
                </label>
                <textarea
                  id="message" name="message" rows={5}
                  value={values.message} onChange={handleChange}
                  placeholder="Tell me about your project — what you need, your timeline, and anything else that's helpful."
                  aria-invalid={!!errors.message}
                  className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition focus:border-violet-500/60 focus:ring-1 focus:ring-violet-500/30 aria-[invalid=true]:border-red-500/60"
                />
                {errors.message && <p className="mt-1.5 text-xs text-red-400">{errors.message}</p>}
              </div>

              {/* Status */}
              {formState === 'error' && (
                <div
                  role="alert"
                  className="mt-5 rounded-xl border border-amber-500/20 bg-amber-500/8 px-4 py-3 text-sm text-amber-300"
                >
                  <strong className="font-semibold">Form not yet connected.</strong>{' '}
                  Please reach me directly via email at{' '}
                  <a href="mailto:favourmbata520@gmail.com" className="underline">
                    favourmbata520@gmail.com
                  </a>{' '}
                  or WhatsApp at +234 810 442 7559.
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={formState === 'sending'}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 px-6 py-3.5 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:bg-violet-500 hover:shadow-[0_0_24px_rgba(139,92,246,0.4)] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {formState === 'sending' ? 'Sending…' : <><Send size={16} /> Send Message</>}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
