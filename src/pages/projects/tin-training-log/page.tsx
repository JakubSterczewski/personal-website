import { Notes, Panel, Prose } from "../../../components/project/body";
import ProjectPage from "../../../components/project/ProjectPage";
import meta from "./meta";

export default function TinTrainingLogPage() {
  return (
    <ProjectPage {...meta}>
      <Prose>
        A server-rendered Node.js application for planning workouts, backed by
        SQLite. The substance is in the data model: an association entity with
        its own attributes, and a referential-integrity strategy chosen per
        relation rather than defaulted.
      </Prose>

      <Panel title="Engineering notes">
        <Notes
          items={[
            "training_exercise is a real association entity - it carries position and rest_time of its own, with UNIQUE (training_id, exercise_id) preventing a duplicated exercise inside one workout.",
            "Delete behaviour is argued per foreign key: SET NULL for a removed coach (trainees outlive their trainer), CASCADE down the workout tree, RESTRICT on the exercise dictionary so deleting a dictionary entry cannot damage recorded history.",
            "Series hang off the association entity rather than standing alone, because a set without its exercise-in-a-workout has no meaning.",
            "Reproducible setup: a single db:reset script drops, recreates and seeds the schema.",
          ]}
        />
      </Panel>
    </ProjectPage>
  );
}
