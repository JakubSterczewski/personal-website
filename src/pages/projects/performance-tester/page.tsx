import { Notes, Panel, Prose } from '../../../components/project/body'
import ProjectPage from '../../../components/project/ProjectPage'
import meta from './meta'

export default function PerformanceTesterPage() {
  return (
    <ProjectPage {...meta}>
      <Prose>
        A benchmarking framework for Java collections. The point was extensibility: adding a new collection, data type or operation should mean adding an enum value, not editing the execution logic.
      </Prose>

      <Panel title="Engineering notes">
        <Notes
          items={[
            'Benchmarks insertion, lookup, removal and iteration across lists, sets and maps.',
            'Enum-driven configuration (collectionTypes, dataTypes, testTypes, resultOutputs) so the framework extends without touching core logic.',
            'Six test payloads from primitives to composite objects: Integer, Double, Person, Product, Point, MyColor.',
            'Dedicated IndexingNotSupportedException rather than a generic failure when a collection has no index.',
            'Results exported as CSV or printed to the CLI; TestConfig, Main and TestResult keep configuration, execution and reporting separate.',
          ]}
        />
      </Panel>
    </ProjectPage>
  )
}
