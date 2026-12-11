import { Github, Linkedin } from "lucide-react";
import { profile } from "../../data/portfolio";

const NETWORKS = [
  { href: profile.github, label: "GitHub", Icon: Github },
  { href: profile.linkedin, label: "LinkedIn", Icon: Linkedin },
];

/**
 * The two profile links, as bare icons in the bar and as labelled buttons in
 * the mobile sheet - where the bar hides them.
 */
export default function SocialLinks({
  size,
  className,
  labelled = false,
}: {
  size: number;
  className: string;
  labelled?: boolean;
}) {
  return (
    <>
      {NETWORKS.map(({ href, label, Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noreferrer"
          aria-label={labelled ? undefined : label}
          className={className}
        >
          <Icon size={size} />
          {labelled && label}
        </a>
      ))}
    </>
  );
}
