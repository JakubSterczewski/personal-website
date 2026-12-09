import { ExternalLink, Figma, Github, Lock, Play } from 'lucide-react'
import type { Project } from '../data/portfolio'

export type Availability = {
  key: string
  label: string
  icon: typeof Github
  href?: string
}

/** What a project actually offers — drives both the card icons and the modal buttons. */
export function availability(project: Project): Availability[] {
  const out: Availability[] = []
  if (project.links.youtube)
    out.push({ key: 'youtube', label: 'Watch demo', icon: Play, href: project.links.youtube })
  if (project.links.live)
    out.push({ key: 'live', label: 'Live site', icon: ExternalLink, href: project.links.live })
  if (project.links.github)
    out.push({ key: 'github', label: 'Source code', icon: Github, href: project.links.github })
  if (project.links.figma)
    out.push({ key: 'figma', label: 'Figma design', icon: Figma, href: project.links.figma })
  if (!project.links.github && project.privateSource)
    out.push({ key: 'private', label: 'Private source', icon: Lock })
  return out
}

/** Compact row of what-is-inside markers for a card. */
export function AvailabilityRow({ project }: { project: Project }) {
  const items = availability(project)
  return (
    <ul className="flex flex-wrap items-center gap-x-4 gap-y-2">
      {items.map(({ key, label, icon: Icon }) => (
        <li
          key={key}
          className={`flex items-center gap-1.5 font-mono text-[11px] ${
            key === 'private' ? 'text-bone-600' : 'text-bone-500'
          }`}
        >
          <Icon size={12} className={key === 'private' ? '' : 'text-jade-500'} />
          {label}
        </li>
      ))}
    </ul>
  )
}

/** Extracts the 11-character video id from any YouTube URL form. */
export function youtubeId(url: string): string | null {
  const m = url.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/)
  return m ? m[1] : null
}
