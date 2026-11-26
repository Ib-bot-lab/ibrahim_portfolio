import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { site } from '../data/site'
import { isLowPower } from '../lib/device'

const links = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'Work' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

const ease = [0.76, 0, 0.24, 1]

// Desktop: circular reveal. Phones: animating clip-path repaints the whole
// screen every frame, so use a GPU-friendly fade + slide instead.
const menuAnim = isLowPower
  ? {
      initial: { opacity: 0, y: -24 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: -24 },
      transition: { duration: 0.3, ease: 'easeOut' },
    }
  : {
      initial: { clipPath: 'circle(0% at calc(100% - 60px) 50px)' },
      animate: { clipPath: 'circle(150% at calc(100% - 60px) 50px)' },
      exit: { clipPath: 'circle(0% at calc(100% - 60px) 50px)' },
      transition: { duration: 0.9, ease },
    }
const itemDelay = isLowPower ? 0.08 : 0.25
const itemStep = isLowPower ? 0.04 : 0.07
const itemDuration = isLowPower ? 0.45 : 0.8

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const location = useLocation()

  useEffect(() => setOpen(false), [location.pathname])

  useEffect(() => {
    let last = window.scrollY
    let ticking = false
    const update = () => {
      ticking = false
      const y = window.scrollY
      setScrolled(y > 40)
      setHidden(y > last && y > 300)
      last = y
    }
    // at most one update per frame
    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(update)
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header className={`nav ${scrolled ? 'is-scrolled' : ''} ${hidden && !open ? 'is-hidden' : ''}`}>
        <Link to="/" className="nav__logo" aria-label="Home">
          <span className="nav__mark">i</span>
          <span>{site.shortName}</span>
        </Link>

        <nav className="nav__pill">
          {links.slice(1).map((l) => (
            <NavLink key={l.to} to={l.to} className="nav__link">
              <span data-text={l.label}>{l.label}</span>
            </NavLink>
          ))}
          <button className={`nav__burger ${open ? 'is-open' : ''}`} onClick={() => setOpen((o) => !o)} aria-label="Menu">
            <i />
            <i />
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div className="menu" {...menuAnim}>
            {!isLowPower && <div className="menu__glow" />}
            <ul className="menu__list">
              {links.map((l, i) => (
                <li key={l.to} className="menu__item">
                  <motion.div
                    initial={{ y: '110%' }}
                    animate={{ y: 0 }}
                    exit={{ y: '110%' }}
                    transition={{ duration: itemDuration, ease, delay: itemDelay + i * itemStep }}
                  >
                    <NavLink to={l.to} className="menu__link">
                      <small>0{i + 1}</small>
                      {l.label}
                    </NavLink>
                  </motion.div>
                </li>
              ))}
            </ul>
            <motion.div
              className="menu__foot"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: isLowPower ? 0.2 : 0.6 } }}
              exit={{ opacity: 0 }}
            >
              <a href={`mailto:${site.email}`}>{site.email}</a>
              <div className="menu__socials">
                {site.socials.map((s) => (
                  <a key={s.label} href={s.url} target="_blank" rel="noreferrer">
                    {s.label}
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
