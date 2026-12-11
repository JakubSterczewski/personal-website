import { Notes, Panel, Prose } from "../../../components/project/body";
import ProjectPage from "../../../components/project/ProjectPage";
import meta from "./meta";

export default function WardrobeAppPage() {
  return (
    <ProjectPage {...meta}>
      <Prose>
        A cross-platform mobile app built with Expo and Supabase where users
        catalogue what they own and post outfits for the community. Designed
        first in Figma, then implemented against that design; the generated
        starting point was refactored by hand to match the component
        architecture I wanted to end up with.
      </Prose>

      <Panel title="Engineering notes">
        <Notes
          items={[
            "Expo Router file-based navigation, typed end to end against generated Supabase types.",
            "Row Level Security is the real authorisation boundary - the client only decides what to render. A database trigger rejects verified = true writes from anyone outside admin_users, regardless of how the request is sent.",
            "Catalogue entries are user-submitted but unverified by default, so community additions never leak into the shared, searchable catalogue without review.",
            "Storage writes are ordered image-first, row-second, with cleanup on failure - an orphaned file is cheaper than a card pointing at a missing image.",
            "Implemented directly from the Figma file, including the interaction details rather than just the static layout.",
          ]}
        />
      </Panel>
    </ProjectPage>
  );
}
