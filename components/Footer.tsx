import type { ReactNode } from 'react'
import { cacheLife } from 'next/cache'
import { ArrowUpRight, Mail, MessageCircle } from 'lucide-react'
import GithubIcon from '@/components/icons/GithubIcon'
import LinkedinIcon from '@/components/icons/LinkedinIcon'
import FacebookIcon from '@/components/icons/FacebookIcon'
import InstagramIcon from '@/components/icons/InstagramIcon'
import { NAV_LINKS, SITE } from '@/lib/portfolio'

async function getCurrentYear() {
  'use cache'
  cacheLife('max')
  return new Date().getFullYear()
}

const SOCIAL_LINKS: { icon: ReactNode; label: string; href: string }[] = [
  { icon: <GithubIcon size={18} />, label: 'GitHub', href: SITE.githubUrl },
  { icon: <LinkedinIcon size={18} />, label: 'LinkedIn', href: SITE.linkedinUrl },
  { icon: <InstagramIcon size={18} />, label: 'Instagram', href: SITE.instagramUrl },
  { icon: <FacebookIcon size={18} />, label: 'Facebook', href: SITE.facebookUrl },
  { icon: <Mail size={18} />, label: 'Email', href: `mailto:${SITE.email}` },
  { icon: <MessageCircle size={18} />, label: 'WhatsApp', href: SITE.whatsappUrl },
]

export default async function Footer() {
  const year = await getCurrentYear()

  return (
    <footer className="border-t border-white/10 bg-[#09090b]">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">
          {/* Brand */}
          <div className="max-w-sm">
            <a
              href="#home"
              className="font-display text-xl font-bold tracking-tight text-white"
            >
              {SITE.wordmark}
              <span className="text-violet-400">.</span>
            </a>
            <p className="mt-4 text-sm leading-7 text-zinc-400">
              {SITE.tagline} Modern, responsive web design and development for
              businesses, startups, and individuals.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={social.label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.02] text-zinc-300 transition-all duration-200 hover:border-violet-400/45 hover:text-violet-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-zinc-300">
              Navigation
            </p>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-zinc-400 transition-colors hover:text-violet-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct contact */}
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-zinc-300">
              Get in Touch
            </p>
            <ul className="space-y-3 text-sm text-zinc-400">
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="transition-colors hover:text-violet-300"
                >
                  {SITE.email}
                </a>
              </li>
              <li>
                <a
                  href={SITE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-violet-300"
                >
                  WhatsApp — {SITE.whatsappDisplay}
                </a>
              </li>
              <li>
                <a
                  href={SITE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-violet-300"
                >
                  LinkedIn Profile
                </a>
              </li>
              <li>
                <a
                  href={SITE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-violet-300"
                >
                  Instagram — {SITE.instagramLabel}
                </a>
              </li>
              <li>
                <a
                  href={SITE.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-violet-300"
                >
                  Facebook Profile
                </a>
              </li>
            </ul>

            <a
              href="#contact"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-violet-500 hover:shadow-[0_0_20px_rgba(139,92,246,0.4)]"
            >
              Start a project <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-center text-xs text-zinc-400 sm:flex-row">
          <span>
            © {year} {SITE.brand}. All rights reserved.
          </span>
          <span>Design with purpose. Develop with precision.</span>
        </div>
      </div>
    </footer>
  )
}
