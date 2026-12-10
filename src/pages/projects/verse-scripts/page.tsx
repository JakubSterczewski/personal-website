import { Notes, Panel, Prose } from '../../../components/project/body'
import ProjectPage from '../../../components/project/ProjectPage'
import meta from './meta'

export default function VerseScriptsPage() {
  return (
    <ProjectPage {...meta}>
      <Prose>
        The reusable half of my UEFN work: device scripts and gameplay utilities extracted from individual islands so they can be dropped into the next one. Public, so the actual Verse code behind the private maps is readable.
      </Prose>

      <Panel title="Engineering notes">
        <Notes
          items={[
            'Reusable Verse devices and gameplay helpers.',
            'The one place where the code behind the commissioned maps is publicly visible.',
          ]}
        />
      </Panel>
    </ProjectPage>
  )
}
