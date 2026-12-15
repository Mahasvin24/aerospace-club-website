import { matchPath, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { useEffect, useRef } from 'react'
import Header from './components/Header'
import AboutPage from './pages/AboutPage'
import FleetPage from './pages/FleetPage'
import HomePage from './pages/HomePage'
import JoinPage from './pages/JoinPage'
import SponsorsPage from './pages/SponsorsPage'
import TeamPage, { TeamProfilePage } from './pages/TeamPage'
import { findOfficer } from './pages/teamMembers'

const pageTitles: Record<string, string> = {
  '/': 'Santa Barbara Aeronautics',
  '/about': 'About — Santa Barbara Aeronautics',
  '/our-fleet': 'Our Fleet — Santa Barbara Aeronautics',
  '/team': 'Team — Santa Barbara Aeronautics',
  '/join': 'Join — Santa Barbara Aeronautics',
  '/sponsors': 'Sponsors — Santa Barbara Aeronautics',
}

function App() {
  const { pathname, hash } = useLocation()
  const previousPath = useRef(pathname)
  const rosterAnchor = pathname === '/team' && hash.startsWith('#officer-') ? hash.slice(1) : ''

  useEffect(() => {
    const officer = findOfficer(matchPath('/team/:memberSlug', pathname)?.params.memberSlug)
    document.title = officer
      ? `${officer.name} — Santa Barbara Aeronautics`
      : pageTitles[pathname] ?? 'Santa Barbara Aeronautics'

    const rosterLink = rosterAnchor ? document.getElementById(rosterAnchor) : null
    if (rosterLink) rosterLink.scrollIntoView({ block: 'center', behavior: 'instant' })
    else window.scrollTo({ top: 0, behavior: 'instant' })

    if (rosterLink || previousPath.current !== pathname) {
      previousPath.current = pathname
      const frame = requestAnimationFrame(() => {
        const target = rosterLink ?? document.getElementById('main-content')
        target?.focus({ preventScroll: true })
      })
      return () => cancelAnimationFrame(frame)
    }
  }, [pathname, rosterAnchor])

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/our-fleet" element={<FleetPage />} />
        <Route path="/team" element={<TeamPage />} />
        <Route path="/team/:memberSlug" element={<TeamProfilePage />} />
        <Route path="/join" element={<JoinPage />} />
        <Route path="/sponsors" element={<SponsorsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}

export default App
