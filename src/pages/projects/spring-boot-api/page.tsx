import { Notes, Panel, Prose } from "../../../components/project/body";
import ProjectPage from "../../../components/project/ProjectPage";
import meta from "./meta";

export default function SpringBootApiPage() {
  return (
    <ProjectPage {...meta}>
      <Prose>
        A REST API in Java on the Spring Boot stack - the server-side
        counterpart to the JavaScript and TypeScript backends elsewhere on this
        page.
      </Prose>

      <Panel title="Engineering notes">
        <Notes
          items={[
            "Spring Boot application structured as a standard Maven project.",
            "REST endpoints with layered controller and service separation.",
          ]}
        />
      </Panel>
    </ProjectPage>
  );
}
