'use client'

import { motion } from 'framer-motion'

interface Skill {
  name: string
  category: string
}

const skills: Skill[] = [
  { name: 'HTML', category: 'Foundation' },
  { name: 'CSS', category: 'Foundation' },
  { name: 'JavaScript', category: 'Language' },
  { name: 'TypeScript', category: 'Language' },
  { name: 'React', category: 'Framework' },
  { name: 'Next.js', category: 'Framework' },
  { name: 'Tailwind CSS', category: 'Styling' },
  { name: 'Responsive Web Design', category: 'Design' },
  { name: 'REST APIs', category: 'Integration' },
  { name: 'Git', category: 'Tools' },
  { name: 'GitHub', category: 'Tools' },
]

const categoryColour: Record<string, string> = {
  Foundation: 'bg-sky-500/10 text-sky-300 border-sky-500/20',
  Language: 'bg-amber-500/10 text-amber-300 border-amber-500/20',
  Framework: 'bg-violet-500/10 text-violet-300 border-violet-500/20',
  Styling: 'bg-pink-500/10 text-pink-300 border-pink-500/20',
  Design: 'bg-teal-500/10 text-teal-300 border-teal-500/20',
  Integration: 'bg-green-500/10 text-green-300 border-green-500/20',
  Tools: 'bg-orange-500/10 text-orange-300 border-orange-500/20',
}

export default function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden py-24 lg:py-32">
      {/* Background accent */}
      <div className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-violet-600/10 blur-[110px]" />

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
            Skills & Technologies
          </p>
          <h2 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Tools I use to{' '}
            <span className="text-violet-500">deliver results</span>
          </h2>
          <p className="mt-5 text-base leading-8 text-zinc-400">
            These are the technologies and techniques I use to build the
            services listed above. I keep my stack focused on tools that are
            modern, well-supported, and genuinely effective.
          </p>
        </motion.div>

        {/* Skill badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-wrap gap-4"
        >
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: 0.05 + i * 0.04 }}
              whileHover={{ y: -3 }}
              className={`flex cursor-default items-center gap-2.5 rounded-xl border px-5 py-3 text-sm font-medium transition-shadow duration-300 hover:shadow-[0_0_20px_rgba(139,92,246,0.15)] ${
                categoryColour[skill.category] ??
                'border-white/10 bg-white/5 text-zinc-300'
              }`}
            >
              <span>{skill.name}</span>
              <span className="rounded-full bg-black/20 px-2 py-0.5 text-xs opacity-60">
                {skill.category}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* Divider note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-12 text-sm text-zinc-600"
        >
          I am always learning. This list grows as I add new skills to my
          practice.
        </motion.p>
      </div>
    </section>
  )
}
