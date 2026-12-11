import { Notes, Panel, Prose } from "../../../components/project/body";
import ProjectPage from "../../../components/project/ProjectPage";
import meta from "./meta";

export default function WardrobeDashboardPage() {
  return (
    <ProjectPage {...meta}>
      <Prose>
        A small React + Vite panel for adding verified items to the Wardrobe
        catalogue. It runs entirely on the public anon key, which forced the
        interesting constraint: every real check has to live in Postgres,
        because anything in the client can be skipped with curl.
      </Prose>

      <Panel title="Engineering notes">
        <Notes
          items={[
            "Three-layer gate: an is_admin() helper decides what the UI shows, an RLS policy decides who may insert, and a trigger decides who may set verified = true.",
            "Deliberately no service_role key - Vite inlines every VITE_* variable into the browser bundle, so there is no secret here to leak.",
            "Enum fields are free-text with suggestions rather than selects, because the full enum list is unreadable without service_role and a stale select would silently drop a brand added yesterday.",
            "The README documents what is missing (MFA, roles, audit log) and why the panel stays behind hosting-level protection until those exist.",
          ]}
        />
      </Panel>
    </ProjectPage>
  );
}
