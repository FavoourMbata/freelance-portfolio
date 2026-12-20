import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Services from '@/components/Services'
import Projects from '@/components/Projects'
import Skills from '@/components/Skills'
import WorkProcess from '@/components/WorkProcess'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-[#09090B] text-white">
      <Navbar />

      <Hero />

      {/* Scroll-to-explore strip */}
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5 border-t border-white/10 px-6 py-7 text-center text-[10px] tracking-[0.2em] text-zinc-600 lg:px-12">
        <span>BASED IN NIGERIA</span>
        <span>WEB DEVELOPMENT · WEB DESIGN</span>
        <span>SCROLL TO EXPLORE ↓</span>
      </div>

      <About />
      <Services />
      <Projects />
      <Skills />
      <WorkProcess />
      <Contact />
      <Footer />
    </main>
  )
}
