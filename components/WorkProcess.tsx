'use client'

import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import {
  CheckCircle2,
  Compass,
  Layers,
  Map,
  Rocket,
} from 'lucide-react'

const steps: { number: string; icon: ReactNode; title: string; description: string }[] = [
  {
    number: '01',
    icon: <Compass size={20} />,
    title: 'Discovery',
    description:
      'I start by listening. Before writing a single line of code, I take time to understand your business, your goals, your audience, and what success looks like for this project.',
  },
  {
    number: '02',
    icon: <Map size={20} />,
    title: 'Planning',
    description:
      'Once I understand what you need, I define the website structure, map out the pages, choose the right approach, and agree on a clear design direction before work begins.',
  },
  {
    number: '03',
    icon: <Layers size={20} />,
    title: 'Design & Development',
    description:
      "I build the website — designing the visuals and writing the code together. You'll see progress as it develops, and I keep you in the loop so the final result matches your vision.",
  },
  {
    number: '04',
    icon: <CheckCircle2 size={20} />,
    title: 'Testing',
    description:
      'Before delivery, I test the website thoroughly — checking responsiveness across all screen sizes, verifying every link and form, and reviewing load performance.',
  },
  {
    number: '05',
    icon: <Rocket size={20} />,
    title: 'Delivery',
    description:
      "Once everything is polished and working correctly, I launch the website and hand it over. You'll receive a working, well-structured project that's easy to maintain going forward.",
  },
]

export default function WorkProcess() {
  return (
    <section
      id="process"
      className="relative overflow-hidden py-24 lg:py-32"
    >
      {/* Background accent */}
      <div className="pointer-events-none absolute right-0 top-1/2 h-96 w-72 -translate-y-1/2 rounded-full bg-violet-600/8 blur-[120px]" />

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
            How I Work
          </p>
          <h2 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            My work <span className="text-violet-500">process</span>
          </h2>
          <p className="mt-5 text-base leading-8 text-zinc-400">
            Every project follows a clear process from first conversation to
            final delivery. No surprises — just consistent, professional work.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Vertical connector line — desktop */}
          <div className="absolute left-[2.6rem] top-6 hidden h-[calc(100%-3rem)] w-px bg-gradient-to-b from-violet-500/30 via-violet-500/10 to-transparent lg:block" />

          <div className="space-y-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group flex gap-6 lg:gap-8"
              >
                {/* Step number + icon */}
                <div className="relative flex shrink-0 flex-col items-center">
                  <div className="relative z-10 flex h-[5.2rem] w-[5.2rem] flex-col items-center justify-center gap-1 rounded-2xl border border-white/10 bg-[#14121A] text-center transition-all duration-300 group-hover:border-violet-500/40 group-hover:bg-violet-500/8">
                    <span className="text-[10px] font-bold tracking-widest text-violet-400">
                      {step.number}
                    </span>
                    <span className="text-zinc-400 transition-colors group-hover:text-violet-400">
                      {step.icon}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 pb-2 pt-4">
                  <h3 className="mb-2 text-lg font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="max-w-2xl text-sm leading-7 text-zinc-500">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
