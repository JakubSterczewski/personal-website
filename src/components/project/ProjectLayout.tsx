import { useState, type ReactNode } from 'react'
import { AnimatePresence } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, Lock } from 'lucide-react'
import { Link } from 'react-router-dom'
import { projects, type Project } from '../../data/portfolio'
import { formatPeriod } from '../../lib/period'
import { availability, youtubeId } from '../links'
import ProjectMedia from '../ProjectMedia'
import { Tag } from '../primitives'
import TechIcon from '../TechIcon'
import Lightbox from './Lightbox'

/**
 * The frame every project page shares: back link, header, stack chips, link
 * buttons, media, and the previous/next pair at the bottom. The write-up goes
 * in as `children`, so a page can say whatever it needs to without this file
 * growing a field for it.
 *
 * It takes the whole `project` record rather than a dozen separate props,
 * because that record is already the single source of truth the cards, the
 * meta tags and `scripts/prerender.mjs` read from — splitting it here would
 * mean maintaining the same title in two places.
 */
export default function ProjectLayout({
  project,
  children,
}: {
  project: Project
  children: ReactNode
}) {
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

        {/* Body — full width, so a write-up can bring its own diagrams and
            tables without fighting a sidebar for room. */}
        <div className="mt-12 grid gap-5">{children}</div>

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
