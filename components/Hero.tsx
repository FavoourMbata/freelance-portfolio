'use client'

import Image from 'next/image'
import { ArrowUpRight, Sparkles } from 'lucide-react'
import LinkedinIcon from '@/components/icons/LinkedinIcon'
import GithubIcon from '@/components/icons/GithubIcon'
import { motion } from 'framer-motion'

/* Simple fade-up — no ease property so Framer uses its default */
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, delay },
})

/* Stagger container */
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05, delayChildren: 0.1 } },
}

/* Per-letter child */
const letterVariant = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
}

function AnimatedWord({ word, className }: { word: string; className?: string }) {
  return (
    <motion.span
      variants={container}
      initial="hidden"
      animate="show"
      className={`inline-flex ${className ?? ''}`}
      suppressHydrationWarning
    >
      {word.split('').map((char, i) => (
        <motion.span key={i} variants={letterVariant} suppressHydrationWarning>
          {char}
        </motion.span>
      ))}
    </motion.span>
  )
}

export default function Hero() {
  return (
    <section
      id="home"
      className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 md:grid-cols-2 lg:px-12 lg:py-28"
    >
      {/* ── LEFT COLUMN ── */}
      <div>

        {/* Availability badge */}
        <motion.div {...fadeUp(0.05)}>
          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs text-zinc-300">
            <span className="h-2 w-2 rounded-full bg-green-400 shadow-[0_0_10px_#4ade80]" />
            Available for freelance projects
          </div>
        </motion.div>

        {/* Eyebrow */}
        <motion.p
          {...fadeUp(0.1)}
          className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-violet-400"
        >
          Web Developer &amp; Designer
        </motion.p>

        {/* ── FULL NAME ── */}
        <div className="mb-7 leading-none tracking-tight">

          {/* FAVOUR */}
          <div className="text-[clamp(2.8rem,7.5vw,5.8rem)] font-extrabold text-white">
            <AnimatedWord word="FAVOUR" />
          </div>

          {/* UGO — shimmer gradient */}
          <div className="relative text-[clamp(2.8rem,7.5vw,5.8rem)] font-extrabold">
            {/* Blurred glow behind */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 select-none opacity-50"
              style={{
                fontSize: 'inherit',
                fontWeight: 'inherit',
                background: 'linear-gradient(90deg,#8B5CF6,#9B70FF,#c084fc)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                filter: 'blur(18px)',
              }}
            >
              UGO
            </span>

            {/* Letter-by-letter animated base */}
            <AnimatedWord word="UGO" className="relative" />

            {/* Shimmer overlay */}
            <span
              aria-hidden="true"
              className="name-gradient pointer-events-none absolute inset-0 select-none"
              style={{ fontSize: 'inherit', fontWeight: 'inherit' }}
            >
              UGO
            </span>
          </div>

          {/* MBATA */}
          <div className="text-[clamp(2.8rem,7.5vw,5.8rem)] font-extrabold text-white/85">
            <AnimatedWord word="MBATA" />
          </div>
        </div>

        {/* Shimmer keyframe */}
        <style>{`
          .name-gradient {
            background: linear-gradient(
              90deg,
              #8B5CF6 0%, #9B70FF 35%, #c084fc 60%, #8B5CF6 100%
            );
            background-size: 200% auto;
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            animation: nameShimmer 3s linear infinite;
          }
          @keyframes nameShimmer {
            0%   { background-position: 0% center; }
            100% { background-position: 200% center; }
          }
        `}</style>

        {/* Tagline */}
        <motion.h1
          {...fadeUp(0.5)}
          className="text-xl font-semibold leading-snug text-zinc-300 sm:text-2xl"
        >
          I craft digital experiences that make{' '}
          <span className="text-violet-400">brands stand out.</span>
        </motion.h1>

        {/* Description */}
        <motion.p
          {...fadeUp(0.6)}
          className="mt-5 max-w-xl text-base leading-8 text-zinc-500"
        >
          Freelance web developer and designer — building modern, functional
          and engaging websites for businesses, startups, and individuals.
        </motion.p>

        {/* CTA buttons */}
        <motion.div {...fadeUp(0.68)} className="mt-9 flex flex-wrap gap-4">
          <a
            href="#projects"
            className="flex items-center gap-2 rounded-lg bg-violet-600 px-6 py-3.5 text-sm font-semibold transition-all duration-200 hover:-translate-y-1 hover:bg-violet-500 hover:shadow-[0_0_28px_rgba(139,92,246,0.5)]"
          >
            Explore My Work <ArrowUpRight size={17} />
          </a>
          <a
            href="#contact"
            className="flex items-center gap-2 rounded-lg border border-white/20 px-6 py-3.5 text-sm font-semibold transition-all duration-200 hover:border-violet-500 hover:text-violet-400"
          >
            Let&apos;s Work Together
          </a>
        </motion.div>

        {/* Social links */}
        <motion.div {...fadeUp(0.76)} className="mt-12 flex items-center gap-6">
          <a
            href="https://github.com/Favourmbata"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-zinc-400 transition hover:text-violet-400"
          >
            <GithubIcon size={20} />
          </a>
          <a
            href="https://linkedin.com/in/favour-mbata-12626a278/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-zinc-400 transition hover:text-violet-400"
          >
            <LinkedinIcon size={20} />
          </a>
          <span className="h-px w-8 bg-white/10" />
          <span className="text-xs text-zinc-600">
            Building with creativity &amp; purpose.
          </span>
        </motion.div>

      </div>

      {/* ── RIGHT COLUMN — Portrait ── */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.25 }}
        className="relative mx-auto w-full max-w-sm"
      >
        {/* Glow */}
        <div className="absolute inset-10 rounded-full bg-violet-600/25 blur-[90px]" />

        {/* Frame */}
        <div className="relative h-[460px] overflow-hidden rounded-t-[200px] rounded-b-2xl border border-violet-400/20 bg-[#17131f] sm:h-[520px]">
          <Image
            src="/images/my-picture.jpg"
            alt="FavourUgo Mbata — Web Developer and Designer"
            fill
            priority
            sizes="(max-width: 768px) 90vw, 40vw"
            className="object-cover object-top"
            onError={() => {}}
          />
        </div>

        {/* Floating card */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          className="absolute -bottom-6 -left-4 flex items-center gap-3 rounded-xl border border-white/10 bg-[#18151f] p-4 shadow-2xl sm:-left-10"
        >
          <div className="rounded-lg bg-violet-500/15 p-2.5 text-violet-400">
            <Sparkles size={22} />
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Creative minds.</p>
            <p className="mt-0.5 text-xs text-zinc-400">
              Meaningful digital experiences.
            </p>
          </div>
        </motion.div>
      </motion.div>

    </section>
  )
}
