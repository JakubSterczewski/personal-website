import type { ProjectMeta } from '../data/projects'

const monthLabel = new Intl.DateTimeFormat('en-US', { month: 'short' })

type Point = { year: number; month: number | null }

function parse(value: string): Point | null {
  const m = value.match(/^(\d{4})(?:-(\d{2}))?$/)
  if (!m) return null
  return { year: Number(m[1]), month: m[2] ? Number(m[2]) : null }
}

function label(p: Point) {
  if (!p.month) return String(p.year)
  return `${monthLabel.format(new Date(p.year, p.month - 1))} ${p.year}`
}

/** "Apr 2021 – Present", "2024 – 2025", or just "2025". */
export function formatPeriod(project: ProjectMeta): string {
  const start = parse(project.startedAt)
  if (!start) return project.startedAt

  if (!project.endedAt) return label(start)
  if (project.endedAt === 'present') return `${label(start)} – Present`

  const end = parse(project.endedAt)
  if (!end) return label(start)
  if (end.year === start.year && end.month === start.month) return label(start)
  return `${label(start)} – ${label(end)}`
}

/** Compact form for cards, where "Apr 2021 – Present" is too long. */
export function formatPeriodShort(project: ProjectMeta): string {
  const start = parse(project.startedAt)
  if (!start) return project.startedAt
  if (project.endedAt === 'present') return `${start.year} – Present`
  const end = project.endedAt ? parse(project.endedAt) : null
  if (!end || end.year === start.year) return String(start.year)
  return `${start.year} – ${end.year}`
}
