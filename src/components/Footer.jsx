import { ArrowUp, Mail } from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'
import { PORTFOLIO_DATA } from '../data/portfolio'

/**
 * Minimal footer with copyright, quick social icons, and back-to-top link.
 */
export default function Footer() {
  const { personal } = PORTFOLIO_DATA
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-slate-800/80 bg-[#050810]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <p className="text-sm text-slate-300">
            &copy; {currentYear}{' '}
            <span className="font-semibold text-white">{personal.name}</span>. All
            rights reserved.
          </p>
          <p className="mt-1 font-mono text-xs text-slate-500">
            Built with React, Tailwind CSS &amp; Framer Motion
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={`mailto:${personal.email}`}
            aria-label="Email Richard Ruban Kumar R"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-[#0a0f1c] text-slate-400 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-[#0a0f1c] text-slate-400 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
          >
            <LinkedInIcon className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-[#0a0f1c] text-slate-400 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
          >
            <GitHubIcon className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href="#top"
            aria-label="Back to top"
            className="ml-1 inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-[#0a0f1c] px-3 py-2 font-mono text-xs text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
