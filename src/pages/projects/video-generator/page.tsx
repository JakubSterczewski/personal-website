import { Callout, Diagram, Notes, Panel, Prose, Split } from '../../../components/project/body'
import ProjectPage from '../../../components/project/ProjectPage'
import meta from './meta'

export default function VideoGeneratorPage() {
  return (
    <ProjectPage {...meta}>
      <Diagram
        lines={[
          'Browser ──▶ Next.js ──▶ Supabase   (record, status)',
          '              │',
          '              └──▶ Redis ◀──▶ Worker ──▶ ElevenLabs  (speech)',
          '                                 │ ──▶ MuseTalk    (lip-sync)',
          '                                 │ ──▶ FFmpeg      (MP4 9:16)',
          '                                 └──▶ Supabase     (files, done)',
        ]}
      />

      <Prose>
        A Next.js application that generates UGC-style videos end to end: pick or upload an avatar,
        pick an ElevenLabs voice, write the line, and a background worker returns a rendered 9:16
        MP4. Rendering takes minutes, so nothing happens inside the HTTP request — the web layer
        only enqueues work and the queue owns the rest.
      </Prose>

      <Panel title="Architecture">
        <Notes
          items={[
            'Five-process architecture: Next.js web layer, BullMQ worker pool, Redis queue, a local MuseTalk lip-sync server, and Supabase for Postgres, Auth and Storage.',
            'Deployed with pm2 under a dedicated namespace so process commands never touch other apps on the same server.',
          ]}
        />
      </Panel>

      <Split>
        <Panel title="Durability">
          <Notes
            items={[
              'Jobs survive restarts. Redis runs with AOF persistence, stalled jobs are re-queued when a worker dies, and a pg_cron sweep fails records that get stuck anyway.',
              'Graceful degradation: if Redis is unreachable the route gives up after 5s and marks the record failed instead of leaving it queued forever.',
            ]}
          />
        </Panel>

        <Panel title="Throughput">
          <Notes
            items={[
              'Per-queue concurrency limits (video vs. avatar) because MuseTalk on CPU renders exactly one video at a time — more workers would only deepen the queue.',
            ]}
          />
        </Panel>
      </Split>

      <Callout>
        Retries are credit-aware: a retried video reuses the audio already generated, so ElevenLabs
        is never billed twice for the same job.
      </Callout>
    </ProjectPage>
  )
}
