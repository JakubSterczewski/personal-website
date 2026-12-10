import type { ProjectMeta } from '../../data/projects.ts'
import videoGenerator from './video-generator/meta.ts'
import policyChecker from './policy-checker/meta.ts'
import wardrobeApp from './wardrobe-app/meta.ts'
import countryHideAndSeek from './country-hide-and-seek/meta.ts'
import wardrobeDashboard from './wardrobe-dashboard/meta.ts'
import terraformWordpress from './terraform-wordpress/meta.ts'
import tinTrainingLog from './tin-training-log/meta.ts'
import uefnDevs from './uefn-devs/meta.ts'
import starkiMiniatures from './starki-miniatures/meta.ts'
import mrbeastMinigames from './mrbeast-minigames/meta.ts'
import realistics from './realistics/meta.ts'
import verseScripts from './verse-scripts/meta.ts'
import sudokuReact from './sudoku-react/meta.ts'
import springBootApi from './spring-boot-api/meta.ts'
import turtleBridge from './turtle-bridge/meta.ts'
import performanceTester from './performance-tester/meta.ts'
import monkeyTyper from './monkey-typer/meta.ts'
import lingoria from './lingoria/meta.ts'
import azureCloudLimit from './azure-cloud-limit/meta.ts'

/**
 * The catalogue, in the order it appears on the home page. Each entry is the
 * metadata half of a project folder; the write-up half is its page.tsx.
 *
 * The .ts extensions are deliberate: `scripts/prerender.mjs` imports this file
 * under plain Node, which resolves paths exactly as written.
 */
export const projects: ProjectMeta[] = [
  videoGenerator,
  policyChecker,
  wardrobeApp,
  countryHideAndSeek,
  wardrobeDashboard,
  terraformWordpress,
  tinTrainingLog,
  uefnDevs,
  starkiMiniatures,
  mrbeastMinigames,
  realistics,
  verseScripts,
  sudokuReact,
  springBootApi,
  turtleBridge,
  performanceTester,
  monkeyTyper,
  lingoria,
  azureCloudLimit,
]

export function findProject(id: string | undefined) {
  return projects.find((p) => p.id === id)
}

/** Neighbours in catalogue order, for the links at the foot of a page. */
export function adjacentProjects(id: string) {
  const index = projects.findIndex((p) => p.id === id)
  return { previous: projects[index - 1] ?? null, next: projects[index + 1] ?? null }
}
