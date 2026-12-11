import { Notes, Panel, Prose } from "../../../components/project/body";
import ProjectPage from "../../../components/project/ProjectPage";
import meta from "./meta";

export default function TurtleBridgePage() {
  return (
    <ProjectPage {...meta}>
      <Prose>
        A Java desktop implementation of a classic arcade game, written to be
        read as much as played. The layering is explicit: game logic,
        presentation and assets live in separate packages that communicate
        through custom event interfaces.
      </Prose>

      <Panel title="Engineering notes">
        <Notes
          items={[
            "Simplified MVC: p02.game is the model, p02.pres the view, and controller duties split between the game thread and UI event handlers.",
            "Thread-based game loop (GameThread) driving state updates and rendering independently of the Swing event thread.",
            "Event-driven design built on custom interfaces - StartListener, TickListener, EndListener.",
            "Board abstraction plus a custom renderer over Swing table models, including a reusable seven-segment score display.",
          ]}
        />
      </Panel>
    </ProjectPage>
  );
}
