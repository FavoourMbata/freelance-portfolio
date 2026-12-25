'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  ExternalLink,
  LayoutGrid,
  MoveHorizontal,
  Pause,
  Play,
} from 'lucide-react'
import GithubIcon from '@/components/icons/GithubIcon'
import { PROJECTS, SITE, type ProjectItem } from '@/lib/portfolio'

const EASE = [0.22, 1, 0.36, 1] as const

function ProjectCard({
  project,
  className = '',
  ariaHidden = false,
}: {
  project: ProjectItem
  className?: string
  ariaHidden?: boolean
}) {
  return (
    <article
      aria-hidden={ariaHidden || undefined}
      className={`group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#121018] transition-all duration-300 hover:border-violet-400/40 hover:bg-[#16131f] hover:shadow-[0_18px_48px_rgba(139,92,246,0.14)] ${className}`}
    >
      {/* Visual frame */}
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/8 bg-[#181523]">
        {project.image ? (
          <Image
            src={project.image}
            alt={ariaHidden ? '' : project.imageAlt}
            fill
            sizes="(max-width: 768px) 86vw, (max-width: 1200px) 46vw, 410px"
            className={
              project.imageFit === 'contain'
                ? 'object-contain p-5 transition-transform duration-500 group-hover:scale-[1.03]'
                : 'object-cover object-center transition-transform duration-500 group-hover:scale-105'
            }
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-sm text-zinc-400">
            Project preview
          </div>
        )}

        <div className="absolute left-3.5 top-3.5 rounded-full border border-white/15 bg-[#09090b]/80 px-3 py-1 text-[11px] font-medium text-zinc-200 backdrop-blur-md">
          {project.category}
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-lg font-semibold leading-snug text-white">
          {project.name}
        </h3>

        <p className="mt-3 text-sm leading-6 text-zinc-400">
          {project.description}
        </p>

        {/* Tech tags */}
        <div className="mt-5 flex flex-wrap gap-2">
          {project.techs.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-violet-400/20 bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-200"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Links */}
        {(project.liveUrl || project.repoUrl) && (
          <div className="mt-auto pt-6">
            <div className="flex items-center justify-between gap-4 border-t border-white/8 pt-5">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={ariaHidden ? -1 : undefined}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-300 transition-colors hover:text-violet-200"
                >
                  Visit live site <ExternalLink size={14} />
                </a>
              )}

              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={ariaHidden ? -1 : undefined}
                  aria-label={`View ${project.name} on GitHub`}
                  className="ml-auto inline-flex items-center gap-1.5 text-xs font-medium text-zinc-300 transition-colors hover:text-violet-300"
                >
                  <GithubIcon size={16} /> Code
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </article>
  )
}

export default function Projects() {
  const [view, setView] = useState<'marquee' | 'grid'>('marquee')
  const [paused, setPaused] = useState(false)

  const renderTrackGroup = (prefix: string, ariaHidden = false) => (
    <div
      key={prefix}
      aria-hidden={ariaHidden || undefined}
      className="flex shrink-0 gap-6 pr-6"
    >
      {PROJECTS.map((project) => (
        <div
          key={`${prefix}-${project.slug}`}
          className="w-[82vw] max-w-[400px] shrink-0 sm:w-[370px] lg:w-[400px]"
        >
          <ProjectCard
            project={project}
            className="h-full"
            ariaHidden={ariaHidden}
          />
        </div>
      ))}
    </div>
  )

  return (
    <section id="projects" className="relative overflow-hidden py-20 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-72 w-[520px] -translate-x-1/2 rounded-full bg-violet-600/8 blur-[120px]"
      />

      {/* Section header */}
      <div className="relative mx-auto max-w-7xl px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 1, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.55, ease: EASE }}
          className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-violet-300">
              Selected Work
            </p>
            <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              Projects I&apos;ve{' '}
              <span className="text-violet-400">worked on</span>
            </h2>
            <p className="mt-3 text-sm leading-6 text-zinc-400">
              Hover any project to pause the showcase, or switch to grid view to
              compare them side by side.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* View toggle */}
            <div
              role="group"
              aria-label="Project layout view"
              className="inline-flex rounded-xl border border-white/10 bg-white/[0.03] p-1"
            >
              <button
                type="button"
                onClick={() => setView('marquee')}
                aria-pressed={view === 'marquee'}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  view === 'marquee'
                    ? 'bg-violet-500/20 text-violet-200'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <MoveHorizontal size={14} /> Motion
              </button>
              <button
                type="button"
                onClick={() => setView('grid')}
                aria-pressed={view === 'grid'}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  view === 'grid'
                    ? 'bg-violet-500/20 text-violet-200'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <LayoutGrid size={14} /> Grid
              </button>
            </div>

            {view === 'marquee' && (
              <button
                type="button"
                onClick={() => setPaused((prev) => !prev)}
                aria-label={paused ? 'Resume project showcase' : 'Pause project showcase'}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-zinc-200 transition hover:border-violet-400/50 hover:text-violet-200"
              >
                {paused ? <Play size={13} /> : <Pause size={13} />}
                {paused ? 'Play' : 'Pause'}
              </button>
            )}

            <a
              href={SITE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.02] px-4 py-2 text-xs font-semibold text-zinc-200 transition-all duration-200 hover:border-violet-400/50 hover:text-violet-300"
            >
              View GitHub <ArrowUpRight size={14} />
            </a>
          </div>
        </motion.div>
      </div>

      {/* Moving showcase view */}
      {view === 'marquee' ? (
        <div className="project-marquee-viewport project-marquee-mask relative mx-auto w-full max-w-[1600px] overflow-hidden py-2">
          <div
            data-paused={paused ? 'true' : 'false'}
            className="project-marquee-track"
          >
            {renderTrackGroup('primary', false)}
            {renderTrackGroup('loop', true)}
          </div>
        </div>
      ) : (
        /* Static grid view */
        <div className="relative mx-auto max-w-7xl px-6 lg:px-12">
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((project) => (
              <ProjectCard key={project.slug} project={project} className="h-full" />
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
