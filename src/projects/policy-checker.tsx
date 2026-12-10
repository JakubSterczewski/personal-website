import { Callout, Panel, Notes, Prose, Split } from '../components/project/body'

/**
 * Write-up for /projects/policy-checker.
 *
 * Two separate subjects here — how a request is evaluated, and how the result
 * is stored — so they get a heading each rather than being read as one list.
 */
export default function PolicyChecker() {
  return (
    <>
      <Prose>
        A fullstack Next.js tool that evaluates purchase requests against a configurable policy
        rule set and routes them to the right approvers. Built MVP-first, with every architectural
        decision written down and justified in the repository rather than left implicit in the code.
      </Prose>

      <Panel title="Rule engine">
        <Notes
          items={[
            'Rules are authored through a condition builder with composable effects (REQUIRE_REVIEW, REJECT, REQUIRE_FIELD). Overlapping rules all evaluate, and the engine resolves to the most severe outcome.',
            'Multi-group approval instead of a single approver, so sickness or turnover cannot deadlock the process. One reviewer can clear several groups at once; any rejection ends the flow immediately.',
          ]}
        />
      </Panel>

      <Split>
        <Panel title="Data model">
          <Notes
            items={[
              'Evaluation history is stored twice on purpose: a frozen JSON snapshot that survives later schema changes, plus normalised per-rule rows that make "which rule rejects most often" a plain SQL query.',
            ]}
          />
        </Panel>

        <Panel title="Attachments">
          <Notes
            items={[
              'Attachments on S3-compatible Supabase Storage with an explicit allow-list (PDF, images, Office documents) and a 10 MB cap; archives and executables are excluded to keep the attack surface small.',
            ]}
          />
        </Panel>
      </Split>

      <Callout>
        Fullstack Next.js with Server Actions over a separate NestJS backend — the application layer
        is already isolated from the UI, so extracting a service later needs no rewrite of the
        business logic.
      </Callout>
    </>
  )
}
