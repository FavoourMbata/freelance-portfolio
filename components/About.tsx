'use client'

import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Code2, Lightbulb, Monitor, Users } from 'lucide-react'
import { ABOUT_HIGHLIGHTS, type HighlightItem } from '@/lib/portfolio'

const ICONS: Record<HighlightItem['id'], ReactNode> = {
  modern: <Monitor size={20} />,
  code: <Code2 size={20} />,
  problem: <Lightbulb size={20} />,
  client: <Users size={20} />,
}

const EASE = [0.22, 1, 0.36, 1] as const

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden py-20 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-violet-600/10 blur-[120px]"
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
            About Me
          </p>
          <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            Thoughtful design.{' '}
            <span className="text-violet-400">Websites built to work.</span>
          </h2>
        </motion.div>

        {/* Two-column layout preserved */}
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Narrative */}
          <motion.div
            initial={{ opacity: 1, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
            className="flex flex-col justify-between space-y-5 text-base leading-7 text-zinc-300"
          >
            <div className="space-y-4">
              <p>
                I&apos;m <strong className="font-semibold text-white">Favour Mbata</strong>, a
                freelance web developer and designer based in Nigeria. I help
                businesses, startups, and individuals build a stronger, more
                credible presence online.
              </p>
              <p className="text-zinc-400">
                My focus goes beyond aesthetics. I want to build digital
                experiences that are genuinely useful — fast to load, clear to
                read, and easy for your visitors to navigate on any device.
              </p>
              <p className="text-zinc-400">
                Before writing code, I take time to understand what you need and
                who you are trying to reach. Then I translate that into a
                responsive, functional website built with React, Next.js,
                TypeScript, and Tailwind CSS so it stays maintainable long after
                launch.
              </p>
              <p className="text-zinc-400">
                Throughout every project, you can expect clear communication,
                honest updates, and careful attention to detail from start to
                handover.
              </p>
            </div>

            <div className="pt-3">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-violet-500 hover:shadow-[0_0_24px_rgba(139,92,246,0.4)]"
              >
                Start a conversation <ArrowUpRight size={16} />
              </a>
            </div>
          </motion.div>

          {/* Four highlight cards preserved */}
          <div className="grid gap-5 sm:grid-cols-2">
            {ABOUT_HIGHLIGHTS.map((highlight, index) => (
              <motion.article
                key={highlight.id}
                initial={{ opacity: 1, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.5,
                  delay: 0.1 + index * 0.06,
                  ease: EASE,
                }}
                className="group flex flex-col rounded-2xl border border-white/10 bg-[#121018] p-6 transition-all duration-300 hover:border-violet-400/35 hover:bg-[#16131f] hover:shadow-[0_12px_36px_rgba(139,92,246,0.1)]"
              >
                <div className="mb-5 flex items-center justify-between">
                  <div className="inline-flex rounded-xl border border-violet-400/20 bg-violet-500/12 p-2.5 text-violet-300 transition-colors group-hover:bg-violet-500/20">
                    {ICONS[highlight.id]}
                  </div>
                  <span className="font-display text-xs font-medium tracking-widest text-zinc-500">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mb-2.5 font-display text-base font-semibold text-white">
                  {highlight.title}
                </h3>
                <p className="text-sm leading-6 text-zinc-400">
                  {highlight.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
