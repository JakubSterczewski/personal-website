import type { ReactNode } from 'react'
import { Info } from 'lucide-react'
import type { Project } from '../../data/portfolio'

/**
 * The building blocks a project write-up composes from. Every page is free to
 * ignore them and write its own markup — these exist so that the ninety per
 * cent case (prose, a titled card, a bullet list, a figure) reads the same on
 * every project without copying class strings around.
 */

/** Props every body in `src/projects/` receives. */
export type ProjectBodyProps = { project: Project }

/** Body text. Several of these stack with the page's own spacing. */
export function Prose({ children }: { children: ReactNode }) {
  return <p className="max-w-4xl text-[15.5px] leading-relaxed text-bone-500">{children}</p>
}

/** Titled card. The default wrapper for anything that is not loose prose. */
export function Panel({
  title,
  children,
  className = '',
}: {
  title: string
  children: ReactNode
  className?: string
}) {
  return (
    <section className={`rounded-xl border border-white/8 bg-ink-850 p-6 ${className}`}>
      <h2 className="mb-5 font-mono text-[11px] tracking-[0.16em] text-bone-600 uppercase">
        {title}
      </h2>
      {children}
    </section>
  )
}

/** Bullet list with the jade markers used across the site. */
export function Notes({ items }: { items: ReactNode[] }) {
  return (
    <ul className="space-y-4">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3 text-[14.5px] leading-relaxed text-bone-500">
          <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-jade-500" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

/** Numbered sequence, for anything that happens in a fixed order. */
export function Steps({ items }: { items: ReactNode[] }) {
  return (
    <ol className="space-y-4">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3.5 text-[14.5px] leading-relaxed text-bone-500">
          <span className="mt-px grid h-5 w-5 shrink-0 place-items-center rounded border border-white/10 font-mono text-[11px] text-bone-600">
            {i + 1}
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ol>
  )
}

/** Label/value rows, for numbers and short facts that are not prose. */
export function Facts({ rows }: { rows: { label: string; value: ReactNode }[] }) {
  return (
    <dl className="divide-y divide-white/6 text-[14px]">
      {rows.map(({ label, value }) => (
        <div key={label} className="flex items-baseline justify-between gap-6 py-2.5 first:pt-0">
          <dt className="font-mono text-[12px] text-bone-600">{label}</dt>
          <dd className="text-right text-bone-300">{value}</dd>
        </div>
      ))}
    </dl>
  )
}

/** Image from /public with a caption underneath. */
export function Figure({
  src,
  alt,
  caption,
}: {
  src: string
  alt: string
  caption?: ReactNode
}) {
  return (
    <figure>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="w-full rounded-xl border border-white/8 object-cover"
      />
      {caption && (
        <figcaption className="mt-2.5 font-mono text-[11.5px] text-bone-600">{caption}</figcaption>
      )}
    </figure>
  )
}

/**
 * Monospace sketch — architecture, a request path, a directory tree. Scrolls
 * horizontally on a narrow screen rather than reflowing, since reflowed ASCII
 * is unreadable.
 */
export function Diagram({ lines, caption }: { lines: string[]; caption?: ReactNode }) {
  return (
    <figure className="relative overflow-hidden rounded-xl border border-white/8 bg-ink-900">
      <div className="bg-grid absolute inset-0 opacity-50" />
      <div className="relative overflow-x-auto p-5">
        <pre className="font-mono text-[10.5px] leading-[2] whitespace-pre text-bone-500 sm:text-[12px]">
          {lines.join('\n')}
        </pre>
      </div>
      {caption && (
        <figcaption className="relative border-t border-white/8 px-5 py-2.5 font-mono text-[11.5px] text-bone-600">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}

/** Aside for a caveat or a decision worth calling out. */
export function Callout({ children }: { children: ReactNode }) {
  return (
    <aside className="flex gap-3 rounded-xl border border-jade-600/25 bg-jade-600/[0.06] p-5 text-[14.5px] leading-relaxed text-bone-300">
      <Info size={16} className="mt-0.5 shrink-0 text-jade-400" />
      <div>{children}</div>
    </aside>
  )
}

/** Two panels side by side from `sm` up, stacked below it. */
export function Split({ children }: { children: ReactNode }) {
  return <div className="grid gap-5 sm:grid-cols-2">{children}</div>
}

/**
 * What a project page renders when it has no file of its own in
 * `src/projects/`: the overview paragraph and the highlight list straight from
 * the data record. This is what every page looked like before bodies existed,
 * and it stays the sensible default for a project that needs two sentences.
 */
export function DefaultBody({ project }: ProjectBodyProps) {
  return (
    <>
      {project.overview && <Prose>{project.overview}</Prose>}
      {project.highlights && project.highlights.length > 0 && (
        <Panel title="Engineering notes">
          <Notes items={project.highlights} />
        </Panel>
      )}
    </>
  )
}
