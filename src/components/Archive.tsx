import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { CATEGORY_LABEL, projects, type Category, type Project } from '../data/portfolio'
import { formatPeriodShort } from '../lib/period'
import { Link } from '../router'
import { Section, SectionHeader, Tag } from './primitives'
import { AvailabilityRow } from './links'

type Filter = 'all' | Category

const FILTERS: { key: Filter; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'web', label: CATEGORY_LABEL.web },
  { key: 'gamedev', label: CATEGORY_LABEL.gamedev },
  { key: 'systems', label: CATEGORY_LABEL.systems },
]

function ArchiveRow({ project }: { project: Project }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link
        to={`/projects/${project.id}`}
        className="group block h-full rounded-lg border border-white/8 bg-ink-850/60 p-5 transition-colors duration-300 hover:border-white/18 hover:bg-ink-850"
      >
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="flex items-start gap-1.5 text-[15px] font-medium tracking-tight text-bone-100">
          {project.title}
          <ArrowUpRight
            size={14}
            className="mt-0.5 shrink-0 text-bone-600 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-jade-400"
          />
        </h3>
        <span className="shrink-0 font-mono text-[11px] whitespace-nowrap text-bone-600">
          {formatPeriodShort(project)}
        </span>
      </div>

      <p className="mt-2 text-[13.5px] leading-relaxed text-bone-500">{project.hook}</p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.stack.slice(0, 4).map((s) => (
          <Tag key={s} name={s} />
        ))}
        {project.stack.length > 4 && (
          <span className="self-center font-mono text-[11px] text-bone-600">
            +{project.stack.length - 4}
          </span>
        )}
      </div>

        <div className="mt-4">
          <AvailabilityRow project={project} />
        </div>
      </Link>
    </motion.div>
  )
}

export default function Archive() {
  const [filter, setFilter] = useState<Filter>('all')

  const rest = useMemo(() => projects.filter((p) => !p.featured), [])
  const shown = useMemo(
    () => (filter === 'all' ? rest : rest.filter((p) => p.category === filter)),
    [filter, rest],
  )

  return (
    <Section id="archive" className="border-t border-white/8">
      <SectionHeader
        index="02 — Archive"
        title="Everything else"
        lead="Commissions, side projects, experiments and older work. Smaller in scope than the four above, kept here in full rather than quietly deleted."
      />

      <div className="mb-8 flex flex-wrap gap-1.5">
        {FILTERS.map((f) => {
          const active = filter === f.key
          const count = f.key === 'all' ? rest.length : rest.filter((p) => p.category === f.key).length
          return (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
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
                <span className={`ml-1.5 font-mono text-[10px] ${active ? 'text-ink-950/55' : 'text-bone-600'}`}>
                  {count}
                </span>
              </span>
            </button>
          )
        })}
      </div>

      <motion.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((p) => (
            <ArchiveRow key={p.id} project={p} />
          ))}
        </AnimatePresence>
      </motion.div>
    </Section>
  )
}
