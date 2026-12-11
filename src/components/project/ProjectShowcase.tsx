import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import type { ProjectMeta } from "../../data/projects";
import { youtubeId } from "../links";
import Shot from "../Shot";
import Lightbox from "./Lightbox";

/** Demo video or lead screenshot, plus the stills under it. */
export default function ProjectShowcase({ project }: { project: ProjectMeta }) {
  const [openShot, setOpenShot] = useState<number | null>(null);

  const video = project.links.youtube ? youtubeId(project.links.youtube) : null;
  const images = project.images ?? [];
  // The first screenshot is the project's face: the demo stands in for it when
  // there is one, otherwise it leads the page. Either way the stills below
  // start from the second one, so nothing is shown twice.
  const lead = video ? null : (images[0] ?? null);
  const gallery = images.slice(1);

  return (
    <>
      {/* Omitted entirely when there is nothing real to show, rather than
          reserving a large empty band for a placeholder. */}
      {(video || lead) && (
        <div className="mt-10 overflow-hidden rounded-xl border border-white/8">
          {video ? (
            <div className="aspect-video w-full bg-black">
              <iframe
                className="h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${video}?rel=0`}
                title={`${project.title} - demo`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : (
            <Shot
              src={lead!}
              alt={`${project.title} screenshot`}
              // Full content width, which the layout caps around 1100 px.
              sizes="(min-width: 1152px) 1100px, 100vw"
              eager
              className="aspect-video w-full object-cover"
            />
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
              <Shot
                src={src}
                alt={`${project.title} screenshot`}
                // One, two or three across depending on the breakpoint.
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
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
                current === null
                  ? current
                  : (current + delta + gallery.length) % gallery.length,
              )
            }
          />
        )}
      </AnimatePresence>
    </>
  );
}
