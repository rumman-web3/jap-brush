import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { useLenis } from './lib/useLenis.js'
import { useScrollReveal } from './hooks/useScrollReveal.js'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import GrainOverlay from './components/GrainOverlay.jsx'

export default function App() {
  const { pathname } = useLocation()

  useLenis()
  // re-scan reveal targets whenever the route changes
  useScrollReveal(pathname)

  // reset scroll to top on navigation
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only">
        本文へスキップ
      </a>
      <Navbar />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <GrainOverlay />
    </>
  )
}
