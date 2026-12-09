import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import TechIcon from './TechIcon'

/** Vertical rhythm shared by every section below the hero. */
export const SECTION_RHYTHM = 'pt-16 pb-16 lg:pt-20 lg:pb-20'

/** Section wrapper with a consistent max width and rhythm. */
export function Section({
  id,
  children,
  className = '',
  padding = 'py-24 lg:py-32',
}: {
  id?: string
  children: ReactNode
  className?: string
  /** Vertical rhythm override — the section right under the hero sits tighter. */
  padding?: string
}) {
  return (
    <section id={id} className={`scroll-mt-20 px-6 md:px-10 ${padding} ${className}`}>
      <div className="mx-auto w-full max-w-7xl">{children}</div>
    </section>
  )
}

/** Optional eyebrow + heading + optional lead paragraph. */
export function SectionHeader({
  index,
  title,
  lead,
}: {
  index?: string
  title: string
  lead?: string
}) {
  return (
    // The header rises in with the cards below it, rather than standing still
    // while they move.
    <Reveal className="mb-12 block max-w-2xl">
      {index && (
        <span className="font-mono text-xs tracking-[0.2em] text-jade-500 uppercase">{index}</span>
      )}
      <h2
        className={`text-3xl font-semibold tracking-tight text-bone-100 md:text-4xl ${
          index ? 'mt-3' : ''
        }`}
      >
        {title}
      </h2>
      {lead && <p className="mt-4 text-[15px] leading-relaxed text-bone-500">{lead}</p>}
    </Reveal>
  )
}

/** Fade + lift on scroll into view. Fires once, short distance, no bounce. */
export function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

/** Monospace tech tag with the technology's own glyph. */
export function Tag({ name }: { name: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-md border border-white/8 bg-white/[0.03] px-2 py-1 font-mono text-[11px] tracking-tight text-bone-500">
      <span className="text-bone-300">
        <TechIcon name={name} size={11} />
      </span>
      {name}
    </span>
  )
}
