import { Notes, Panel, Prose } from '../../../components/project/body'
import ProjectPage from '../../../components/project/ProjectPage'
import meta from './meta'

export default function MrbeastMinigamesPage() {
  return (
    <ProjectPage {...meta}>
      <Prose>
        A minigame island built by a team, with the whole gameplay layer written in Verse by me. The design goal was that no two rounds should play out the same way, which made randomisation the core of the script rather than a finishing touch.
      </Prose>

      <Panel title="Engineering notes">
        <Notes
          items={[
            'Randomised event loop driving coin generation and minigame selection.',
            'Full map mechanics implemented in Verse, plus refactoring of the existing scripts.',
            'Minor visual and level adjustments alongside the gameplay work.',
          ]}
        />
      </Panel>
    </ProjectPage>
  )
}
