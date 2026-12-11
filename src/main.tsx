import { StrictMode } from 'react'
import { hydrateRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import { routes } from './routes'

// `BASE_URL` lets the site live in a subdirectory (set `base` in
// vite.config.ts) without any route knowing about it.
const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/'

const router = createBrowserRouter(routes, { basename })

// hydrateRoot, not createRoot: the markup is already on the page, written by
// scripts/prerender.mjs. createRoot would discard it and rebuild from
// scratch, which is the delay prerendering exists to remove.
hydrateRoot(
  document.getElementById('root')!,
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
