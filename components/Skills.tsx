'use client'

import { motion } from 'framer-motion'
import { SKILL_GROUPS } from '@/lib/portfolio'

const EASE = [0.22, 1, 0.36, 1] as const

export default function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden py-20 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-violet-600/10 blur-[110px]"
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
            Capabilities &amp; Stack
          </p>
          <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            Tools I use to{' '}
            <span className="text-violet-400">deliver results</span>
          </h2>
          <p className="mt-4 text-base leading-7 text-zinc-400">
            A focused, modern frontend stack chosen for speed, responsiveness,
            and long-term maintainability.
          </p>
        </motion.div>

        {/* Three cohesive capability groups */}
        <div className="grid gap-6 md:grid-cols-3">
          {SKILL_GROUPS.map((group, index) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 1, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: EASE }}
              className="rounded-2xl border border-white/10 bg-[#121018] p-7 transition-all duration-300 hover:border-violet-400/30 hover:bg-[#16131f]"
            >
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-display text-lg font-semibold text-white">
                  {group.title}
                </h3>
                <span className="font-display text-xs tracking-widest text-violet-300/80">
                  0{index + 1}
                </span>
              </div>
              <p className="mb-6 text-sm leading-6 text-zinc-400">
                {group.description}
              </p>

              <ul className="flex flex-wrap gap-2.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg border border-white/10 bg-white/[0.04] px-3.5 py-2 text-sm font-medium text-zinc-200 transition-colors hover:border-violet-400/40 hover:bg-violet-500/10 hover:text-violet-100"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
