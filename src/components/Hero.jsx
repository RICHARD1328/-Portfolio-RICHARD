import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  Download,
  Mail,
  Terminal,
} from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'
import { PORTFOLIO_DATA } from '../data/portfolio'

/**
 * Hero section featuring name, rotating typing role effect, tagline,
 * primary CTAs, social links, and an animated cyan grid backdrop.
 */
export default function Hero() {
  const { personal } = PORTFOLIO_DATA
  const shouldReduceMotion = useReducedMotion()

  const [roleIndex, setRoleIndex] = useState(0)
  const [displayedText, setDisplayedText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  // Rotating typewriter cycle across the configured role titles
  useEffect(() => {
    if (shouldReduceMotion) {
      return undefined
    }

    const currentRole = personal.roles[roleIndex]
    const typingSpeed = isDeleting ? 38 : 68
    const pauseBeforeDelete = 1600
    const pauseBeforeNext = 320

    let timeoutId

    if (!isDeleting && displayedText === currentRole) {
      timeoutId = setTimeout(() => setIsDeleting(true), pauseBeforeDelete)
    } else if (isDeleting && displayedText === '') {
      timeoutId = setTimeout(() => {
        setIsDeleting(false)
        setRoleIndex((prev) => (prev + 1) % personal.roles.length)
      }, pauseBeforeNext)
    } else {
      timeoutId = setTimeout(() => {
        const nextLength = isDeleting
          ? displayedText.length - 1
          : displayedText.length + 1
        setDisplayedText(currentRole.slice(0, nextLength))
      }, typingSpeed)
    }

    return () => clearTimeout(timeoutId)
  }, [displayedText, isDeleting, roleIndex, personal.roles, shouldReduceMotion])

  const socialLinks = [
    {
      label: 'Email Richard Ruban Kumar R',
      href: `mailto:${personal.email}`,
      icon: Mail,
    },
    {
      label: 'LinkedIn Profile',
      href: personal.linkedin,
      icon: LinkedInIcon,
      external: true,
    },
    {
      label: 'GitHub Profile',
      href: personal.github,
      icon: GitHubIcon,
      external: true,
    },
  ]

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden border-b border-slate-800/60"
    >
      {/* Subtle tech grid & radial cyan ambient glow */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-tech-grid opacity-70"
        style={{
          maskImage:
            'radial-gradient(ellipse 85% 75% at 50% 35%, black 35%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 85% 75% at 50% 35%, black 35%, transparent 100%)',
        }}
        aria-hidden="true"
      />
      <motion.div
        aria-hidden="true"
        animate={
          shouldReduceMotion
            ? undefined
            : { opacity: [0.35, 0.55, 0.35], scale: [1, 1.04, 1] }
        }
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-28 left-1/2 -z-10 h-96 w-[38rem] -translate-x-1/2 rounded-full bg-gradient-to-tr from-cyan-500/20 via-teal-500/15 to-transparent blur-3xl"
      />

      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          {/* Context pill */}
          <div className="mb-6 inline-flex max-w-full items-center gap-2 rounded-full border border-cyan-400/25 bg-[#0a0f1c]/90 px-3.5 py-1.5 font-mono text-[11px] text-cyan-300 shadow-sm sm:text-xs">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              {!shouldReduceMotion && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-70" />
              )}
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
            </span>
            <span>{personal.degreeSummary}</span>
          </div>

          {/* Primary Heading */}
          <h1
            id="hero-heading"
            className="text-[2rem] leading-[1.15] font-bold tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            {personal.name}
          </h1>

          {/* Rotating role typing line (screen readers receive the full static role list) */}
          <div className="mt-5 flex min-h-[2.25rem] items-center gap-2.5 font-mono text-base sm:text-xl">
            <Terminal className="h-4 w-4 shrink-0 text-teal-400 sm:h-5 sm:w-5" aria-hidden="true" />
            <span className="sr-only">{personal.roles.join(' | ')}</span>
            {shouldReduceMotion ? (
              <p className="text-cyan-300">{personal.roles.join(' | ')}</p>
            ) : (
              <p aria-hidden="true" className="text-cyan-300">
                <span>{displayedText}</span>
                <span className="animate-cursor ml-0.5 inline-block h-5 w-0.5 align-middle bg-cyan-400 sm:h-6" />
              </p>
            )}
          </div>

          {/* Tagline */}
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {personal.tagline}
          </p>

          {/* Primary Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-teal-400 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition-all hover:-translate-y-0.5 hover:from-cyan-300 hover:to-teal-300"
            >
              <span>View Projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/70 px-5 py-3 text-sm font-medium text-slate-100 transition-all hover:-translate-y-0.5 hover:border-cyan-400/50 hover:text-cyan-200"
            >
              <span>Contact Me</span>
            </a>

            <a
              href={personal.resumeUrl}
              download="Richard_Ruban_Kumar_R_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-[#0a0f1c]/80 px-4 py-3 text-sm font-medium text-slate-300 transition-all hover:-translate-y-0.5 hover:border-teal-400/45 hover:text-teal-200"
            >
              <Download className="h-4 w-4 text-teal-400" aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </div>

          {/* Social Links */}
          <div className="mt-9 flex items-center gap-3">
            <span className="font-mono text-xs uppercase tracking-widest text-slate-500">
              Connect
            </span>
            <span className="h-px w-8 bg-slate-800" aria-hidden="true" />
            <div className="flex items-center gap-2.5">
              {socialLinks.map((item) => {
                const Icon = item.icon
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    aria-label={item.label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-[#0a0f1c] text-slate-300 transition-all hover:-translate-y-0.5 hover:border-cyan-400/50 hover:text-cyan-300"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                )
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
