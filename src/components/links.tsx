import { ExternalLink, Figma, Github, Play } from "lucide-react";
import type { ProjectMeta } from "../data/projects";

export type Availability = {
  key: string;
  label: string;
  icon: typeof Github;
  href: string;
};

/** The places a project can be visited - one button each in the page header. */
export function availability(project: ProjectMeta): Availability[] {
  const out: Availability[] = [];
  if (project.links.youtube)
    out.push({
      key: "youtube",
      label: "Watch demo",
      icon: Play,
      href: project.links.youtube,
    });
  if (project.links.live)
    out.push({
      key: "live",
      label: "Live site",
      icon: ExternalLink,
      href: project.links.live,
    });
  if (project.links.github)
    out.push({
      key: "github",
      label: "Source code",
      icon: Github,
      href: project.links.github,
    });
  if (project.links.figma)
    out.push({
      key: "figma",
      label: "Figma design",
      icon: Figma,
      href: project.links.figma,
    });
  return out;
}

/** Extracts the 11-character video id from any YouTube URL form. */
export function youtubeId(url: string): string | null {
  const m = url.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/);
  return m ? m[1] : null;
}
