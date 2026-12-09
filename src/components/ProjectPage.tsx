import { ArrowLeft, ArrowRight, Lock } from 'lucide-react'
import { CATEGORY_LABEL, projects, type Project } from '../data/portfolio'
import { formatDuration, formatPeriod } from '../lib/period'
import { Link, useDocumentMeta } from '../router'
import { availability, youtubeId } from './links'
import ProjectMedia from './ProjectMedia'
import { Tag } from './primitives'
import TechIcon from './TechIcon'

const STATUS_LABEL: Record<NonNullable<Project['status']>, string> = {
  shipped: 'Shipped',
  'in-progress': 'In progress',
  archived: 'Archived',
}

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

function FactRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-6 border-b border-white/6 py-2.5 last:border-0 last:pb-0 first:pt-0">
      <dt className="shrink-0 text-[13px] text-bone-600">{label}</dt>
      <dd className="text-right text-[13px] text-bone-300">{value}</dd>
    </div>
  )
}

export default function ProjectPage({ project }: { project: Project }) {
  useDocumentMeta(
    `${project.title} — Jakub Sterczewski`,
    `${project.hook} Built with ${project.stack.slice(0, 4).join(', ')}.`,
  )

  const video = project.links.youtube ? youtubeId(project.links.youtube) : null
  const hasMedia = Boolean(video || project.image || project.diagram)
  const duration = formatDuration(project)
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
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="font-mono text-[11px] tracking-[0.16em] text-bone-600 uppercase">
              {CATEGORY_LABEL[project.category]}
            </span>
            <span className="font-mono text-[11px] text-bone-600">· {formatPeriod(project)}</span>
            {project.context && (
              <span className="rounded border border-white/10 px-1.5 py-0.5 font-mono text-[10px] tracking-wide text-bone-500 uppercase">
                {project.context}
              </span>
            )}
            {project.status === 'in-progress' && (
              <span className="font-mono text-[11px] text-jade-400">In progress</span>
            )}
          </div>

          <h1 className="mt-4 text-[2.1rem] leading-[1.08] font-semibold tracking-[-0.03em] text-balance text-bone-100 sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-5 max-w-3xl text-[17px] leading-relaxed text-bone-300">{project.hook}</p>
        </header>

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
          ) : (
            // A diagram needs only as much room as it occupies; an aspect
            // ratio would leave a large empty band around it.
            <ProjectMedia project={project} variant="wide" className="h-56 w-full sm:h-72" />
          )}
        </div>
        )}

        {/* Body */}
        <div className="mt-12 grid gap-5 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] lg:gap-6">
          <div className="grid content-start gap-5">
            <Panel title="Overview">
              <p className="text-[15px] leading-relaxed text-bone-300">{project.overview}</p>
            </Panel>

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

          <aside className="grid content-start gap-5">
            <Panel title="At a glance">
              <dl>
                <FactRow label="Timeline" value={formatPeriod(project)} />
                {duration && <FactRow label="Duration" value={duration} />}
                {project.status && (
                  <FactRow label="Status" value={STATUS_LABEL[project.status]} />
                )}
                <FactRow label="Category" value={CATEGORY_LABEL[project.category]} />
                {project.facts?.map((f) => (
                  <FactRow key={f.label} label={f.label} value={f.value} />
                ))}
                <FactRow
                  label="Source"
                  value={
                    project.links.github ? (
                      'Public on GitHub'
                    ) : project.privateSource ? (
                      <span className="inline-flex items-center gap-1.5 text-bone-500">
                        <Lock size={11} />
                        {project.context === 'Commission' || project.context === 'Commercial'
                          ? "Client's"
                          : 'Private'}
                      </span>
                    ) : (
                      '—'
                    )
                  }
                />
              </dl>
            </Panel>

            <Panel title="Stack">
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((s) => (
                  <Tag key={s} name={s} />
                ))}
              </div>
            </Panel>

            {links.length > 0 && (
              <Panel title="Links">
                <div className="grid gap-2">
                  {links.map(({ key, label, icon: Icon, href }) => (
                    <a
                      key={key}
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2.5 rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-[13.5px] font-medium text-bone-100 transition-colors hover:border-white/22 hover:bg-white/[0.08]"
                    >
                      <Icon size={14} className="text-jade-400" />
                      {label}
                    </a>
                  ))}
                </div>
              </Panel>
            )}
          </aside>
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
