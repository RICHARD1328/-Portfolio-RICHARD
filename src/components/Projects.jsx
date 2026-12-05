import { motion } from 'framer-motion'
import { ArrowUpRight, FolderGit2, Sparkles } from 'lucide-react'
import { GitHubIcon } from './BrandIcons'
import { PORTFOLIO_DATA } from '../data/portfolio'
import SectionHeading from './SectionHeading'

/**
 * Renders either an active external link button or an accessible disabled button
 * with a "Coming soon" tooltip when a project URL has not been added yet.
 */
function ProjectActionButton({ url, label, icon: Icon }) {
  if (url) {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700/80 bg-slate-900/80 px-3.5 py-2 text-xs font-medium text-slate-200 transition-all hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-cyan-200"
      >
        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{label}</span>
      </a>
    )
  }

  return (
    <div className="group relative inline-flex">
      <button
        type="button"
        aria-disabled="true"
        onClick={(event) => event.preventDefault()}
        title="Coming soon"
        aria-label={`${label} — Coming soon`}
        className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-xl border border-slate-800 bg-[#050810]/70 px-3.5 py-2 text-xs font-medium text-slate-500 opacity-75 transition-colors hover:border-slate-700 focus-visible:border-cyan-400/50"
      >
        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{label}</span>
      </button>

      {/* Hover & keyboard-focus tooltip */}
      <span
        role="tooltip"
        className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1 font-mono text-[11px] text-cyan-300 opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100 group-focus-within:opacity-100"
      >
        Coming soon
      </span>
    </div>
  )
}

/**
 * Featured projects bento grid with tech stack pills and repository/demo links.
 */
export default function Projects() {
  const { projects } = PORTFOLIO_DATA

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <SectionHeading
        id="projects-heading"
        eyebrow="03 // Projects"
        title="Selected Engineering Builds"
        subtitle="Practical software spanning decentralized energy trading, multimodal AI communication, and industrial data standardization."
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {projects.map((project, idx) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: idx * 0.06 }}
            whileHover={{ y: -3 }}
            className={`bento-card flex flex-col justify-between rounded-2xl p-6 sm:p-7 ${
              project.featured ? 'lg:col-span-2' : ''
            }`}
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-cyan-300">
                  {project.featured ? (
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                  ) : (
                    <FolderGit2 className="h-3 w-3" aria-hidden="true" />
                  )}
                  {project.category}
                </span>

                <span className="font-mono text-xs text-slate-500">
                  0{idx + 1}
                </span>
              </div>

              <h3 className="mt-4 text-xl font-bold text-white sm:text-2xl">
                {project.title}
              </h3>

              <p
                className={`mt-3 text-sm leading-relaxed text-slate-300 sm:text-base ${
                  project.featured ? 'max-w-3xl' : ''
                }`}
              >
                {project.description}
              </p>
            </div>

            <div className="mt-6">
              <ul
                className="flex flex-wrap gap-2"
                aria-label={`${project.title} technologies`}
              >
                {project.tech.map((item) => (
                  <li key={item}>
                    <span className="inline-block rounded-md border border-slate-800 bg-[#050810]/85 px-2.5 py-1 font-mono text-xs text-teal-300">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-800/80 pt-5">
                <ProjectActionButton
                  url={project.githubUrl}
                  label="GitHub"
                  icon={GitHubIcon}
                />
                <ProjectActionButton
                  url={project.liveUrl}
                  label="Live Demo"
                  icon={ArrowUpRight}
                />
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
