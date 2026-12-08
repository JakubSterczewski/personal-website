import {
  siCplusplus,
  siCss,
  siDocker,
  siDotnet,
  siExpo,
  siExpress,
  siFigma,
  siGnubash,
  siHtml5,
  siJavascript,
  siLinux,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siOpenjdk,
  siPhp,
  siPostgresql,
  siPython,
  siReact,
  siRedis,
  siRedux,
  siSharp,
  siSpringboot,
  siSqlite,
  siSupabase,
  siTailwindcss,
  siTerraform,
  siTypescript,
  siUnrealengine,
  siVite,
} from 'simple-icons'

type Icon = { path: string }

/**
 * Brand glyphs for the technologies that appear in portfolio.ts.
 * Anything unmapped falls back to a neutral mark, so adding a new
 * technology never leaves a hole in the layout.
 */
const ICONS: Record<string, Icon> = {
  react: siReact,
  'react native': siReact,
  'redux toolkit': siRedux,
  typescript: siTypescript,
  javascript: siJavascript,
  'next.js': siNextdotjs,
  'app router': siNextdotjs,
  'server actions': siNextdotjs,
  'tailwind css': siTailwindcss,
  expo: siExpo,
  'expo sdk 57': siExpo,
  vite: siVite,
  html: siHtml5,
  'html & css': siHtml5,
  'html/css': siHtml5,
  css: siCss,
  'node.js': siNodedotjs,
  express: siExpress,
  java: siOpenjdk,
  'spring boot': siSpringboot,
  'c#': siSharp,
  'asp.net': siDotnet,
  php: siPhp,
  python: siPython,
  'c++': siCplusplus,
  sql: siPostgresql,
  postgresql: siPostgresql,
  'postgresql rls': siPostgresql,
  'mysql 8.0': siMysql,
  sqlite: siSqlite,
  supabase: siSupabase,
  redis: siRedis,
  docker: siDocker,
  terraform: siTerraform,
  linux: siLinux,
  powershell: siGnubash,
  figma: siFigma,
  uefn: siUnrealengine,
  verse: siUnrealengine,
  'unreal editor': siUnrealengine,
  'uefn / verse': siUnrealengine,
}

/**
 * Resolves a label to a glyph, tolerating version suffixes so "React 19",
 * "Expo SDK 57" and "MySQL 8.0" do not each need their own entry.
 */
function resolve(name: string): Icon | undefined {
  const key = name.trim().toLowerCase()
  if (key in ICONS) return ICONS[key]

  const withoutVersion = key.replace(/\s+(sdk\s+)?v?\d+(\.\d+)*$/, '')
  if (withoutVersion !== key && withoutVersion in ICONS) return ICONS[withoutVersion]

  return undefined
}

export function hasTechIcon(name: string) {
  return resolve(name) !== undefined
}

export default function TechIcon({ name, size = 13 }: { name: string; size?: number }) {
  const icon = resolve(name)

  if (!icon) {
    // Neutral placeholder: a small ring, visually quiet next to real glyphs.
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden
        className="shrink-0 opacity-70"
      >
        <circle cx="12" cy="12" r="7" />
      </svg>
    )
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
      className="shrink-0"
    >
      <path d={icon.path} />
    </svg>
  )
}
