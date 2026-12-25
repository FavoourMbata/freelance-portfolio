'use client'

import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Briefcase,
  Check,
  FileText,
  GraduationCap,
  LayoutDashboard,
  MessageSquareText,
  RefreshCw,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Target,
  Wrench,
} from 'lucide-react'
import {
  SERVICES,
  WHAT_TO_EXPECT,
  type ExpectationItem,
  type ServiceItem,
} from '@/lib/portfolio'

const SERVICE_ICONS: Record<ServiceItem['icon'], ReactNode> = {
  briefcase: <Briefcase size={20} />,
  portfolio: <FileText size={20} />,
  landing: <LayoutDashboard size={20} />,
  ecommerce: <ShoppingBag size={20} />,
  redesign: <RefreshCw size={20} />,
  maintenance: <Wrench size={20} />,
  tutoring: <GraduationCap size={22} />,
}

const EXPECTATION_ICONS: Record<ExpectationItem['icon'], ReactNode> = {
  message: <MessageSquareText size={18} />,
  target: <Target size={18} />,
  workflow: <Sparkles size={18} />,
  shield: <ShieldCheck size={18} />,
}

const EASE = [0.22, 1, 0.36, 1] as const

export default function Services() {
  const coreServices = SERVICES.filter((service) => !service.featured)
  const featuredServices = SERVICES.filter((service) => service.featured)

  function handleSelectService(title: string) {
    window.dispatchEvent(
      new CustomEvent('portfolio:select-service', { detail: title })
    )
  }

  return (
    <section id="services" className="relative overflow-hidden py-20 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-1/3 h-96 w-96 rounded-full bg-violet-600/10 blur-[130px]"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-12">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 1, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.55, ease: EASE }}
          className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-violet-300">
              Services &amp; Tutoring
            </p>
            <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              How I help brands{' '}
              <span className="text-violet-400">&amp; students grow</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-zinc-400 lg:text-right">
            From designing and building client websites to teaching students web
            development step by step — every offer is structured around clear
            outcomes and genuine value.
          </p>
        </motion.div>

        {/* Quick-glance service index strip */}
        <div className="mb-12 flex flex-wrap gap-2.5 border-y border-white/8 py-5">
          {SERVICES.map((service, index) => (
            <a
              key={service.id}
              href={`#${service.id}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.025] px-3.5 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-violet-400/45 hover:bg-violet-500/10 hover:text-violet-100"
            >
              <span className="font-display text-[10px] text-violet-300">
                0{index + 1}
              </span>
              <span>{service.title}</span>
            </a>
          ))}
        </div>

        {/* Six core client services (balanced 3×2 grid) */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {coreServices.map((service, index) => (
            <motion.article
              key={service.id}
              id={service.id}
              initial={{ opacity: 1, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{
                duration: 0.5,
                delay: (index % 3) * 0.06,
                ease: EASE,
              }}
              className="group flex scroll-mt-24 flex-col rounded-2xl border border-white/10 bg-[#121018] p-7 transition-all duration-300 hover:border-violet-400/35 hover:bg-[#16131f] hover:shadow-[0_16px_44px_rgba(139,92,246,0.1)]"
            >
              <div className="mb-5 flex items-start justify-between gap-4">
                <div className="inline-flex rounded-xl border border-violet-400/20 bg-violet-500/12 p-3 text-violet-300 transition-colors duration-300 group-hover:bg-violet-500/20">
                  {SERVICE_ICONS[service.icon]}
                </div>
                <span className="font-display text-xs font-medium tracking-widest text-zinc-500">
                  0{index + 1}
                </span>
              </div>

              <h3 className="font-display text-lg font-semibold leading-snug text-white">
                {service.title}
              </h3>
              <p className="mt-1.5 text-xs font-medium text-violet-300/90">
                Best for: {service.audience}
              </p>

              <p className="mt-4 text-sm leading-6 text-zinc-400">
                {service.problem}
              </p>

              <div className="mt-5 border-t border-white/8 pt-5">
                <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-300">
                  What I deliver
                </p>
                <ul className="space-y-2.5">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-5 text-zinc-400"
                    >
                      <Check
                        size={14}
                        className="mt-0.5 shrink-0 text-violet-400"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 rounded-xl border border-violet-400/15 bg-violet-500/[0.06] px-4 py-3">
                <p className="text-xs leading-5 text-zinc-300">
                  <span className="font-semibold text-violet-300">
                    Outcome:{' '}
                  </span>
                  {service.benefit}
                </p>
              </div>

              <div className="mt-auto pt-6">
                <a
                  href="#contact"
                  onClick={() => handleSelectService(service.title)}
                  className="inline-flex w-full items-center justify-between rounded-xl border border-white/12 bg-white/[0.03] px-4 py-2.5 text-sm font-semibold text-zinc-100 transition-all duration-200 hover:border-violet-400/50 hover:bg-violet-500/15 hover:text-white"
                >
                  <span>Enquire about this service</span>
                  <ArrowUpRight
                    size={16}
                    className="text-violet-300 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Featured service — Web Development Tutoring (intentional full-width card) */}
        {featuredServices.map((service, featuredIndex) => {
          const displayNumber = coreServices.length + featuredIndex + 1
          return (
            <motion.article
              key={service.id}
              id={service.id}
              initial={{ opacity: 1, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
              className="group relative mt-6 scroll-mt-24 overflow-hidden rounded-2xl border border-violet-400/25 bg-gradient-to-br from-[#171226] via-[#121018] to-[#0f0d15] p-7 transition-all duration-300 hover:border-violet-400/45 hover:shadow-[0_20px_56px_rgba(139,92,246,0.16)] sm:p-9"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-violet-600/15 blur-[90px]"
              />

              <div className="relative grid gap-8 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-12">
                {/* Left column */}
                <div>
                  <div className="mb-5 flex flex-wrap items-center gap-3">
                    <div className="inline-flex rounded-xl border border-violet-400/30 bg-violet-500/15 p-3 text-violet-200">
                      {SERVICE_ICONS[service.icon]}
                    </div>
                    <span className="rounded-full border border-violet-400/30 bg-violet-500/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-violet-200">
                      0{displayNumber} · Mentorship &amp; Teaching
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-xs font-medium text-violet-300">
                    Best for: {service.audience}
                  </p>
                  <p className="mt-4 max-w-xl text-sm leading-7 text-zinc-300 sm:text-base">
                    {service.problem}
                  </p>

                  {service.topics && service.topics.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {service.topics.map((topic) => (
                        <span
                          key={topic}
                          className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-zinc-200"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="mt-7">
                    <a
                      href="#contact"
                      onClick={() => handleSelectService(service.title)}
                      className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-violet-500 hover:shadow-[0_0_24px_rgba(139,92,246,0.45)]"
                    >
                      Enquire about tutoring <ArrowUpRight size={16} />
                    </a>
                  </div>
                </div>

                {/* Right column */}
                <div className="rounded-2xl border border-white/10 bg-black/25 p-6 backdrop-blur-sm">
                  <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-300">
                    What students get
                  </p>
                  <ul className="space-y-3">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-6 text-zinc-300"
                      >
                        <Check
                          size={15}
                          className="mt-1 shrink-0 text-violet-400"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 rounded-xl border border-violet-400/20 bg-violet-500/10 px-4 py-3">
                    <p className="text-xs leading-5 text-zinc-200">
                      <span className="font-semibold text-violet-300">
                        Outcome:{' '}
                      </span>
                      {service.benefit}
                    </p>
                  </div>
                </div>
              </div>
            </motion.article>
          )
        })}

        {/* What to Expect block — inspired by mentor's transparency & simplicity approach */}
        <motion.div
          initial={{ opacity: 1, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
          className="mt-12 rounded-2xl border border-white/10 bg-[#100e16] p-7 sm:p-9 lg:p-10"
        >
          <div className="mb-9 flex flex-col gap-4 border-b border-white/8 pb-7 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <p className="mb-2.5 text-xs font-semibold uppercase tracking-[0.26em] text-violet-300">
                What to Expect
              </p>
              <h3 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Working together should feel{' '}
                <span className="text-violet-400">simple &amp; supportive</span>
              </h3>
            </div>
            <p className="max-w-sm text-sm leading-6 text-zinc-400">
              Whether I&apos;m building your website or teaching you to build
              your own, these are the standards I bring to every collaboration.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHAT_TO_EXPECT.map((item) => (
              <div
                key={item.number}
                className="group flex flex-col rounded-xl border border-white/8 bg-white/[0.02] p-5 transition-colors duration-300 hover:border-violet-400/35 hover:bg-violet-500/[0.05]"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div className="inline-flex rounded-lg border border-violet-400/20 bg-violet-500/12 p-2.5 text-violet-300">
                    {EXPECTATION_ICONS[item.icon]}
                  </div>
                  <span className="font-display text-[11px] font-medium tracking-widest text-zinc-500">
                    {item.number}
                  </span>
                </div>
                <h4 className="font-display text-base font-semibold leading-snug text-white">
                  {item.title}
                </h4>
                <p className="mt-2.5 text-sm leading-6 text-zinc-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-white/8 pt-6 sm:flex-row sm:items-center">
            <p className="text-sm text-zinc-300">
              Not sure which service fits what you need? Let&apos;s talk it
              through — no pressure.
            </p>
            <a
              href="#contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-violet-400/40 bg-violet-500/15 px-5 py-2.5 text-sm font-semibold text-violet-100 transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-400/70 hover:bg-violet-500/25 hover:text-white"
            >
              Ask a question <ArrowUpRight size={15} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
