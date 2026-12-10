import { Notes, Panel, Prose } from '../../../components/project/body'
import ProjectPage from '../../../components/project/ProjectPage'
import meta from './meta'

export default function CountryHideAndSeekPage() {
  return (
    <ProjectPage {...meta}>
      <Prose>
        A Fortnite island with three country-themed environments and a Verse codebase built around one problem: a public lobby where players appear and vanish mid-round. Most of the scripting is state management rather than game rules.
      </Prose>

      <Panel title="Engineering notes">
        <Notes
          items={[
            'UI-driven map voting that loads one of three themed environments at the start of a round.',
            'Mid-game joiners are assigned a role and a state consistent with the round already in progress, instead of spawning into an undefined state.',
            'Fail-safe seeker reassignment: if the seeker disconnects, a new one is promoted so the round can never stall with hiders only.',
            'Timed seeker randomisation and AFK detection to stop idle players from freezing the round.',
            '6,600+ actors in the level, built and organised in the Unreal Editor for Fortnite.',
          ]}
        />
      </Panel>
    </ProjectPage>
  )
}
