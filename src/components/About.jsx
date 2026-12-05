import { motion } from 'framer-motion'
import { Download, MapPin, UserCheck } from 'lucide-react'
import { PORTFOLIO_DATA } from '../data/portfolio'
import SectionHeading from './SectionHeading'

/**
 * About section featuring a profile photo placeholder (or configured image),
 * personal bio, and a 2x2 bento-style metrics card.
 */
export default function About() {
  const { personal, aboutStats } = PORTFOLIO_DATA

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <SectionHeading
        id="about-heading"
        eyebrow="01 // About"
        title="Builder at the Intersection of Web, Blockchain & AI"
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Profile Photo / Placeholder Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="bento-card flex flex-col justify-between rounded-2xl p-5 lg:col-span-4"
        >
          <div className="relative aspect-square w-full overflow-hidden rounded-xl border border-slate-800/90 bg-[#050810] lg:aspect-auto lg:min-h-[320px] lg:flex-1">
            {personal.avatarUrl ? (
              <>
                <img
                  src={personal.avatarUrl}
                  alt={personal.avatarAlt}
                  className="h-full w-full object-cover object-top"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050810]/55 via-transparent to-cyan-500/5"
                  aria-hidden="true"
                />
              </>
            ) : (
              <div
                role="img"
                aria-label={personal.avatarAlt}
                className="relative flex h-full w-full flex-col items-center justify-center bg-tech-grid p-6 text-center"
              >
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-b from-cyan-500/10 via-transparent to-teal-500/10"
                  aria-hidden="true"
                />
                <div className="relative flex h-24 w-24 items-center justify-center rounded-2xl border border-cyan-400/35 bg-[#0a0f1c] shadow-lg shadow-cyan-500/10">
                  <span className="font-display text-3xl font-bold tracking-tight text-cyan-300">
                    {personal.monogram}
                  </span>
                </div>
                <p className="relative mt-4 font-mono text-xs text-slate-300">
                  Profile Photo Placeholder
                </p>
                <p className="relative mt-1 font-mono text-[11px] text-slate-500">
                  Add public/profile.jpg
                </p>
              </div>
            )}
          </div>

          <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-800/80 pt-4 text-xs text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
              {personal.location}
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-teal-300">
              <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
              CSE &apos;28
            </span>
          </div>
        </motion.div>

        {/* Bio + Bento Stats */}
        <div className="flex flex-col gap-6 lg:col-span-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="bento-card rounded-2xl p-6 sm:p-7"
          >
            <p className="text-base leading-relaxed text-slate-300 sm:text-[17px]">
              {personal.bio}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800/80 pt-5">
              <span className="font-mono text-xs text-slate-400">
                {personal.institution}
              </span>
              <a
                href={personal.resumeUrl}
                download="Richard_Ruban_Kumar_R_Resume.pdf"
                className="inline-flex items-center gap-2 text-xs font-semibold text-cyan-300 transition-colors hover:text-cyan-200"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download Resume (PDF)</span>
              </a>
            </div>
          </motion.div>

          {/* 2x2 Bento Stats Card */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {aboutStats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: 0.08 + idx * 0.05 }}
                className="bento-card rounded-2xl p-5"
              >
                <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                  {stat.label}
                </p>
                <p
                  className={`mt-2 font-display text-2xl font-bold sm:text-3xl ${
                    stat.accent === 'teal' ? 'text-teal-300' : 'text-cyan-300'
                  }`}
                >
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-slate-400">{stat.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
