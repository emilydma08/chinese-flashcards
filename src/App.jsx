import { useEffect } from 'react'
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router'
import Nav from './components/Nav.jsx'
import { updateBadge } from './lib/badge.js'
import { dueCount } from './lib/schedule.js'
import Home from './pages/Home.jsx'
import Practice from './pages/Practice.jsx'
import Sets from './pages/Sets.jsx'
import Settings from './pages/Settings.jsx'
import SignIn from './pages/SignIn.jsx'
import { useProgress } from './storage/useProgress.jsx'

function ScrollToTop() {
  const { pathname } = useLocation()
  /* Braces matter: scrollTo returns a promise in newer browsers, and React would
     mistake a returned value for a cleanup function. */
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function Message({ children }) {
  return (
    <main className="wrap">
      <p className="notice">{children}</p>
    </main>
  )
}

export default function App() {
  const { status, state, today, error } = useProgress()
  const due = status === 'ready' ? dueCount(state, today) : null

  useEffect(() => {
    if (due !== null) updateBadge(due)
  }, [due])

  if (status === 'signedOut') return <SignIn />
  if (status === 'loading') return <Message>Loading your progress…</Message>
  if (status === 'waiting') {
    return <Message>Connect to the internet once to load your progress on this device. After that it works offline.</Message>
  }
  if (status === 'error') {
    return <Message>Your progress couldn’t be loaded ({error}). Reload the page to try again.</Message>
  }

  /* HashRouter keeps the page in the part of the address after "#", because GitHub
     Pages would answer "not found" if /practice were refreshed as a real path. */
  return (
    <HashRouter>
      <ScrollToTop />
      <Nav />
      <main className="wrap">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/practice/:week?" element={<Practice />} />
          <Route path="/sets" element={<Sets />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </HashRouter>
  )
}
