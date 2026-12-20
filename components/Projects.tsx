'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight, ExternalLink } from 'lucide-react'
import GithubIcon from '@/components/icons/GithubIcon'

interface Project {
  name: string
  description: string
  techs: string[]
  liveUrl: string
  image: string | null
  repoUrl: string | null
}

const projects: Project[] = [
  {
    name: 'Gamai — AI Learning Platform',
    description:
      'An AI-powered e-learning and tutoring platform built for schools, companies, and individual learners. Features live instruction, progress tracking, quality e-content, and hybrid tutoring for K-12, external exams, and in-demand tech skills.',
    techs: ['Next.js', 'Tailwind CSS', 'REST API'],
    liveUrl: 'https://gamai.com.ng/',
    image: '/images/gamai.jpg',
    repoUrl: null,
  },
  {
    name: 'MedFair — Telemedicine Platform',
    description:
      'A smarter telemedicine platform built for real patient care. Patients can book doctors, start instant consultations, manage appointments, and keep their entire care journey connected in one place.',
    techs: ['React', 'Tailwind CSS', 'REST API'],
    liveUrl: 'https://medfair-landing-page.vercel.app/',
    image: '/images/medfair.jpg',
    repoUrl: null,
  },
  {
    name: 'Modern Baking — Web Page',
    description:
      'A clean, modern landing page for a baking and payment services business. Built with a next-generation design approach featuring smooth interactions and a clear call-to-action structure.',
    techs: ['React', 'Tailwind CSS', 'GitHub'],
    liveUrl: 'https://modern-baking-webpage.vercel.app/',
    image: '/images/banking.png',
    repoUrl: null,
  },
]

export default function Projects() {
  return (
    <section id="projects" className="relative overflow-hidden py-24 lg:py-32">
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-96 -translate-x-1/2 rounded-full bg-violet-600/8 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-12">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
        >
          <div className="max-w-xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-violet-400">
              Portfolio
            </p>
            <h2 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Projects I&apos;ve{' '}
              <span className="text-violet-500">worked on</span>
            </h2>
          </div>
          <a
            href="https://github.com/Favourmbata"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-5 py-2.5 text-sm font-medium text-zinc-300 transition-all duration-200 hover:border-violet-500/50 hover:text-violet-400 sm:shrink-0"
          >
            View GitHub <ArrowUpRight size={16} />
          </a>
        </motion.div>

        {/* Cards */}
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <motion.article
              key={project.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.09 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/8 bg-[#14121A] transition-all duration-300 hover:border-violet-500/30 hover:shadow-[0_0_40px_rgba(139,92,246,0.1)]"
            >
              {/* Image */}
              <div className="relative h-48 w-full overflow-hidden bg-[#1e1a28]">
                {project.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={project.image}
                    alt={`${project.name} screenshot`}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3">
                    <div className="rounded-xl border border-violet-500/20 bg-violet-500/10 p-3 text-violet-400">
                      <ExternalLink size={22} />
                    </div>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-medium text-violet-400 underline underline-offset-2 transition hover:text-violet-300"
                    >
                      View live site →
                    </a>
                  </div>
                )}
              </div>

              {/* Body */}
              <div className="flex flex-1 flex-col p-6">
                <h3 className="mb-2 text-base font-semibold text-white">
                  {project.name}
                </h3>
                <p className="mb-5 text-sm leading-7 text-zinc-500">
                  {project.description}
                </p>

                {/* Tech tags */}
                <div className="mb-6 flex flex-wrap gap-2">
                  {project.techs.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-violet-500/20 bg-violet-500/8 px-3 py-1 text-xs font-medium text-violet-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="mt-auto flex items-center gap-4">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-400 transition-colors hover:text-violet-300"
                  >
                    Live site <ExternalLink size={14} />
                  </a>

                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="ml-auto text-zinc-500 transition-colors hover:text-violet-400"
                      aria-label="GitHub repository"
                    >
                      <GithubIcon size={18} />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
