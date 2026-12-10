import { createBrowserRouter } from 'react-router-dom'
import Root from './components/Root'
import Home from './components/Home'
import NotFound from './components/NotFound'
import ProjectRoute from './components/project/ProjectRoute'

/**
 * The whole route table. `BASE_URL` lets the site live in a subdirectory (set
 * `base` in vite.config.ts) without any route here knowing about it.
 */
const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/'

export const router = createBrowserRouter(
  [
    {
      path: '/',
      element: <Root />,
      children: [
        { index: true, element: <Home /> },
        { path: 'projects/:id', element: <ProjectRoute /> },
        { path: '*', element: <NotFound /> },
      ],
    },
  ],
  { basename },
)
