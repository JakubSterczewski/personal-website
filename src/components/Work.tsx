import { ArrowUpRight } from 'lucide-react'
import { CATEGORY_LABEL, projects, type Project } from '../data/portfolio'
import { Reveal, Section, SectionHeader, Tag } from './primitives'
import ProjectMedia from './ProjectMedia'
import { AvailabilityButtons } from './links'

/**
 * Featured card: copy on the left, the project's own visual bleeding off the
 * right edge. The whole card opens the modal; the link buttons inside it go
 * straight to the demo or the repo.
 */
function FeaturedCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <article
      onClick={onOpen}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onOpen()
        }
      }}
      className="group relative flex h-full w-full cursor-pointer overflow-hidden rounded-xl border border-white/8 bg-ink-850 transition-colors duration-300 hover:border-white/18"
    >
      <div className="flex min-w-0 flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="font-mono text-[11px] tracking-[0.16em] text-bone-600 uppercase">
            {CATEGORY_LABEL[project.category]}
          </span>
          {project.period && (
            <span className="font-mono text-[11px] text-bone-600">· {project.period}</span>
          )}
          {project.status === 'in-progress' && (
            <span className="font-mono text-[11px] text-jade-400">In progress</span>
          )}
        </div>

        <h3 className="mt-3 flex items-start gap-1.5 text-xl font-semibold tracking-tight text-bone-100">
          {project.title}
          <ArrowUpRight
            size={17}
            className="mt-1 shrink-0 text-bone-600 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-jade-400"
          />
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-bone-500">{project.hook}</p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.stack.slice(0, 4).map((s) => (
            <Tag key={s} name={s} />
          ))}
          {project.stack.length > 4 && (
            <span className="self-center font-mono text-[11px] text-bone-600">
              +{project.stack.length - 4}
            </span>
          )}
        </div>

        <div className="mt-auto pt-6">
          <AvailabilityButtons project={project} />
        </div>
      </div>

      {/* Visual rail — hidden on narrow cards where it would squeeze the copy. */}
      <div className="relative hidden w-[38%] shrink-0 overflow-hidden sm:block">
        <div className="absolute inset-0">
          <ProjectMedia project={project} className="h-full w-full" />
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-ink-850 to-transparent" />
      </div>
    </article>
  )
}

export default function Work({ onOpen }: { onOpen: (p: Project) => void }) {
  const featured = projects.filter((p) => p.featured)

  return (
    <Section id="work">
      <SectionHeader
        index="01 — Selected work"
        title="Things I built and still run"
        lead="Four projects that carry the most engineering weight: a distributed video pipeline, a rules engine, a mobile product with its own backend, and a multiplayer game system."
      />

      <div className="grid gap-5 lg:grid-cols-2">
        {featured.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.06} className="h-full">
            <FeaturedCard project={p} onOpen={() => onOpen(p)} />
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
