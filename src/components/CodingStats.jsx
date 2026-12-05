import { motion } from 'framer-motion'
import { ArrowUpRight, Code, Flame, Star, Trophy } from 'lucide-react'
import { PORTFOLIO_DATA } from '../data/portfolio'
import SectionHeading from './SectionHeading'

/**
 * Competitive programming stats cards for LeetCode and CodeChef.
 */
export default function CodingStats() {
  const { codingProfiles } = PORTFOLIO_DATA

  return (
    <section
      id="coding"
      aria-labelledby="coding-heading"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <SectionHeading
        id="coding-heading"
        eyebrow="05 // Competitive Programming"
        title="Algorithmic Problem Solving"
        subtitle="Consistent contest participation and data-structure practice across competitive platforms."
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {codingProfiles.map((profile, idx) => {
          const isLeetCode = profile.id === 'leetcode'
          return (
            <motion.article
              key={profile.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -3 }}
              className="bento-card flex flex-col justify-between rounded-2xl p-6 sm:p-7"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl border ${
                        isLeetCode
                          ? 'border-cyan-400/30 bg-cyan-400/10 text-cyan-300'
                          : 'border-teal-400/30 bg-teal-400/10 text-teal-300'
                      }`}
                    >
                      {isLeetCode ? (
                        <Code className="h-5 w-5" aria-hidden="true" />
                      ) : (
                        <Trophy className="h-5 w-5" aria-hidden="true" />
                      )}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">
                        {profile.platform}
                      </h3>
                      <p className="font-mono text-xs text-slate-400">
                        Username: <span className="text-slate-200">{profile.username}</span>
                      </p>
                    </div>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 font-mono text-xs ${
                      isLeetCode
                        ? 'border-cyan-400/25 bg-cyan-400/10 text-cyan-300'
                        : 'border-teal-400/25 bg-teal-400/10 text-teal-300'
                    }`}
                  >
                    {isLeetCode ? (
                      <Flame className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Star className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    {profile.badge}
                  </span>
                </div>

                {/* Rating & Solved Grid */}
                <div className="mt-6 grid grid-cols-2 gap-4">
                  <div className="rounded-xl border border-slate-800/90 bg-[#050810]/85 p-4">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      Max Rating
                    </p>
                    <p
                      className={`mt-1.5 font-display text-2xl font-bold sm:text-3xl ${
                        isLeetCode ? 'text-cyan-300' : 'text-teal-300'
                      }`}
                    >
                      {profile.maxRating}
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-800/90 bg-[#050810]/85 p-4">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      Problems Solved
                    </p>
                    <p className="mt-1.5 font-display text-2xl font-bold text-slate-100 sm:text-3xl">
                      {profile.solved}
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-sm text-slate-400">{profile.summary}</p>
              </div>

              <div className="mt-6 border-t border-slate-800/80 pt-5">
                {profile.profileUrl ? (
                  <a
                    href={profile.profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/80 px-4 py-2 text-xs font-medium text-slate-100 transition-all hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-cyan-200"
                  >
                    <span>View {profile.platform} Profile</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <div className="group relative inline-flex">
                    <button
                      type="button"
                      aria-disabled="true"
                      onClick={(event) => event.preventDefault()}
                      title="Profile link coming soon"
                      aria-label={`View ${profile.platform} Profile — Coming soon`}
                      className="inline-flex cursor-not-allowed items-center gap-2 rounded-xl border border-slate-800 bg-[#050810]/70 px-4 py-2 text-xs font-medium text-slate-500 opacity-80 transition-colors hover:border-slate-700 focus-visible:border-cyan-400/50"
                    >
                      <span>View {profile.platform} Profile</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <span
                      role="tooltip"
                      className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1 font-mono text-[11px] text-cyan-300 opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100 group-focus-within:opacity-100"
                    >
                      Coming soon
                    </span>
                  </div>
                )}
              </div>
            </motion.article>
          )
        })}
      </div>
    </section>
  )
}
