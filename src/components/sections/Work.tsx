import { ArrowUpRight } from "lucide-react";
import type { ProjectMeta } from "../../data/projects";
import { projects } from "../../pages/projects";
import { Link } from "react-router-dom";
import Shot from "../Shot";
import { Reveal, Section, SectionHeader } from "../primitives";

/**
 * Featured card: title, hook and stack on the left; the project's first
 * screenshot framed on the right, bleeding off the card's edge so it reads as
 * part of the card rather than a backdrop. A project with no screenshot gets
 * no frame - the copy takes the whole card instead of a placeholder. The whole
 * card is one link, a single "View project" affordance.
 */
function FeaturedCard({ project }: { project: ProjectMeta }) {
  const shot = project.images?.[0];

  return (
    <Link
      to={`/projects/${project.id}`}
      aria-label={project.title}
      className="group relative flex h-full w-full overflow-hidden rounded-xl border border-white/8 bg-ink-850 transition-colors duration-300 hover:border-white/18"
    >
      <div className="relative flex min-w-0 flex-1 flex-col p-6 md:p-7">
        <h3 className="text-xl font-semibold tracking-tight text-bone-100 md:text-[1.4rem]">
          {project.title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-bone-500">
          {project.hook}
        </p>

        <p className="mt-5 font-mono text-[11.5px] leading-relaxed tracking-tight text-bone-600">
          {project.stack.slice(0, 5).join(" · ")}
        </p>

        <div className="mt-auto pt-8">
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-bone-300 transition-colors group-hover:text-jade-400">
            View project
            <ArrowUpRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </span>
        </div>
      </div>

      {/* Hidden on narrow cards too, where it would squeeze the copy. */}
      {shot && (
        <div className="relative hidden w-[40%] shrink-0 sm:block">
          {/* Small jade disc behind the frame - an underline, not a spotlight. */}
          <div
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-1/2 h-60 w-60 -translate-x-1/2 -translate-y-1/2 rounded-full bg-jade-500/20 blur-[48px]"
          />
          <div className="absolute inset-y-6 right-[-3.5rem] left-0 overflow-hidden rounded-lg border border-white/10 bg-ink-900 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.9)] transition-transform duration-500 ease-out group-hover:scale-[1.02]">
            <Shot
              src={shot}
              alt=""
              // The frame is hidden below `sm` and takes 40% of the row above
              // it, so a phone never needs more than the smallest variant.
              sizes="(min-width: 640px) 45vw, 1px"
              className="h-full w-full origin-left object-cover object-left"
            />
          </div>
        </div>
      )}
    </Link>
  );
}

export default function Work() {
  const featured = projects.filter((p) => p.featured);

  return (
    <Section id="work" padding="pt-8 pb-16 lg:pt-12 lg:pb-20">
      <SectionHeader
        title="Things I built and still run"
        lead="Four projects that carry the most engineering weight: a distributed video pipeline, a rules engine, a mobile product with its own backend, and a multiplayer game system."
      />

      <div className="grid gap-5 lg:grid-cols-2">
        {featured.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.06} className="h-full">
            <FeaturedCard project={p} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
