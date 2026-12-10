import { Notes, Panel, Prose } from '../../../components/project/body'
import ProjectPage from '../../../components/project/ProjectPage'
import meta from './meta'

export default function SudokuReactPage() {
  return (
    <ProjectPage {...meta}>
      <Prose>
        An ongoing project with a learning goal rather than a product goal: build a complete Sudoku game while working through React fundamentals, Redux Toolkit patterns and Tailwind from the ground up.
      </Prose>

      <Panel title="Engineering notes">
        <Notes
          items={[
            'Board state, validation and solving logic modelled in Redux Toolkit slices.',
            'Written deliberately without a starter template, to understand each layer instead of inheriting it.',
            'Still in active development.',
          ]}
        />
      </Panel>
    </ProjectPage>
  )
}
