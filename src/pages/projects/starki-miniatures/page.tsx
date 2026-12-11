import { Notes, Panel, Prose } from "../../../components/project/body";
import ProjectPage from "../../../components/project/ProjectPage";
import meta from "./meta";

export default function StarkiMiniaturesPage() {
  return (
    <ProjectPage {...meta}>
      <Prose>
        A live commercial website for a miniatures business. Alongside building
        the site I handle hosting, ongoing maintenance and the product photo
        editing - years of keeping something real online rather than a project
        that ended at launch.
      </Prose>

      <Panel title="Engineering notes">
        <Notes
          items={[
            "Built and continuously maintained since April 2021.",
            "Hosting configuration and day-to-day site administration.",
            "Product photography retouching and catalogue imagery in Photoshop.",
          ]}
        />
      </Panel>
    </ProjectPage>
  );
}
