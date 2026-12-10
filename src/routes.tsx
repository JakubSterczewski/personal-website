import { createBrowserRouter } from 'react-router-dom'
import Root from './components/layout/Root'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import { projectRoutes } from './pages/projects/routes'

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
        ...projectRoutes,
        { path: '*', element: <NotFound /> },
      ],
    },
  ],
  { basename },
)
