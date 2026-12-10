import type { ProjectMeta } from '../data/projects'
import TechIcon, { hasTechIcon } from './TechIcon'

/**
 * Visual for a project card.
 *
 * Projects with a demo get a real frame from it. Projects with no screen worth
 * showing (infrastructure, queues, APIs) get the shape of the system instead
 * of a stock image: a vertical pipeline built from `stages`.
 */
export default function ProjectMedia({
  project,
  className = '',
}: {
  project: ProjectMeta
  className?: string
}) {
  if (project.image) {
    // On a card the frame is cropped by the card's right edge, so the shot is
    // anchored left — the whole left side of the screen stays visible.
    return (
      <div className={`relative overflow-hidden bg-ink-900 ${className}`}>
        <img
          src={project.image}
          alt=""
          loading="lazy"
          decoding="async"
          className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] object-left origin-left`}
        />
      </div>
    )
  }

  if (project.stages) {
    return (
      <div className={`relative overflow-hidden bg-ink-900 ${className}`}>
        <div className="bg-grid absolute inset-0 opacity-40" />
        <ol className="relative flex h-full flex-col justify-center gap-2 px-4 py-5">
          {/* One continuous rail; the opaque icon chips break it into segments. */}
          <span aria-hidden className="absolute top-6 bottom-6 left-7 w-px bg-white/12" />
          {project.stages.map((s) => (
            <li key={s} className="relative flex items-center gap-2.5">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md border border-white/10 bg-ink-850 text-bone-300">
                {hasTechIcon(s) ? (
                  <TechIcon name={s} size={11} />
                ) : (
                  // A conceptual step rather than a product — a plain mark reads
                  // better here than a row of identical placeholder glyphs.
                  <span className="h-1 w-1 rounded-full bg-jade-500" />
                )}
              </span>
              <span className="truncate font-mono text-[10px] tracking-tight text-bone-500">
                {s}
              </span>
            </li>
          ))}
        </ol>
      </div>
    )
  }

  return (
    <div className={`relative overflow-hidden bg-ink-900 ${className}`}>
      <div className="bg-grid absolute inset-0 opacity-40" />
      <div className="relative grid h-full place-items-center">
        <span className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 bg-ink-850 text-bone-400">
          <TechIcon name={project.stack[0]} size={18} />
        </span>
      </div>
    </div>
  )
}
