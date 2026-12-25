import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Services from '@/components/Services'
import Projects from '@/components/Projects'
import Skills from '@/components/Skills'
import WorkProcess from '@/components/WorkProcess'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import { SITE } from '@/lib/portfolio'

export default function Home() {
  return (
    <div className="min-h-screen bg-[#09090b] text-[#f5f3f7]">
      <Navbar />

      <main id="main-content">
        <Hero />

        {/* Subtle editorial divider strip */}
        <div className="border-y border-white/8 bg-white/[0.015]">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4 text-[11px] font-medium uppercase tracking-[0.22em] text-zinc-400 lg:px-12">
            <span>Based in {SITE.location}</span>
            <span className="text-zinc-300">Web Design · Web Development</span>
            <a
              href="#about"
              className="transition-colors hover:text-violet-300"
            >
              Scroll to explore ↓
            </a>
          </div>
        </div>

        <About />
        <Services />
        <Projects />
        <Skills />
        <WorkProcess />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}
