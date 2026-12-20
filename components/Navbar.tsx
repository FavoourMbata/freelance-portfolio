'use client'

import { useState, useEffect } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import LinkedinIcon from '@/components/icons/LinkedinIcon'
import GithubIcon from '@/components/icons/GithubIcon'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <>
      <nav
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? 'border-b border-white/10 bg-[#09090b]/90 backdrop-blur-xl'
            : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-12">
          {/* Logo */}
          <a href="#home" className="text-xl font-bold tracking-tight">
            FAVOUR<span className="text-violet-500">.</span>
          </a>

          {/* Desktop links */}
          <div className="hidden items-center gap-8 text-sm text-zinc-400 md:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="transition-colors duration-200 hover:text-violet-400"
              >
                {l.label}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <a
            href="#contact"
            className="hidden items-center gap-2 rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:bg-violet-500 hover:shadow-[0_0_20px_rgba(139,92,246,0.4)] md:flex"
          >
            Let&apos;s Talk <ArrowUpRight size={16} />
          </a>

          {/* Mobile burger */}
          <button
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="rounded-md p-2 text-zinc-300 transition hover:text-violet-400 md:hidden"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setMenuOpen(false)}
          />
          {/* Panel */}
          <div className="absolute right-0 top-0 h-full w-72 border-l border-white/10 bg-[#14121A] p-8">
            <div className="mb-10 flex items-center justify-between">
              <span className="text-lg font-bold">
                FAVOUR<span className="text-violet-500">.</span>
              </span>
              <button
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="text-zinc-400 hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex flex-col gap-6">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-base text-zinc-300 transition hover:text-violet-400"
                >
                  {l.label}
                </a>
              ))}
            </div>

            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-10 flex items-center justify-center gap-2 rounded-lg bg-violet-600 px-5 py-3 text-sm font-semibold transition hover:bg-violet-500"
            >
              Let&apos;s Talk <ArrowUpRight size={16} />
            </a>

            <div className="mt-10 flex items-center gap-5 text-zinc-500">
              <a
                href="https://github.com/Favourmbata"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="transition hover:text-violet-400"
              >
                <GithubIcon size={18} />
              </a>
              <a
                href="https://linkedin.com/in/favour-mbata-12626a278/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="transition hover:text-violet-400"
              >
                <LinkedinIcon size={18} />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
