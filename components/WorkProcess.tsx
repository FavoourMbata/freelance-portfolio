'use client'

import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, Compass, Layers, Map, Rocket } from 'lucide-react'
import { PROCESS_STEPS, type ProcessStep } from '@/lib/portfolio'

const STEP_ICONS: Record<ProcessStep['icon'], ReactNode> = {
  compass: <Compass size={20} />,
  map: <Map size={20} />,
  layers: <Layers size={20} />,
  check: <CheckCircle2 size={20} />,
  rocket: <Rocket size={20} />,
}

const EASE = [0.22, 1, 0.36, 1] as const

export default function WorkProcess() {
  return (
    <section id="process" className="relative overflow-hidden py-20 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/2 h-96 w-72 -translate-y-1/2 rounded-full bg-violet-600/8 blur-[120px]"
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
            How I Work
          </p>
          <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            A clear process from{' '}
            <span className="text-violet-400">idea to launch</span>
          </h2>
          <p className="mt-4 text-base leading-7 text-zinc-400">
            No guesswork and no silence. You know what happens at every stage,
            what you will receive, and how we move forward together.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute left-[2.35rem] top-6 hidden h-[calc(100%-3rem)] w-px bg-gradient-to-b from-violet-400/40 via-violet-500/15 to-transparent lg:block"
          />

          <div className="space-y-6">
            {PROCESS_STEPS.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 1, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.5, delay: index * 0.06, ease: EASE }}
                className="group flex flex-col gap-5 rounded-2xl border border-white/8 bg-[#121018]/70 p-6 transition-all duration-300 hover:border-violet-400/30 hover:bg-[#16131f] sm:flex-row sm:items-center lg:gap-7"
              >
                <div className="relative z-10 flex h-16 w-16 shrink-0 flex-col items-center justify-center gap-0.5 rounded-2xl border border-white/12 bg-[#161320] transition-colors group-hover:border-violet-400/40 group-hover:bg-violet-500/15">
                  <span className="font-display text-[10px] font-semibold tracking-widest text-violet-300">
                    {step.number}
                  </span>
                  <span className="text-zinc-300 transition-colors group-hover:text-violet-200">
                    {STEP_ICONS[step.icon]}
                  </span>
                </div>

                <div className="flex-1">
                  <h3 className="font-display text-lg font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 max-w-2xl text-sm leading-6 text-zinc-400">
                    {step.description}
                  </p>
                </div>

                <div className="shrink-0 sm:max-w-[220px] sm:text-right">
                  <span className="inline-block rounded-full border border-violet-400/20 bg-violet-500/10 px-3.5 py-1.5 text-xs font-medium text-violet-200">
                    {step.deliverable}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
