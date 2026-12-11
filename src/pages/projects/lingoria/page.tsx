import { Notes, Panel, Prose } from "../../../components/project/body";
import ProjectPage from "../../../components/project/ProjectPage";
import meta from "./meta";

export default function LingoriaPage() {
  return (
    <ProjectPage {...meta}>
      <Prose>
        A commercial website built and run during technical school. Plain HTML
        and CSS, but a real client, a real server and real maintenance - the
        first project of mine that someone else depended on.
      </Prose>

      <Panel title="Engineering notes">
        <Notes
          items={[
            "Site built and delivered for a paying client.",
            "Hosting configuration and ongoing administration.",
          ]}
        />
      </Panel>
    </ProjectPage>
  );
}
