import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Lock, X } from 'lucide-react'
import { CATEGORY_LABEL, type Project } from '../data/portfolio'
import { availability, youtubeId } from './links'
import ProjectMedia from './ProjectMedia'
import { Tag } from './primitives'

export default function ProjectModal({
  project,
  onClose,
}: {
  project: Project | null
  onClose: () => void
}) {
  // Escape to close, and keep the page behind from scrolling.
  useEffect(() => {
    if (!project) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [project, onClose])

  const video = project?.links.youtube ? youtubeId(project.links.youtube) : null

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto overscroll-contain p-4 sm:p-6 md:p-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
        >
          <div className="fixed inset-0 bg-ink-950/85 backdrop-blur-sm" />

          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: 24, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.99 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative my-auto w-full max-w-3xl overflow-hidden rounded-xl border border-white/10 bg-ink-900 shadow-2xl shadow-black/60"
          >
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute top-4 right-4 z-10 grid h-9 w-9 place-items-center rounded-md border border-white/10 bg-ink-950/70 text-bone-300 backdrop-blur transition-colors hover:bg-ink-800 hover:text-bone-100"
            >
              <X size={16} />
            </button>

            {/* Media: an embedded player when there is a demo, otherwise the card visual. */}
            {video ? (
              <div className="aspect-video w-full bg-black">
                <iframe
                  className="h-full w-full"
                  src={`https://www.youtube-nocookie.com/embed/${video}?rel=0`}
                  title={`${project.title} — demo`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : (
              <ProjectMedia project={project} variant="wide" className="aspect-video w-full" />
            )}

            <div className="scroll-slim max-h-[60vh] overflow-y-auto p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="font-mono text-[11px] tracking-[0.16em] text-bone-600 uppercase">
                  {CATEGORY_LABEL[project.category]}
                </span>
                {project.period && (
                  <span className="font-mono text-[11px] text-bone-600">· {project.period}</span>
                )}
                {project.context && (
                  <span className="rounded border border-white/10 px-1.5 py-0.5 font-mono text-[10px] tracking-wide text-bone-500 uppercase">
                    {project.context}
                  </span>
                )}
                {project.status === 'in-progress' && (
                  <span className="font-mono text-[11px] text-jade-400">In progress</span>
                )}
              </div>

              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-bone-100 sm:text-3xl">
                {project.title}
              </h2>

              <p className="mt-4 text-[15px] leading-relaxed text-bone-300">{project.overview}</p>

              <h3 className="mt-8 font-mono text-[11px] tracking-[0.16em] text-bone-600 uppercase">
                What it does under the hood
              </h3>
              <ul className="mt-4 space-y-3">
                {project.highlights.map((h) => (
                  <li key={h} className="flex gap-3 text-[14px] leading-relaxed text-bone-500">
                    <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-jade-500" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <h3 className="mt-8 font-mono text-[11px] tracking-[0.16em] text-bone-600 uppercase">
                Stack
              </h3>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.stack.map((s) => (
                  <Tag key={s} name={s} />
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-2 border-t border-white/8 pt-6">
                {availability(project).map(({ key, label, icon: Icon, href }) =>
                  href ? (
                    <a
                      key={key}
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-md border border-white/12 bg-white/[0.04] px-3.5 py-2 text-[13px] font-medium text-bone-100 transition-colors hover:border-white/22 hover:bg-white/[0.08]"
                    >
                      <Icon size={14} />
                      {label}
                    </a>
                  ) : null,
                )}
                {!project.links.github && project.privateSource && (
                  <span className="inline-flex items-center gap-2 rounded-md border border-white/8 px-3.5 py-2 text-[13px] text-bone-600">
                    <Lock size={13} />
                    {project.context === 'Commission' || project.context === 'Commercial'
                      ? 'Source belongs to the client'
                      : 'Source kept private'}
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
