import { motion } from 'framer-motion'
import { Briefcase, Calendar, GraduationCap } from 'lucide-react'
import { PORTFOLIO_DATA } from '../data/portfolio'
import SectionHeading from './SectionHeading'

/**
 * Vertical timeline displaying internships and undergraduate education.
 */
export default function Timeline() {
  const { timeline } = PORTFOLIO_DATA

  return (
    <section
      id="timeline"
      aria-labelledby="timeline-heading"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <SectionHeading
        id="timeline-heading"
        eyebrow="04 // Experience & Education"
        title="Journey & Industry Exposure"
        subtitle="Hands-on engineering and product internships paired with my Computer Science degree."
      />

      <div className="relative pl-6 sm:pl-9">
        {/* Vertical glowing rail */}
        <div
          className="absolute bottom-2 left-2.5 top-2 w-px bg-gradient-to-b from-cyan-400/70 via-teal-400/40 to-slate-800 sm:left-3.5"
          aria-hidden="true"
        />

        <div className="space-y-6">
          {timeline.map((item, idx) => {
            const isEducation = item.type === 'education'
            const Icon = isEducation ? GraduationCap : Briefcase

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="relative"
              >
                {/* Timeline node marker */}
                <span
                  className={`absolute -left-[25px] top-6 flex h-7 w-7 items-center justify-center rounded-full border sm:-left-[35px] sm:h-8 sm:w-8 ${
                    isEducation
                      ? 'border-teal-400/50 bg-[#050810] text-teal-300'
                      : 'border-cyan-400/50 bg-[#050810] text-cyan-300'
                  }`}
                  aria-hidden="true"
                >
                  <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </span>

                <div className="bento-card rounded-2xl p-6 sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span
                          className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider ${
                            isEducation
                              ? 'border-teal-400/30 bg-teal-400/10 text-teal-300'
                              : 'border-cyan-400/30 bg-cyan-400/10 text-cyan-300'
                          }`}
                        >
                          {item.badge}
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
                          <Calendar className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                          {item.period}
                        </span>
                      </div>

                      <h3 className="mt-3 text-lg font-bold text-white sm:text-xl">
                        {item.role}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-cyan-300/90">
                        {item.organization}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                    {item.description}
                  </p>

                  {item.highlights?.length > 0 && (
                    <ul
                      className="mt-4 flex flex-wrap gap-2"
                      aria-label={`${item.role} focus areas`}
                    >
                      {item.highlights.map((tag) => (
                        <li key={tag}>
                          <span className="inline-block rounded-md border border-slate-800 bg-[#050810]/80 px-2.5 py-1 font-mono text-xs text-slate-300">
                            {tag}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
