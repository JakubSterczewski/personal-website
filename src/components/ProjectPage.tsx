import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, Lock, X } from 'lucide-react'
import { projects, type Project } from '../data/portfolio'
import { formatPeriod } from '../lib/period'
import { Link, useDocumentMeta } from '../router'
import { availability, youtubeId } from './links'
import ProjectMedia from './ProjectMedia'
import { Tag } from './primitives'
import TechIcon from './TechIcon'

function Panel({
  title,
  children,
  className = '',
}: {
  title: string
  children: React.ReactNode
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

/**
 * Full-size view of one gallery still. Closes on Escape, on the backdrop and
 * on the button; arrow keys step through the rest of the gallery.
 */
function Lightbox({
  images,
  index,
  title,
  onClose,
  onStep,
}: {
  images: string[]
  index: number
  title: string
  onClose: () => void
  onStep: (delta: number) => void
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onStep(1)
      if (e.key === 'ArrowLeft') onStep(-1)
    }
    window.addEventListener('keydown', onKey)
    // The page behind must not scroll while the overlay is up.
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = overflow
    }
  }, [onClose, onStep])

  // No backdrop blur here: blurring a full-screen layer over a playing video
  // iframe is what made opening a shot stutter.
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${title} — screenshot ${index + 1} of ${images.length}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink-950/96 p-3 sm:p-6"
    >
      <button
        onClick={onClose}
        aria-label="Close"
        className="absolute top-4 right-4 grid h-10 w-10 place-items-center rounded-lg border border-white/10 bg-ink-900/80 text-bone-300 transition-colors hover:border-white/25 hover:text-bone-100"
      >
        <X size={18} />
      </button>

      {images.length > 1 && (
        <>
          <button
            onClick={(e) => {
              e.stopPropagation()
              onStep(-1)
            }}
            aria-label="Previous screenshot"
            className="absolute left-3 grid h-10 w-10 place-items-center rounded-lg border border-white/10 bg-ink-900/80 text-bone-300 transition-colors hover:border-white/25 hover:text-bone-100 sm:left-6"
          >
            <ArrowLeft size={18} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation()
              onStep(1)
            }}
            aria-label="Next screenshot"
            className="absolute right-3 grid h-10 w-10 place-items-center rounded-lg border border-white/10 bg-ink-900/80 text-bone-300 transition-colors hover:border-white/25 hover:text-bone-100 sm:right-6"
          >
            <ArrowRight size={18} />
          </button>
        </>
      )}

      <motion.img
        key={images[index]}
        src={images[index]}
        alt={`${title} screenshot`}
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[92vh] max-w-[94vw] rounded-xl border border-white/10 object-contain"
      />

      {images.length > 1 && (
        <span className="absolute bottom-5 font-mono text-[11px] text-bone-500">
          {index + 1} / {images.length}
        </span>
      )}
    </motion.div>
  )
}

export default function ProjectPage({ project }: { project: Project }) {
  useDocumentMeta(
    `${project.title} — Jakub Sterczewski`,
    `${project.hook} Built with ${project.stack.slice(0, 4).join(', ')}.`,
  )

  const [openShot, setOpenShot] = useState<number | null>(null)

  const video = project.links.youtube ? youtubeId(project.links.youtube) : null
  const gallery = project.gallery ?? []
  // With no video the lead image carries the page, so it is not repeated below.
  const lead = !video && project.image ? project.image : null
  const hasMedia = Boolean(video || lead || project.diagram)
  const links = availability(project).filter((l) => l.href)

  // Previous / next in the order they appear on the home page.
  const index = projects.findIndex((p) => p.id === project.id)
  const previous = index > 0 ? projects[index - 1] : null
  const next = index < projects.length - 1 ? projects[index + 1] : null

  return (
    <article className="px-6 pt-28 pb-24 md:px-10 md:pt-32">
      <div className="mx-auto w-full max-w-7xl">
        <Link
          to={project.featured ? '/#work' : '/#archive'}
          className="inline-flex items-center gap-2 font-mono text-[12px] text-bone-600 transition-colors hover:text-bone-100"
        >
          <ArrowLeft size={14} />
          All work
        </Link>

        {/* Header */}
        <header className="mt-8 max-w-4xl">
          <h1 className="text-[2.1rem] leading-[1.08] font-semibold tracking-[-0.03em] text-balance text-bone-100 sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-5 max-w-3xl text-[17px] leading-relaxed text-bone-300">{project.hook}</p>

          {/* When it started, and whether it is still running. */}
          <p className="mt-4 font-mono text-[12px] text-bone-600">{formatPeriod(project)}</p>
        </header>

        {/* Bare chips — each one already carries its own border, so a card
            around them would be a box inside a box. */}
        <div className="mt-6 flex flex-wrap gap-1.5">
          {project.stack.map((s) => (
            <Tag key={s} name={s} />
          ))}
        </div>

        {/* The links sit here, where people look for them, rather than at the
            bottom of the page. */}
        {(links.length > 0 || project.privateSource) && (
          <div className="mt-6 flex flex-wrap items-center gap-2">
            {links.map(({ key, label, icon: Icon, href }) => (
              <a
                key={key}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2 text-[13.5px] font-medium text-bone-100 transition-colors hover:border-white/22 hover:bg-white/[0.08]"
              >
                <Icon size={14} className="text-jade-400" />
                {label}
                <ArrowUpRight
                  size={13}
                  className="text-bone-600 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-bone-100"
                />
              </a>
            ))}
            {!project.links.github && project.privateSource && (
              <span className="inline-flex items-center gap-2 rounded-lg border border-dashed border-white/10 px-3.5 py-2 font-mono text-[12px] text-bone-600">
                <Lock size={13} />
                {project.context === 'Commission' || project.context === 'Commercial'
                  ? "Client's source"
                  : 'Private source'}
              </span>
            )}
          </div>
        )}

        {/* Media — omitted entirely when there is nothing real to show, rather
            than reserving a large empty band for a placeholder. */}
        {hasMedia && (
          <div className="mt-10 overflow-hidden rounded-xl border border-white/8">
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
            ) : lead ? (
              <img
                src={lead}
                alt={`${project.title} screenshot`}
                className="aspect-video w-full object-cover"
              />
            ) : (
              // A diagram needs only as much room as it occupies; an aspect
              // ratio would leave a large empty band around it.
              <ProjectMedia project={project} variant="wide" className="h-56 w-full sm:h-72" />
            )}
          </div>
        )}

        {/* Stills — alongside a video, or instead of one. */}
        {gallery.length > 0 && (
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.map((src, i) => (
              <button
                key={src}
                onClick={() => setOpenShot(i)}
                aria-label={`Open screenshot ${i + 1}`}
                className="group block overflow-hidden rounded-xl border border-white/8 bg-ink-900 transition-colors hover:border-white/18"
              >
                <img
                  src={src}
                  alt={`${project.title} screenshot`}
                  loading="lazy"
                  decoding="async"
                  className="aspect-video w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </button>
            ))}
          </div>
        )}

        <AnimatePresence>
          {openShot !== null && (
            <Lightbox
              images={gallery}
              index={openShot}
              title={project.title}
              onClose={() => setOpenShot(null)}
              onStep={(delta) =>
                setOpenShot((current) =>
                  current === null ? current : (current + delta + gallery.length) % gallery.length,
                )
              }
            />
          )}
        </AnimatePresence>

        {/* Body — full width, so a future write-up can bring its own diagrams
            and tables without fighting a sidebar for room. */}
        <div className="mt-12 grid gap-5">
          <p className="max-w-4xl text-[15.5px] leading-relaxed text-bone-500">
            {project.overview}
          </p>

          <Panel title="Engineering notes">
            <ul className="space-y-4">
              {project.highlights.map((h) => (
                <li key={h} className="flex gap-3 text-[14.5px] leading-relaxed text-bone-500">
                  <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-jade-500" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </Panel>
        </div>

        {/* Prev / next */}
        <nav className="mt-16 grid gap-4 border-t border-white/8 pt-8 sm:grid-cols-2">
          {previous ? (
            <Link
              to={`/projects/${previous.id}`}
              className="group rounded-xl border border-white/8 bg-ink-850 p-5 transition-colors hover:border-white/18"
            >
              <span className="flex items-center gap-1.5 font-mono text-[11px] text-bone-600">
                <ArrowLeft size={12} />
                Previous
              </span>
              <span className="mt-2 flex items-center gap-2 text-[15px] font-medium text-bone-100">
                <TechIcon name={previous.stack[0]} size={13} />
                {previous.title}
              </span>
            </Link>
          ) : (
            <span />
          )}

          {next && (
            <Link
              to={`/projects/${next.id}`}
              className="group rounded-xl border border-white/8 bg-ink-850 p-5 text-right transition-colors hover:border-white/18 sm:col-start-2"
            >
              <span className="flex items-center justify-end gap-1.5 font-mono text-[11px] text-bone-600">
                Next
                <ArrowRight size={12} />
              </span>
              <span className="mt-2 flex items-center justify-end gap-2 text-[15px] font-medium text-bone-100">
                {next.title}
                <TechIcon name={next.stack[0]} size={13} />
              </span>
            </Link>
          )}
        </nav>
      </div>
    </article>
  )
}
