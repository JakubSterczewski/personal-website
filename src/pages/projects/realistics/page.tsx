import { Notes, Panel, Prose } from '../../../components/project/body'
import ProjectPage from '../../../components/project/ProjectPage'
import meta from './meta'

export default function RealisticsPage() {
  return (
    <ProjectPage {...meta}>
      <Prose>
        A paid UEFN commission covering both the environment and the scripting. The hardest part was not the game rules but UEFN itself: team configuration is not reliably preserved across rounds, so the script had to persist and restore it.
      </Prose>

      <Panel title="Engineering notes">
        <Notes
          items={[
            'Persisted team configuration across rounds as a workaround for an engine-level UEFN defect.',
            'Randomisation of the map layout and player loadouts each round.',
            'Join and leave handling that keeps game state coherent when the lobby changes mid-round.',
            'Environment and level construction delivered alongside the code.',
          ]}
        />
      </Panel>
    </ProjectPage>
  )
}
