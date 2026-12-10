import type { ProjectMeta } from '../../../data/projects'

const meta: ProjectMeta = {
  id: 'policy-checker',
  title: 'Policy Checker',
  hook: 'Procurement approval engine: configurable rules, multi-group sign-off and an immutable evaluation history.',
  category: 'web',
  featured: true,
  startedAt: '2025',
  stack: [
    'Next.js',
    'App Router',
    'Server Actions',
    'TypeScript',
    'Supabase',
    'PostgreSQL',
  ],
  links: {
    github: 'https://github.com/JakubSterczewski/PolicyChecker',
  },
  stages: [
    'Request',
    'Rule engine',
    'Effects',
    'Approval groups',
    'Snapshot',
    'PostgreSQL',
  ],
}

export default meta
