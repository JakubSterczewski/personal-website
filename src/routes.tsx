import type { RouteObject } from 'react-router-dom'
import Root from './components/layout/Root'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import { projectRoutes } from './pages/projects/routes'

/**
 * The whole route table, as plain data.
 *
 * Deliberately no router here. `createBrowserRouter` reads `document` the
 * moment it is called, so building one at module scope would break the
 * prerender, which imports this file in Node. The browser builds its router
 * in main.tsx; the prerender builds a static one from the same array, so
 * neither can render a route the other does not have.
 */
export const routes: RouteObject[] = [
  {
    path: '/',
    element: <Root />,
    children: [
      { index: true, element: <Home /> },
      ...projectRoutes,
      { path: '*', element: <NotFound /> },
    ],
  },
]
