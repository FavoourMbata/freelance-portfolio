'use client'

import type { ReactNode } from 'react'
import { useState, useEffect } from 'react'
import { ArrowUpRight, Mail, MessageCircle } from 'lucide-react'
import LinkedinIcon from '@/components/icons/LinkedinIcon'
import GithubIcon from '@/components/icons/GithubIcon'

const navLinks: { label: string; href: string }[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

const socialLinks: { icon: ReactNode; label: string; href: string }[] = [
  {
    icon: <GithubIcon size={18} />,
    label: 'GitHub',
    href: 'https://github.com/Favourmbata',
  },
  {
    icon: <LinkedinIcon size={18} />,
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/favour-mbata-12626a278/',
  },
  {
    icon: <Mail size={18} />,
    label: 'Email',
    href: 'mailto:favourmbata520@gmail.com',
  },
  {
    icon: <MessageCircle size={18} />,
    label: 'WhatsApp',
    href: 'https://wa.me/2348104427559',
  },
]

export default function Footer() {
  const [year, setYear] = useState(2025)

  useEffect(() => {
    setYear(new Date().getFullYear())
  }, [])

  return (
    <footer className="border-t border-white/8 bg-[#09090B]">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">

          {/* Brand */}
          <div className="max-w-xs">
            <a href="#home" className="text-xl font-bold tracking-tight">
              FAVOUR<span className="text-violet-500">.</span>
            </a>
            <p className="mt-4 text-sm leading-7 text-zinc-500">
              Designing digital experiences. Building websites that work. I help
              businesses and individuals establish a professional online presence
              through modern, purposeful web design and development.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="rounded-lg border border-white/10 p-2 text-zinc-500 transition-all duration-200 hover:border-violet-500/40 hover:text-violet-400"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Nav links */}
          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-widest text-zinc-400">
              Navigation
            </p>
            <ul className="space-y-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-zinc-500 transition-colors hover:text-violet-400"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-widest text-zinc-400">
              Get in Touch
            </p>
            <ul className="space-y-3 text-sm text-zinc-500">
              <li>
                <a
                  href="mailto:favourmbata520@gmail.com"
                  className="transition-colors hover:text-violet-400"
                >
                  favourmbata520@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/2348104427559"
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-violet-400"
                >
                  WhatsApp — +234 810 442 7559
                </a>
              </li>
              <li>
                <a
                  href="https://linkedin.com/in/favour-mbata-12626a278/"
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-violet-400"
                >
                  LinkedIn Profile
                </a>
              </li>
            </ul>

            <a
              href="#contact"
              className="mt-7 inline-flex items-center gap-2 rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:bg-violet-500 hover:shadow-[0_0_20px_rgba(139,92,246,0.4)]"
            >
              Start a project <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/8 pt-7 text-center text-xs text-zinc-600 sm:flex-row">
          <span>© {year} Favour Mbata. All rights reserved.</span>
          <span>Design with purpose. Develop with precision.</span>
        </div>
      </div>
    </footer>
  )
}
