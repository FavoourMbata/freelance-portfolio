'use client'

import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Briefcase,
  FileText,
  LayoutDashboard,
  RefreshCw,
  ShoppingBag,
  Wrench,
} from 'lucide-react'

interface Service {
  icon: ReactNode
  title: string
  description: string
  offers: string[]
  benefit: string
}

const services: Service[] = [
  {
    icon: <Briefcase size={22} />,
    title: 'Business Website Development',
    description:
      'A professional website is one of the most important investments a business can make. I build websites that communicate your brand clearly and make it easy for customers to find you, understand what you do, and get in touch.',
    offers: [
      'Professional company and service websites',
      'Pages that communicate your brand value',
      'Responsive layouts for all screen sizes',
      'Contact sections that convert visitors',
    ],
    benefit:
      'Help your business establish credibility online, reach more customers, and make a strong first impression.',
  },
  {
    icon: <FileText size={22} />,
    title: 'Personal Portfolio Website',
    description:
      'Whether you are a developer, creative, freelancer, or professional, a well-built portfolio website helps you stand out. I design and build portfolio sites that present your work in the best possible light.',
    offers: [
      'Personal and professional profile websites',
      'Project and work showcase sections',
      'Skills and experience presentation',
      'Social media and contact integration',
    ],
    benefit:
      'Present your work professionally, build credibility, and attract the right job opportunities or clients.',
  },
  {
    icon: <LayoutDashboard size={22} />,
    title: 'Landing Page Design & Development',
    description:
      'A focused landing page with a clear message and a strong call to action can be the difference between a visitor who leaves and one who makes an enquiry. I design landing pages built to convert.',
    offers: [
      'Modern, conversion-focused landing page design',
      'Clear content structure and messaging',
      'Call-to-action buttons and lead forms',
      'Responsive mobile-first development',
    ],
    benefit:
      'Give visitors a clear reason to take action — whether that is making an enquiry, signing up, or exploring your offer.',
  },
  {
    icon: <ShoppingBag size={22} />,
    title: 'E-commerce Website Development',
    description:
      'If you want to showcase and sell products online, I can build you an attractive online storefront. I focus on clean product presentation and easy navigation to give your customers a smooth shopping experience.',
    offers: [
      'Online store design and development',
      'Product display and browsing pages',
      'Shopping interface and product layouts',
      'Customer enquiry and order functionality',
    ],
    benefit:
      'Give your business an online storefront and make your products accessible to more customers.',
  },
  {
    icon: <RefreshCw size={22} />,
    title: 'Website Redesign & Modernisation',
    description:
      'If your current website looks outdated, is difficult to navigate, or does not work well on mobile, I can help. I redesign websites to give them a modern, professional, and user-friendly appearance.',
    offers: [
      'Visual redesign and improved layout',
      'Better navigation structure',
      'Responsive and mobile-friendly improvements',
      'Modern interface and updated user experience',
    ],
    benefit:
      'Give your existing website a more modern, professional look that reflects the quality of your business.',
  },
  {
    icon: <Wrench size={22} />,
    title: 'Website Maintenance & Updates',
    description:
      'Once your website is live, keeping it updated and working properly is important. I offer maintenance support so you can focus on running your business while I handle the small updates and fixes.',
    offers: [
      'Content updates — text, images, and copy',
      'Minor layout and style improvements',
      'Responsive and display issue corrections',
      'General frontend fixes and support',
    ],
    benefit:
      'Keep your website professional and up to date without having to manage every small change yourself.',
  },
]

export default function Services() {
  return (
    <section id="services" className="relative overflow-hidden py-24 lg:py-32">
      {/* Background accent */}
      <div className="pointer-events-none absolute -right-40 top-1/3 h-96 w-96 rounded-full bg-violet-600/10 blur-[130px]" />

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
            What I Do
          </p>
          <h2 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Services I offer{' '}
            <span className="text-violet-500">to clients</span>
          </h2>
          <p className="mt-5 text-base leading-8 text-zinc-400">
            Design with purpose. Develop with precision. Here is exactly what I
            can help you with and what you will receive.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative flex flex-col rounded-2xl border border-white/8 bg-[#14121A] p-7 transition-all duration-300 hover:border-violet-500/30 hover:shadow-[0_0_40px_rgba(139,92,246,0.1)]"
            >
              {/* Icon */}
              <div className="mb-5 inline-flex self-start rounded-xl bg-violet-500/15 p-3 text-violet-400 transition-colors duration-300 group-hover:bg-violet-500/25 group-hover:text-violet-300">
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="mb-3 text-base font-semibold text-white">
                {service.title}
              </h3>

              {/* Description */}
              <p className="mb-5 text-sm leading-7 text-zinc-500">
                {service.description}
              </p>

              {/* What I can help with */}
              <div className="mb-5">
                <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-zinc-400">
                  What I can help you with
                </p>
                <ul className="space-y-2">
                  {service.offers.map((offer) => (
                    <li
                      key={offer}
                      className="flex items-start gap-2 text-sm text-zinc-500"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-500" />
                      {offer}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Benefit */}
              <div className="mb-6 rounded-xl border border-violet-500/15 bg-violet-500/5 px-4 py-3">
                <p className="text-xs leading-6 text-zinc-400">
                  <span className="font-semibold text-violet-400">
                    Client benefit:{' '}
                  </span>
                  {service.benefit}
                </p>
              </div>

              {/* CTA */}
              <div className="mt-auto">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-400 transition-colors duration-200 hover:text-violet-300"
                >
                  Let&apos;s discuss your project{' '}
                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
