import { motion } from 'framer-motion'

/**
 * Reusable animated section heading with a monospace index eyebrow,
 * display heading, subtle gradient rule, and optional subtitle.
 */
export default function SectionHeading({
  id,
  eyebrow,
  title,
  subtitle,
  align = 'left',
}) {
  const isCentered = align === 'center'

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-10 sm:mb-12 ${isCentered ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl'}`}
    >
      {eyebrow && (
        <p className="mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-cyan-400">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" aria-hidden="true" />
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className="text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl"
      >
        {title}
      </h2>
      <div
        className={`mt-4 h-0.5 w-16 rounded-full bg-gradient-to-r from-cyan-400 to-teal-400 ${
          isCentered ? 'mx-auto' : ''
        }`}
        aria-hidden="true"
      />
      {subtitle && (
        <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
