import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Check,
  Copy,
  Download,
  Mail,
  Send,
} from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'
import { PORTFOLIO_DATA } from '../data/portfolio'
import SectionHeading from './SectionHeading'

/**
 * Contact section featuring direct communication buttons, copyable email,
 * and a Formspree-ready form with automatic mailto: fallback.
 */
export default function Contact() {
  const { personal, contact } = PORTFOLIO_DATA

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [status, setStatus] = useState({ type: 'idle', message: '' })
  const [copied, setCopied] = useState(false)

  const hasFormspreeEndpoint =
    Boolean(contact.formspreeEndpoint) &&
    !contact.formspreeEndpoint.includes('YOUR_FORM_ID')

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      // Fallback if clipboard permissions are restricted
      window.location.href = `mailto:${personal.email}`
    }
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    const trimmedName = formData.name.trim()
    const trimmedEmail = formData.email.trim()
    const trimmedSubject = formData.subject.trim()
    const trimmedMessage = formData.message.trim()

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus({
        type: 'error',
        message: 'Please fill in your name, email address, and message.',
      })
      return
    }

    // If Formspree endpoint is still the placeholder, open a pre-filled mailto: draft
    if (!hasFormspreeEndpoint) {
      const subjectText =
        trimmedSubject || `Portfolio Inquiry from ${trimmedName}`
      const bodyText = `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`
      const mailtoHref = `mailto:${personal.email}?subject=${encodeURIComponent(
        subjectText,
      )}&body=${encodeURIComponent(bodyText)}`

      window.location.href = mailtoHref
      setStatus({
        type: 'success',
        message:
          'Opened your default email client with a pre-filled draft. (To submit directly in-page, replace the Formspree endpoint placeholder in src/data/portfolio.js.)',
      })
      return
    }

    try {
      setStatus({ type: 'submitting', message: 'Sending message...' })

      const response = await fetch(contact.formspreeEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          subject: trimmedSubject || `Portfolio Inquiry from ${trimmedName}`,
          message: trimmedMessage,
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to send form submission')
      }

      setFormData({ name: '', email: '', subject: '', message: '' })
      setStatus({
        type: 'success',
        message: 'Message sent! Thanks for reaching out — I will reply soon.',
      })
    } catch {
      setStatus({
        type: 'error',
        message: `Could not send directly right now. Please email ${personal.email} instead.`,
      })
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <SectionHeading
        id="contact-heading"
        eyebrow="08 // Contact"
        title={contact.heading}
        subtitle={contact.description}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Direct Channels Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="bento-card flex flex-col justify-between rounded-2xl p-6 sm:p-7 lg:col-span-5"
        >
          <div>
            <h3 className="text-lg font-bold text-white">Direct Channels</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              Reach out via email or connect on LinkedIn and GitHub.
            </p>

            {/* Email Box with Copy button */}
            <div className="mt-6 rounded-xl border border-slate-800 bg-[#050810]/85 p-4">
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Email
                </p>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900 px-2.5 py-1 font-mono text-xs text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-200"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-teal-400" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <a
                href={`mailto:${personal.email}`}
                className="mt-2 block break-all text-sm font-medium text-cyan-300 transition-colors hover:text-cyan-200"
              >
                {personal.email}
              </a>
            </div>

            {/* Social Action Buttons */}
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <a
                href={`mailto:${personal.email}`}
                className="inline-flex items-center justify-between rounded-xl border border-slate-800 bg-[#050810]/70 px-4 py-3 text-sm font-medium text-slate-200 transition-all hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-cyan-200"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                  Email Directly
                </span>
                <span className="font-mono text-xs text-slate-500">mailto</span>
              </a>

              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between rounded-xl border border-slate-800 bg-[#050810]/70 px-4 py-3 text-sm font-medium text-slate-200 transition-all hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-cyan-200"
              >
                <span className="inline-flex items-center gap-2.5">
                  <LinkedInIcon className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                  LinkedIn
                </span>
                <span className="font-mono text-xs text-slate-500">
                  {personal.linkedin.replace(/^https?:\/\/(www\.)?linkedin\.com/, '')}
                </span>
              </a>

              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between rounded-xl border border-slate-800 bg-[#050810]/70 px-4 py-3 text-sm font-medium text-slate-200 transition-all hover:border-teal-400/50 hover:bg-teal-400/10 hover:text-teal-200"
              >
                <span className="inline-flex items-center gap-2.5">
                  <GitHubIcon className="h-4 w-4 text-teal-400" aria-hidden="true" />
                  GitHub
                </span>
                <span className="font-mono text-xs text-slate-500">@RICHARD1328</span>
              </a>
            </div>
          </div>

          <div className="mt-6 border-t border-slate-800/80 pt-5">
            <a
              href={personal.resumeUrl}
              download="Richard_Ruban_Kumar_R_Resume.pdf"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-4 py-2.5 text-sm font-medium text-cyan-300 transition-colors hover:border-cyan-300/60 hover:bg-cyan-400/20"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </div>
        </motion.div>

        {/* Formspree-ready / mailto Contact Form */}
        <motion.form
          onSubmit={handleSubmit}
          noValidate
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.06 }}
          className="bento-card rounded-2xl p-6 sm:p-7 lg:col-span-7"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-lg font-bold text-white">Send a Message</h3>
            <span className="rounded-md border border-slate-800 bg-[#050810] px-2.5 py-1 font-mono text-[11px] text-slate-400">
              {hasFormspreeEndpoint ? 'Formspree Active' : 'Mailto + Formspree Ready'}
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-1.5 block text-xs font-medium text-slate-300"
              >
                Your Name <span className="text-cyan-400">*</span>
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Alex Morgan"
                className="w-full rounded-xl border border-slate-800 bg-[#050810]/90 px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 transition-colors focus:border-cyan-400/70 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="mb-1.5 block text-xs font-medium text-slate-300"
              >
                Email Address <span className="text-cyan-400">*</span>
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-slate-800 bg-[#050810]/90 px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 transition-colors focus:border-cyan-400/70 focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-4">
            <label
              htmlFor="contact-subject"
              className="mb-1.5 block text-xs font-medium text-slate-300"
            >
              Subject
            </label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Internship opportunity / Project collaboration"
              className="w-full rounded-xl border border-slate-800 bg-[#050810]/90 px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 transition-colors focus:border-cyan-400/70 focus:outline-none"
            />
          </div>

          <div className="mt-4">
            <label
              htmlFor="contact-message"
              className="mb-1.5 block text-xs font-medium text-slate-300"
            >
              Message <span className="text-cyan-400">*</span>
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              required
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell me a bit about your project, team, or role..."
              className="w-full resize-y rounded-xl border border-slate-800 bg-[#050810]/90 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-600 transition-colors focus:border-cyan-400/70 focus:outline-none"
            />
          </div>

          {status.type !== 'idle' && (
            <p
              role="status"
              aria-live="polite"
              className={`mt-4 rounded-xl border px-4 py-3 text-xs leading-relaxed ${
                status.type === 'error'
                  ? 'border-rose-500/40 bg-rose-500/10 text-rose-200'
                  : status.type === 'success'
                    ? 'border-teal-400/40 bg-teal-400/10 text-teal-200'
                    : 'border-cyan-400/40 bg-cyan-400/10 text-cyan-200'
              }`}
            >
              {status.message}
            </p>
          )}

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <p className="font-mono text-[11px] text-slate-500">
              {hasFormspreeEndpoint
                ? 'Submitting directly via Formspree.'
                : 'No backend needed — launches email draft until Formspree ID is set.'}
            </p>

            <button
              type="submit"
              disabled={status.type === 'submitting'}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-teal-400 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/15 transition-all hover:from-cyan-300 hover:to-teal-300 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>
                {status.type === 'submitting' ? 'Sending...' : 'Send Message'}
              </span>
            </button>
          </div>
        </motion.form>
      </div>
    </section>
  )
}
