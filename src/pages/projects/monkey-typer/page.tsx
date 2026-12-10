import { Notes, Panel, Prose } from '../../../components/project/body'
import ProjectPage from '../../../components/project/ProjectPage'
import meta from './meta'

export default function MonkeyTyperPage() {
  return (
    <ProjectPage {...meta}>
      <Prose>
        A desktop typing game written in C++ on SFML, handling its own graphics, audio and input. Built as a complete piece of software rather than a prototype: it has menus, saved state and a persistent leaderboard.
      </Prose>

      <Panel title="Engineering notes">
        <Notes
          items={[
            'Complete game loop with SFML handling rendering, audio and keyboard input.',
            'Menu system, save/load persistence and a leaderboard surviving between sessions.',
            'Written in C++ with manual resource and lifetime management.',
          ]}
        />
      </Panel>
    </ProjectPage>
  )
}
