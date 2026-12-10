import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import type { Project } from '../../data/portfolio'
import { youtubeId } from '../links'
import ProjectMedia from '../ProjectMedia'
import Lightbox from './Lightbox'

/** Demo video, lead screenshot or architecture sketch, plus the stills below it. */
export default function ProjectShowcase({ project }: { project: Project }) {
  const [openShot, setOpenShot] = useState<number | null>(null)

  const video = project.links.youtube ? youtubeId(project.links.youtube) : null
  const gallery = project.gallery ?? []
  // With no video the lead image carries the page, so it is not repeated below.
  const lead = !video && project.image ? project.image : null
  const hasMedia = Boolean(video || lead || project.diagram)

  return (
    <>
      {/* Omitted entirely when there is nothing real to show, rather than
          reserving a large empty band for a placeholder. */}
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
    </>
  )
}
