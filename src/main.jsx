import { StrictMode, lazy, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import Home from './pages/Home.jsx'

// Home is eager (first paint); the rest are lazy for a lean initial bundle.
const Story = lazy(() => import('./pages/Story.jsx'))
const Artisans = lazy(() => import('./pages/Artisans.jsx'))
const Process = lazy(() => import('./pages/Process.jsx'))
const Collection = lazy(() => import('./pages/Collection.jsx'))
const Contact = lazy(() => import('./pages/Contact.jsx'))
const About = lazy(() => import('./pages/About.jsx'))
const Privacy = lazy(() => import('./pages/Privacy.jsx'))
const Terms = lazy(() => import('./pages/Terms.jsx'))
const NotFound = lazy(() => import('./pages/NotFound.jsx'))

const fallback = (
  <div
    style={{
      minHeight: '60vh',
      display: 'grid',
      placeItems: 'center',
      color: '#746b63',
      fontFamily: 'serif',
      letterSpacing: '0.3em',
    }}
  >
    …
  </div>
)

const withSuspense = (el) => <Suspense fallback={fallback}>{el}</Suspense>

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: 'story', element: withSuspense(<Story />) },
      { path: 'artisans', element: withSuspense(<Artisans />) },
      { path: 'process', element: withSuspense(<Process />) },
      { path: 'collection', element: withSuspense(<Collection />) },
      { path: 'contact', element: withSuspense(<Contact />) },
      { path: 'about', element: withSuspense(<About />) },
      { path: 'privacy', element: withSuspense(<Privacy />) },
      { path: 'terms', element: withSuspense(<Terms />) },
      { path: '*', element: withSuspense(<NotFound />) },
    ],
  },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
