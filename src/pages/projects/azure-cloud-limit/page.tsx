import { Notes, Panel, Prose } from '../../../components/project/body'
import ProjectPage from '../../../components/project/ProjectPage'
import meta from './meta'

export default function AzureCloudLimitPage() {
  return (
    <ProjectPage {...meta}>
      <Prose>
        A set of PowerShell scripts for Azure: provisioning virtual machines and enforcing usage limits on cloud resources. Written alongside the Azure Fundamentals certification, as the practical counterpart to it.
      </Prose>

      <Panel title="Engineering notes">
        <Notes
          items={[
            'VM provisioning and configuration driven from PowerShell rather than the portal.',
            'Resource-limit tooling to keep cloud usage inside defined bounds.',
          ]}
        />
      </Panel>
    </ProjectPage>
  )
}
