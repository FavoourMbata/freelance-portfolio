'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowUpRight, Sparkles } from 'lucide-react'
import GithubIcon from '@/components/icons/GithubIcon'
import LinkedinIcon from '@/components/icons/LinkedinIcon'
import FacebookIcon from '@/components/icons/FacebookIcon'
import InstagramIcon from '@/components/icons/InstagramIcon'
import { SITE } from '@/lib/portfolio'

const EASE = [0.22, 1, 0.36, 1] as const

const fadeUp = (delay = 0) => ({
  initial: { opacity: 1, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, delay, ease: EASE },
})

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden py-14 sm:py-20 lg:py-24"
    >
      {/* Subtle architectural background */}
      <div
        aria-hidden="true"
        className="luxury-grid pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[420px] w-[420px] rounded-full bg-violet-700/18 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[-10%] h-[340px] w-[340px] rounded-full bg-purple-800/12 blur-[130px]"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 md:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:px-12">
        {/* ── LEFT COLUMN ── */}
        <div>
          {/* Availability badge */}
          <motion.div {...fadeUp(0.04)} className="mb-7">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-xs font-medium text-zinc-200">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {SITE.availability}
            </div>
          </motion.div>

          {/* Eyebrow */}
          <motion.p
            {...fadeUp(0.1)}
            className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-violet-300"
          >
            {SITE.role}
          </motion.p>

          {/* Semantic H1 — Full Name */}
          <motion.h1
            {...fadeUp(0.16)}
            className="font-display mb-6 leading-[0.94] tracking-[-0.03em]"
          >
            <span className="block text-[clamp(3rem,7.2vw,5.4rem)] font-bold text-white">
              FAVOUR
            </span>
            <span className="relative block text-[clamp(3rem,7.2vw,5.4rem)] font-bold">
              <span
                aria-hidden="true"
                className="pointer-events-none select-none opacity-35 blur-2xl name-gradient absolute inset-0"
              >
                UGO
              </span>
              <span className="name-gradient relative">UGO</span>
            </span>
            <span className="block text-[clamp(3rem,7.2vw,5.4rem)] font-bold text-zinc-200">
              MBATA
            </span>
          </motion.h1>

          {/* Tagline */}
          <motion.p
            {...fadeUp(0.28)}
            className="max-w-xl font-display text-xl font-medium leading-snug text-zinc-200 sm:text-2xl"
          >
            I craft digital experiences that make{' '}
            <span className="text-violet-300">brands stand out.</span>
          </motion.p>

          {/* Value Proposition */}
          <motion.p
            {...fadeUp(0.36)}
            className="mt-4 max-w-lg text-base leading-7 text-zinc-400"
          >
            I help businesses, startups, and individuals turn unclear or outdated
            websites into modern, responsive, and easy-to-use digital platforms
            built with React and Next.js.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            {...fadeUp(0.44)}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-violet-500 hover:shadow-[0_0_28px_rgba(139,92,246,0.45)]"
            >
              Explore My Work <ArrowUpRight size={17} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/18 bg-white/[0.02] px-6 py-3.5 text-sm font-semibold text-zinc-100 transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-400/60 hover:bg-violet-500/10 hover:text-violet-200"
            >
              Let&apos;s Work Together
            </a>
          </motion.div>

          {/* Social links */}
          <motion.div
            {...fadeUp(0.52)}
            className="mt-10 flex flex-wrap items-center gap-3.5"
          >
            <a
              href={SITE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.02] text-zinc-300 transition hover:border-violet-400/50 hover:text-violet-300"
            >
              <GithubIcon size={18} />
            </a>
            <a
              href={SITE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.02] text-zinc-300 transition hover:border-violet-400/50 hover:text-violet-300"
            >
              <LinkedinIcon size={18} />
            </a>
            <a
              href={SITE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.02] text-zinc-300 transition hover:border-violet-400/50 hover:text-violet-300"
            >
              <InstagramIcon size={18} />
            </a>
            <a
              href={SITE.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.02] text-zinc-300 transition hover:border-violet-400/50 hover:text-violet-300"
            >
              <FacebookIcon size={18} />
            </a>
            <span aria-hidden="true" className="ml-1 hidden h-px w-8 bg-white/15 sm:block" />
            <span className="text-xs font-medium text-zinc-400">
              Design with purpose · Built to perform
            </span>
          </motion.div>
        </div>

        {/* ── RIGHT COLUMN — Portrait ── */}
        <motion.div
          initial={{ opacity: 1, scale: 0.98, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12, ease: EASE }}
          className="relative mx-auto w-full max-w-[360px] sm:max-w-[390px]"
        >
          {/* Ambient glow behind arch */}
          <div
            aria-hidden="true"
            className="absolute -inset-6 rounded-full bg-violet-600/20 blur-[90px]"
          />

          {/* Subtle outer rim */}
          <div className="relative rounded-t-[204px] rounded-b-3xl bg-gradient-to-b from-violet-400/35 via-white/10 to-white/5 p-[1px]">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-t-[203px] rounded-b-[23px] bg-[#14111d]">
              <Image
                src={SITE.portraitSrc}
                alt={SITE.portraitAlt}
                fill
                priority
                sizes="(max-width: 768px) 88vw, 390px"
                className="object-cover object-top"
              />
              {/* Subtle luxury bottom vignette so card blends cleanly */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#09090b]/70 via-[#09090b]/20 to-transparent"
              />
            </div>
          </div>

          {/* Refined floating accent card */}
          <motion.div
            initial={{ opacity: 1, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.35, duration: 0.5, ease: EASE }}
            className="absolute -bottom-5 left-2 flex items-center gap-3 rounded-2xl border border-white/12 bg-[#14111d]/95 px-4 py-3.5 shadow-[0_16px_40px_rgba(0,0,0,0.55)] backdrop-blur-md sm:-left-8"
          >
            <div className="rounded-xl border border-violet-400/20 bg-violet-500/15 p-2.5 text-violet-300">
              <Sparkles size={18} />
            </div>
            <div>
              <p className="font-display text-sm font-semibold text-white">
                Design meets engineering
              </p>
              <p className="mt-0.5 text-xs text-zinc-400">
                React · Next.js · TypeScript
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
