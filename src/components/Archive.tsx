import { useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, ChevronLeft, ChevronRight, Github } from 'lucide-react'
import { CATEGORY_LABEL, projects, type Category, type Project } from '../data/portfolio'
import { formatPeriodShort } from '../lib/period'
import { Link } from '../router'
import { Section, SectionHeader } from './primitives'

const EASE = [0.22, 1, 0.36, 1] as const

type Filter = 'all' | Category

/** Archive cards per page — three full rows on a wide grid. */
const PER_PAGE = 9

const FILTERS: { key: Filter; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'web', label: CATEGORY_LABEL.web },
  { key: 'gamedev', label: CATEGORY_LABEL.gamedev },
  { key: 'systems', label: CATEGORY_LABEL.systems },
]

/** Live pill with a pulsing dot — the only badge an archive card carries. */
function LiveDot() {
  return (
    <span className="relative flex h-1.5 w-1.5">
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-jade-400 opacity-70" />
      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-jade-400" />
    </span>
  )
}

/**
 * Archive card: same copy structure as a featured card, one size down.
 *
 * The whole card links to the project page through an overlay anchor, so the
 * repo and live-site links can sit inside it as real anchors of their own
 * rather than being nested inside another `<a>`.
 */
function ArchiveRow({
  project,
  reveal,
  index,
}: {
  project: Project
  /** First paint: rise into view on scroll. Swaps: fade only, nothing moves. */
  reveal: boolean
  index: number
}) {
  const { github, live } = project.links

  const motionProps = reveal
    ? {
        initial: { opacity: 0, y: 14 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: '-60px' },
        transition: { duration: 0.45, delay: (index % 3) * 0.06, ease: EASE },
      }
    : {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        transition: { duration: 0.22, ease: EASE },
      }

  return (
    <motion.div {...motionProps} className="group relative h-full">
      <div className="flex h-full flex-col rounded-lg border border-white/8 bg-ink-850/60 p-5 transition-colors duration-300 group-hover:border-white/18 group-hover:bg-ink-850">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-[15px] font-medium tracking-tight text-bone-100">{project.title}</h3>
          <span className="shrink-0 font-mono text-[11px] whitespace-nowrap text-bone-600">
            {formatPeriodShort(project)}
          </span>
        </div>

        <p className="mt-2 text-[13.5px] leading-relaxed text-bone-500">{project.hook}</p>

        <p className="mt-3.5 font-mono text-[10.5px] leading-relaxed tracking-tight text-bone-600">
          {project.stack.slice(0, 5).join(' · ')}
        </p>

        {/* The pt here is the gap above the rule; the inner pt matches it below,
            so the rule always sits centred between the stack and the footer. */}
        <div className="mt-auto pt-5">
          <div className="flex items-center justify-between gap-3 border-t border-white/8 pt-5">
            <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-bone-300 transition-colors group-hover:text-jade-400">
              View project
              <ArrowUpRight
                size={14}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </span>

            {(github || live) && (
              <div className="relative z-10 flex items-center gap-2">
                {github && (
                  <a
                    href={github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${project.title} — source code on GitHub`}
                    className="grid h-7 w-7 place-items-center rounded-md text-bone-500 transition-colors hover:bg-white/5 hover:text-bone-100"
                  >
                    <Github size={15} />
                  </a>
                )}
                {live && (
                  <a
                    href={live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-jade-500/25 bg-jade-500/10 px-2.5 py-1 font-mono text-[10.5px] text-jade-300 transition-colors hover:border-jade-500/45 hover:bg-jade-500/15"
                  >
                    <LiveDot />
                    Live site
                    <ArrowUpRight size={11} />
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Covering link — under the action anchors above, over everything else. */}
      <Link
        to={`/projects/${project.id}`}
        aria-label={project.title}
        className="absolute inset-0 rounded-lg focus-visible:ring-2 focus-visible:ring-jade-400/60 focus-visible:outline-none"
      >
        <span className="sr-only">{project.title}</span>
      </Link>
    </motion.div>
  )
}

/** Arrow control in the pager — same shape as a page number, icon instead. */
function PageButton({
  onClick,
  disabled,
  label,
  children,
}: {
  onClick: () => void
  disabled: boolean
  label: string
  children: ReactNode
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className="grid h-8 w-8 place-items-center rounded-md text-bone-500 transition-colors hover:bg-white/5 hover:text-bone-100 disabled:pointer-events-none disabled:opacity-35"
    >
      {children}
    </button>
  )
}

export default function Archive() {
  const [filter, setFilter] = useState<Filter>('all')
  const [page, setPage] = useState(1)
  // Cards rise into view on the first pass; after the first filter or page
  // click they only cross-fade, so nothing slides around under the cursor.
  const [swapped, setSwapped] = useState(false)

  const rest = useMemo(() => projects.filter((p) => !p.featured), [])
  const shown = useMemo(
    () => (filter === 'all' ? rest : rest.filter((p) => p.category === filter)),
    [filter, rest],
  )

  const pages = Math.max(1, Math.ceil(shown.length / PER_PAGE))
  // A filter change can leave the old page out of range before the reset lands.
  const current = Math.min(page, pages)
  const visible = shown.slice((current - 1) * PER_PAGE, current * PER_PAGE)

  /**
   * Height of a full page of cards. A short last page keeps it, so the pager
   * and everything below it stay exactly where they were when you clicked.
   */
  const gridRef = useRef<HTMLDivElement>(null)
  const [fullHeight, setFullHeight] = useState<number>()

  useLayoutEffect(() => {
    if (visible.length === PER_PAGE && gridRef.current) {
      setFullHeight(gridRef.current.offsetHeight)
    }
  }, [visible.length, filter])

  useEffect(() => {
    // Column count and card heights change with the viewport; drop the lock and
    // let the next full page measure itself again.
    const onResize = () => setFullHeight(undefined)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  function pick(next: Filter) {
    setSwapped(true)
    setFilter(next)
    setPage(1)
  }

  function goTo(next: number) {
    setSwapped(true)
    setPage(next)
  }

  return (
    <Section
      id="archive"
      className="border-t border-white/8"
      padding="pt-16 pb-24 lg:pt-20 lg:pb-32"
    >
      <SectionHeader
        title="Everything else"
        lead="Commissions, side projects, experiments and older work. Smaller in scope than the four above, kept here in full rather than quietly deleted."
      />

      <div className="mb-8 flex flex-wrap gap-1.5">
        {FILTERS.map((f) => {
          const active = filter === f.key
          const count =
            f.key === 'all' ? rest.length : rest.filter((p) => p.category === f.key).length
          return (
            <button
              key={f.key}
              onClick={() => pick(f.key)}
              className={`relative rounded-md px-3.5 py-2 text-[13px] transition-colors ${
                active ? 'text-ink-950' : 'text-bone-500 hover:text-bone-100'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="archive-filter-pill"
                  className="absolute inset-0 rounded-md bg-bone-100"
                  transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                />
              )}
              <span className="relative">
                {f.label}
                <span
                  className={`ml-1.5 font-mono text-[10px] ${active ? 'text-ink-950/55' : 'text-bone-600'}`}
                >
                  {count}
                </span>
              </span>
            </button>
          )
        })}
      </div>

      {/* The reserved height lives on the wrapper, not the grid — a short last
          page leaves empty space below instead of stretching its rows. */}
      <div style={pages > 1 ? { minHeight: fullHeight } : undefined}>
        <div ref={gridRef} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p, i) => (
            <ArchiveRow key={p.id} project={p} reveal={!swapped} index={i} />
          ))}
        </div>
      </div>

      {pages > 1 && (
        <nav aria-label="Archive pages" className="mt-10 flex items-center justify-center gap-1.5">
          <PageButton
            onClick={() => goTo(current - 1)}
            disabled={current === 1}
            label="Previous page"
          >
            <ChevronLeft size={15} />
          </PageButton>

          {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              onClick={() => goTo(n)}
              aria-current={n === current ? 'page' : undefined}
              className={`h-8 min-w-8 rounded-md px-2 font-mono text-[12px] transition-colors ${
                n === current
                  ? 'bg-bone-100 text-ink-950'
                  : 'text-bone-500 hover:bg-white/5 hover:text-bone-100'
              }`}
            >
              {n}
            </button>
          ))}

          <PageButton
            onClick={() => goTo(current + 1)}
            disabled={current === pages}
            label="Next page"
          >
            <ChevronRight size={15} />
          </PageButton>
        </nav>
      )}
    </Section>
  )
}
