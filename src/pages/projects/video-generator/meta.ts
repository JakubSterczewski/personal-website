import type { ProjectMeta } from '../../../data/projects'

const meta: ProjectMeta = {
  id: 'video-generator',
  title: 'AI UGC Video Generator',
  hook: 'Distributed pipeline that turns a script and an avatar photo into a lip-synced vertical video.',
  category: 'web',
  featured: true,
  startedAt: '2025',
  endedAt: 'present',
  stack: [
    'Next.js',
    'TypeScript',
    'Supabase',
    'Redis',
    'BullMQ',
    'ElevenLabs API',
    'MuseTalk',
    'FFmpeg',
    'Docker',
    'pm2',
  ],
  links: {},
  privateSource: true,
  stages: [
    'Next.js',
    'Redis',
    'Node.js',
    'ElevenLabs',
    'MuseTalk',
    'FFmpeg',
    'Supabase',
  ],
}

export default meta
