import { motion } from 'framer-motion'
import { Calendar, Shield, Users } from 'lucide-react'
import { PORTFOLIO_DATA } from '../data/portfolio'
import SectionHeading from './SectionHeading'

/**
 * Volunteering section presenting NCC Cadet leadership & community service.
 */
export default function Volunteering() {
  const { volunteering } = PORTFOLIO_DATA

  return (
    <section
      id="volunteering"
      aria-labelledby="volunteering-heading"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <SectionHeading
        id="volunteering-heading"
        eyebrow="07 // Volunteering"
        title="Leadership & Community Service"
      />

      <motion.article
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
        className="bento-card rounded-2xl p-6 sm:p-8"
      >
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-teal-400/30 bg-teal-400/10 text-teal-300">
                <Shield className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">
                  {volunteering.role}
                </h3>
                <p className="text-sm text-cyan-300/90">
                  {volunteering.organization}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-[#050810]/90 px-3 py-1 font-mono text-xs text-slate-300">
                <Calendar className="h-3.5 w-3.5 text-teal-400" aria-hidden="true" />
                {volunteering.period}
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              {volunteering.description}
            </p>
          </div>

          <ul
            className="flex flex-col gap-2.5 md:min-w-[230px]"
            aria-label="Volunteering focus areas"
          >
            {volunteering.pillars.map((pillar) => (
              <li
                key={pillar}
                className="flex items-center gap-2.5 rounded-xl border border-slate-800/90 bg-[#050810]/85 px-3.5 py-2.5 font-mono text-xs text-slate-200"
              >
                <Users className="h-3.5 w-3.5 shrink-0 text-cyan-400" aria-hidden="true" />
                <span>{pillar}</span>
              </li>
            ))}
          </ul>
        </div>
      </motion.article>
    </section>
  )
}
