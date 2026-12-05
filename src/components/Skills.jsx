import { motion } from 'framer-motion'
import { Code2, Cpu, Layers, ShieldCheck } from 'lucide-react'
import { PORTFOLIO_DATA } from '../data/portfolio'
import SectionHeading from './SectionHeading'

const CATEGORY_ICONS = {
  Languages: Code2,
  'Frontend / Backend': Layers,
  'Blockchain & AI': Cpu,
  Concepts: ShieldCheck,
}

/**
 * Technical skills section organized into four categorized bento cards
 * with interactive tag hover states.
 */
export default function Skills() {
  const { skillGroups } = PORTFOLIO_DATA

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <SectionHeading
        id="skills-heading"
        eyebrow="02 // Skills"
        title="Core Stack & Engineering Capabilities"
        subtitle="Technologies and architectural concepts I use across full-stack, decentralized, and AI-driven builds."
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {skillGroups.map((group, idx) => {
          const Icon = CATEGORY_ICONS[group.category] || Code2
          return (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="bento-card rounded-2xl p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold text-slate-100">
                    {group.category}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    {group.description}
                  </p>
                </div>
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
              </div>

              <ul className="mt-5 flex flex-wrap gap-2.5" aria-label={group.category}>
                {group.items.map((skill) => (
                  <li key={skill}>
                    <span className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-[#050810]/80 px-3 py-1.5 font-mono text-xs text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/45 hover:bg-cyan-400/10 hover:text-cyan-200">
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-teal-400"
                        aria-hidden="true"
                      />
                      {skill}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
