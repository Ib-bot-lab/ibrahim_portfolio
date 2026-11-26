import { Suspense, lazy, useEffect, useState } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Lenis from 'lenis'

import Preloader from './components/Preloader'
import Cursor from './components/Cursor'
import Navbar from './components/Navbar'
import Grain from './components/Grain'

import Home from './pages/Home'
import About from './pages/About'
import Projects from './pages/Projects'
import ProjectDetail from './pages/ProjectDetail'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

// Admin pages load only when someone opens them
const AdminLogin = lazy(() => import('./pages/AdminLogin'))
const Admin = lazy(() => import('./pages/Admin'))
import { useAuth } from './context/AuthContext'
import { isLowPower } from './lib/device'

export let lenis = null

function Protected({ children }) {
  const { user, ready } = useAuth()
  if (!ready) return <div className="admin-loading">Checking access…</div>
  return user ? children : <Navigate to="/admin/login" replace />
}

export default function App() {
  const location = useLocation()
  const isAdmin = location.pathname.startsWith('/admin')
  const [loaded, setLoaded] = useState(() => sessionStorage.getItem('loaded') === '1')

  // Smooth scrolling (disabled inside the admin area for normal form scrolling)
  useEffect(() => {
    // Phones already scroll smoothly natively; Lenis only adds a constant rAF loop there
    if (isAdmin || isLowPower) return
    lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) })
    let id
    const raf = (time) => {
      lenis.raf(time)
      id = requestAnimationFrame(raf)
    }
    id = requestAnimationFrame(raf)
    return () => {
      cancelAnimationFrame(id)
      lenis.destroy()
      lenis = null
    }
  }, [isAdmin])

  useEffect(() => {
    document.body.style.overflow = loaded ? '' : 'hidden'
  }, [loaded])

  const finishLoading = () => {
    sessionStorage.setItem('loaded', '1')
    setLoaded(true)
  }

  return (
    <>
      {!loaded && !isAdmin && <Preloader onDone={finishLoading} />}
      <Cursor />
      {!isLowPower && <Grain />}
      {!isAdmin && <Navbar />}

      <AnimatePresence
        mode="wait"
        onExitComplete={() => {
          window.scrollTo(0, 0)
          lenis?.scrollTo(0, { immediate: true })
        }}
      >
        <Suspense fallback={<div className="admin-loading">Loading…</div>} key={location.pathname}>
        <Routes location={location}>
          <Route path="/" element={<Home ready={loaded} />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<ProjectDetail />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route
            path="/admin"
            element={
              <Protected>
                <Admin />
              </Protected>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
        </Suspense>
      </AnimatePresence>
    </>
  )
}
