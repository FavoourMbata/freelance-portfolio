'use client'

import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { Code2, Lightbulb, Monitor, Users } from 'lucide-react'

const highlights: { icon: ReactNode; title: string; desc: string }[] = [
  {
    icon: <Monitor size={20} />,
    title: 'Modern Web Experiences',
    desc: 'I build websites that look great on every screen and perform at a high level.',
  },
  {
    icon: <Code2 size={20} />,
    title: 'Clean, Purposeful Code',
    desc: 'Every line I write has a reason. I keep codebases maintainable and straightforward.',
  },
  {
    icon: <Lightbulb size={20} />,
    title: 'Problem-First Thinking',
    desc: 'I start by understanding what a client actually needs, then build toward that outcome.',
  },
  {
    icon: <Users size={20} />,
    title: 'Client-Centred Approach',
    desc: 'I keep communication clear and make sure every project is easy to hand off and maintain.',
  },
]

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden py-24 lg:py-32">
      {/* Background accent */}
      <div className="pointer-events-none absolute -left-40 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-violet-600/10 blur-[120px]" />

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
            About Me
          </p>
          <h2 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Designing digital experiences.{' '}
            <span className="text-violet-500">Building websites that work.</span>
          </h2>
        </motion.div>

        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-5 text-base leading-8 text-zinc-400"
          >
            <p>
              I&apos;m Favour Mbata, a freelance web developer and designer
              based in Nigeria. I work with businesses, entrepreneurs, and
              individuals who want a strong, professional online presence — and
              I help them get there by building websites that are modern,
              functional, and genuinely useful to the people who visit them.
            </p>
            <p>
              My interest in web development started with a simple question: why
              do so many websites look like they were made in a hurry? I became
              fascinated by the gap between what the web could look like and
              what most people were shipping. That led me down a path of
              learning HTML, CSS, JavaScript, and eventually TypeScript, React,
              and Next.js — the tools I now use on every project.
            </p>
            <p>
              I believe a good website does more than look attractive. It needs
              to load fast, work on any device, communicate clearly, and make it
              easy for a potential customer to take the next step. That&apos;s
              what I focus on with every project I take on.
            </p>
            <p>
              When I&apos;m not building, I&apos;m usually exploring new
              techniques, refining my design eye, or figuring out how to solve
              problems more elegantly. I&apos;m always open to interesting
              projects and new working relationships.
            </p>

            <div className="pt-2">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg bg-violet-600 px-6 py-3 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:bg-violet-500 hover:shadow-[0_0_20px_rgba(139,92,246,0.4)]"
              >
                Get in touch
              </a>
            </div>
          </motion.div>

          {/* Highlights grid */}
          <div className="grid gap-5 sm:grid-cols-2">
            {highlights.map((h, i) => (
              <motion.div
                key={h.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.15 + i * 0.08 }}
                className="rounded-2xl border border-white/8 bg-[#14121A] p-6 transition-all duration-300 hover:border-violet-500/30 hover:shadow-[0_0_30px_rgba(139,92,246,0.08)]"
              >
                <div className="mb-4 inline-flex rounded-lg bg-violet-500/15 p-2.5 text-violet-400">
                  {h.icon}
                </div>
                <h3 className="mb-2 text-sm font-semibold text-white">
                  {h.title}
                </h3>
                <p className="text-sm leading-6 text-zinc-500">{h.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
