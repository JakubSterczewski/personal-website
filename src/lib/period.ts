import type { Project } from '../data/portfolio'

const MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
]

type Point = { year: number; month: number | null }
/** A point we know to the month — the only kind a duration can be built from. */
type DatedPoint = { year: number; month: number }

function parse(value: string): Point | null {
  const m = value.match(/^(\d{4})(?:-(\d{2}))?$/)
  if (!m) return null
  return { year: Number(m[1]), month: m[2] ? Number(m[2]) : null }
}

function label(p: Point) {
  return p.month ? `${MONTHS[p.month - 1]} ${p.year}` : String(p.year)
}

/** "Apr 2021 – Present", "2024 – 2025", or just "2025". */
export function formatPeriod(project: Project): string {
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
export function formatPeriodShort(project: Project): string {
  const start = parse(project.startedAt)
  if (!start) return project.startedAt
  if (project.endedAt === 'present') return `${start.year} – Present`
  const end = project.endedAt ? parse(project.endedAt) : null
  if (!end || end.year === start.year) return String(start.year)
  return `${start.year} – ${end.year}`
}

/**
 * How long the project ran, in months.
 *
 * Only returned when both ends are known to the month — a year-only start
 * would let a January-to-December guess masquerade as a measurement.
 */
export function formatDuration(project: Project): string | null {
  const start = parse(project.startedAt)
  if (!start || start.month === null) return null

  let end: DatedPoint
  if (project.endedAt === 'present') {
    const now = new Date()
    end = { year: now.getFullYear(), month: now.getMonth() + 1 }
  } else if (project.endedAt) {
    const parsed = parse(project.endedAt)
    if (!parsed || parsed.month === null) return null
    end = { year: parsed.year, month: parsed.month }
  } else {
    return null
  }

  const months = (end.year - start.year) * 12 + (end.month - start.month)
  if (months < 1) return 'Under a month'

  const years = Math.floor(months / 12)
  const rest = months % 12

  const parts: string[] = []
  if (years) parts.push(`${years} ${years === 1 ? 'year' : 'years'}`)
  if (rest) parts.push(`${rest} ${rest === 1 ? 'month' : 'months'}`)

  const text = parts.join(' ')
  return project.endedAt === 'present' ? `${text} and counting` : text
}
