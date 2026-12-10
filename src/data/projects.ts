export type Category = 'web' | 'gamedev' | 'systems'

export const CATEGORY_LABEL: Record<Category, string> = {
  web: 'Web & Mobile',
  gamedev: 'UEFN & GameDev',
  systems: 'Java, C++ & Cloud',
}

/**
 * Everything about a project except its write-up.
 *
 * The write-up is the project's own page, so it is not a field here. This half
 * stays plain data because more than one view needs it: the cards, the
 * category filters, the previous/next links, the meta tags and the static HTML
 * written by `scripts/prerender.mjs`.
 */
export interface ProjectMeta {
  id: string
  title: string
  /** One line on the card. Says what it is, not how great it is. */
  hook: string
  category: Category
  /** `featured` projects get the big cards; the rest live in the archive. */
  featured?: boolean
  /** 'YYYY' or 'YYYY-MM'. */
  startedAt: string
  /** 'YYYY' / 'YYYY-MM' when it finished, or 'present' if still running. */
  endedAt?: string
  /** Shown as a small label on the card, e.g. "Commission". */
  context?: string
  stack: string[]
  links: {
    live?: string
    github?: string
    youtube?: string
    figma?: string
  }
  /** Source is private or belongs to a client — renders an explanatory badge. */
  privateSource?: boolean
  /**
   * Screenshots under /public. The first one is the project's face: the card
   * on the home page and the lead frame on its own page. The rest are stills
   * below it. A project with no screenshot simply shows none.
   */
  images?: string[]
}
