import { motion } from 'framer-motion'
import { Award, BadgeCheck, ShieldAlert, Trophy } from 'lucide-react'
import { PORTFOLIO_DATA } from '../data/portfolio'
import SectionHeading from './SectionHeading'

/**
 * Achievements & Certifications section highlighting competition wins
 * alongside technical credentials in a bento grid.
 */
export default function Certifications() {
  const { achievements, certifications } = PORTFOLIO_DATA

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <SectionHeading
        id="certifications-heading"
        eyebrow="06 // Recognition & Credentials"
        title="Achievements & Certifications"
        subtitle="National hackathon recognition, cybersecurity competition wins, and verified technical foundations."
      />

      {/* Highlighted Achievements */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {achievements.map((achievement, idx) => {
          const isCyber = achievement.id.includes('cybersecurity')
          const Icon = isCyber ? ShieldAlert : Trophy

          return (
            <motion.article
              key={achievement.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -3 }}
              className="bento-card relative overflow-hidden rounded-2xl border-cyan-400/25 p-6 sm:p-7"
            >
              {/* Subtle top highlight strip for major wins */}
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-cyan-400 via-teal-400 to-transparent"
                aria-hidden="true"
              />

              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>

                <div className="flex items-center gap-2">
                  <span className="rounded-full border border-teal-400/35 bg-teal-400/15 px-3 py-1 font-mono text-xs font-semibold text-teal-200">
                    {achievement.highlight}
                  </span>
                  <span className="font-mono text-xs text-slate-400">
                    {achievement.date}
                  </span>
                </div>
              </div>

              <h3 className="mt-4 text-lg font-bold text-white sm:text-xl">
                {achievement.title}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                {achievement.description}
              </p>
            </motion.article>
          )
        })}
      </div>

      {/* Certifications Bento Row */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {certifications.map((cert, idx) => (
          <motion.article
            key={cert.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.1 + idx * 0.05 }}
            className="bento-card flex flex-col justify-between rounded-2xl p-5"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-cyan-300">
                  <BadgeCheck className="h-4 w-4 text-teal-400" aria-hidden="true" />
                  {cert.issuer}
                </span>
                <Award className="h-4 w-4 text-slate-600" aria-hidden="true" />
              </div>

              <h3 className="mt-3 text-base font-semibold leading-snug text-slate-100">
                {cert.title}
              </h3>
            </div>

            <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-slate-400">
              {cert.tag}
            </p>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
