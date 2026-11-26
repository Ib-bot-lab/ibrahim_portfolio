import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { site } from '../data/site'

const links = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'Work' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

const ease = [0.76, 0, 0.24, 1]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const location = useLocation()

  useEffect(() => setOpen(false), [location.pathname])

  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 40)
      setHidden(y > last && y > 300)
      last = y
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
          <motion.div
            className="menu"
            initial={{ clipPath: 'circle(0% at calc(100% - 60px) 50px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 60px) 50px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 60px) 50px)' }}
            transition={{ duration: 0.9, ease }}
          >
            <div className="menu__glow" />
            <ul className="menu__list">
              {links.map((l, i) => (
                <li key={l.to} className="menu__item">
                  <motion.div
                    initial={{ y: '110%' }}
                    animate={{ y: 0 }}
                    exit={{ y: '110%' }}
                    transition={{ duration: 0.8, ease, delay: 0.25 + i * 0.07 }}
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
              animate={{ opacity: 1, transition: { delay: 0.6 } }}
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
