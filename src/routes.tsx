import { createBrowserRouter } from 'react-router'
import { Shell } from './components/layout/Shell'
import { Component as Home } from './pages/Home'

/** Mirrors omnis.gg routes 1:1 (docs/AUDIT.md §2). Pages export `Component` for lazy loading. */
export const router = createBrowserRouter([
  {
    path: '/',
    Component: Shell,
    HydrateFallback: () => null, // initial lazy route: keep the ink background while it loads
    children: [
      { index: true, Component: Home },
      { path: 'debates', lazy: () => import('./pages/Debates') },
      { path: 'comunidade', lazy: () => import('./pages/Comunidade') },
      { path: 'esports', lazy: () => import('./pages/Esports') },
      { path: 'esports/:game', lazy: () => import('./pages/Esports') },
      { path: 'curtos', lazy: () => import('./pages/Curtos') },
      { path: 'curtos/:id', lazy: () => import('./pages/Curtos') },
      { path: 'calls', lazy: () => import('./pages/Calls') },
      { path: 'calls/:room', lazy: () => import('./pages/Calls') },
      { path: 'u/:handle', lazy: () => import('./pages/Perfil') },
      { path: '*', lazy: () => import('./pages/NotFound') },
    ],
  },
])
