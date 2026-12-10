import type { ProjectMeta } from '../../../data/projects'

const meta: ProjectMeta = {
  id: 'wardrobe-app',
  title: 'Wardrobe — Outfits Mobile App',
  hook: 'React Native app for cataloguing a wardrobe and sharing outfits, with its own Supabase backend and admin panel.',
  category: 'web',
  featured: true,
  startedAt: '2025',
  endedAt: 'present',
  stack: [
    'React Native',
    'Expo SDK 57',
    'TypeScript',
    'Supabase',
    'PostgreSQL RLS',
    'Figma',
  ],
  links: {
    youtube: 'https://www.youtube.com/watch?v=LYOAIZwsDiQ',
    figma: 'https://www.figma.com/design/2Yv2WxL7ICoVkFd4m2LOzE/Untitled?node-id=0-1&t=28jKpwNNg01pmE3S-1',
  },
  privateSource: true,
  images: [
    '/thumbs/LYOAIZwsDiQ.jpg',
  ],
}

export default meta
