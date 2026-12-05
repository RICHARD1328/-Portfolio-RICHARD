import { MotionConfig } from 'framer-motion'
import About from './components/About'
import Certifications from './components/Certifications'
import CodingStats from './components/CodingStats'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Timeline from './components/Timeline'
import Volunteering from './components/Volunteering'

/**
 * Root single-page portfolio application.
 * Wraps the tree in Framer Motion's MotionConfig with reducedMotion="user"
 * so animations automatically respect the visitor's OS preference.
 */
export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#050810] text-slate-200">
        {/* Keyboard accessibility skip link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-cyan-400 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-950"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Timeline />
          <CodingStats />
          <Certifications />
          <Volunteering />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  )
}
