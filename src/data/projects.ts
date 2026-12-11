export type Category = "web" | "gamedev" | "systems";

export const CATEGORY_LABEL: Record<Category, string> = {
  web: "Web & Mobile",
  gamedev: "UEFN & GameDev",
  systems: "Java, C++ & Cloud",
};

/**
 * A point in time, as precise as it is actually known: 'YYYY' or 'YYYY-MM'.
 *
 * A template type rather than `string`, so '2O24' with a letter O fails to
 * compile instead of reaching the page - `formatPeriod` falls back to printing
 * the raw value, which would hide the typo in plain sight.
 */
export type DatePoint = `${number}` | `${number}-${number}`;

/**
 * Everything about a project except its write-up.
 *
 * The write-up is the project's own page, so it is not a field here. This half
 * stays plain data because more than one view needs it: the cards, the
 * category filters, the previous/next links, the meta tags and the static HTML
 * written by `scripts/prerender.mjs`.
 */
export interface ProjectMeta {
  id: string;
  title: string;
  /** One line on the card. Says what it is, not how great it is. */
  hook: string;
  category: Category;
  /** `featured` projects get the big cards; the rest live in the archive. */
  featured?: boolean;
  startedAt: DatePoint;
  /** When it finished, or 'present' if still running. */
  endedAt?: DatePoint | "present";
  /**
   * Set when the work was paid for. Absence means a personal project, so the
   * 16 projects that are one do not each need to say so.
   *
   * Independent of `links.github`: a commission can have public source and a
   * personal project can have none. The header shows both facts separately.
   */
  context?: "Client work";
  stack: string[];
  links: {
    live?: string;
    github?: string;
    youtube?: string;
    figma?: string;
  };
  /**
   * Screenshots under /public. The first one is the project's face: the card
   * on the home page and the lead frame on its own page. The rest are stills
   * below it. A project with no screenshot simply shows none.
   */
  images?: string[];
}
