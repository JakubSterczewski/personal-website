import { Notes, Panel, Prose } from "../../../components/project/body";
import ProjectPage from "../../../components/project/ProjectPage";
import meta from "./meta";

export default function UefnDevsPage() {
  return (
    <ProjectPage {...meta}>
      <Prose>
        A collaborative team project covering both design and development. I
        produced the complete visual design and interactive prototypes in Figma,
        then implemented the frontend from my own design - which kept the
        handoff loss at zero.
      </Prose>

      <Panel title="Engineering notes">
        <Notes
          items={[
            "Full design system and interactive prototype built in Figma before any code was written.",
            "Responsive frontend implementation matching the prototype across breakpoints.",
            "Worked inside a team split across design and development responsibilities.",
          ]}
        />
      </Panel>
    </ProjectPage>
  );
}
