import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'
import { site } from '../data/site'
import Magnetic from '../components/Magnetic'
import SocialIcon from '../components/SocialIcon'
import { isLowPower } from '../lib/device'

const ease = [0.76, 0, 0.24, 1]
const soft = [0.22, 1, 0.36, 1]


export default function Hero({ ready }) {
  const ref = useRef(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const smx = useSpring(mx, { stiffness: 60, damping: 20 })
  const smy = useSpring(my, { stiffness: 60, damping: 20 })

  const personX = useTransform(smx, (v) => v * 18)
  const personY = useTransform(smy, (v) => v * 10)
  const wordX = useTransform(smx, (v) => v * -26)
  const glowX = useTransform(smx, (v) => `${50 + v * 12}%`)
  const glowY = useTransform(smy, (v) => `${45 + v * 12}%`)

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const frameScale = useTransform(scrollYProgress, [0, 1], [1, 0.9])
  const frameRadius = useTransform(scrollYProgress, [0, 1], [28, 60])
  // shrink towards the bottom edge instead of sliding up (so the cut-off bottom never shows)
  const personScale = useTransform(scrollYProgress, [0, 1], [1, 0.72])
  const wordScrollY = useTransform(scrollYProgress, [0, 1], ['0%', '40%'])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }

  const embers = useMemo(
    () =>
      Array.from({ length: isLowPower ? 0 : 22 }, (_, i) => ({
        left: Math.random() * 100,
        size: 2 + Math.random() * 4,
        dur: 6 + Math.random() * 8,
        delay: -Math.random() * 12,
        key: i,
      })),
    [],
  )

  // rotate the giant headline word
  const [wordIndex, setWordIndex] = useState(0)
  const firstRun = useRef(true)
  const word = site.heroWords[wordIndex]
  useEffect(() => {
    if (!ready) return
    const t = setTimeout(() => {
      firstRun.current = false
      setWordIndex((i) => (i + 1) % site.heroWords.length)
    }, firstRun.current ? 4200 : 3000)
    return () => clearTimeout(t)
  }, [ready, wordIndex])

  const go = ready ? 'show' : 'hide'

  return (
    <section className="hero" ref={ref} onMouseMove={isLowPower ? undefined : onMove}>
      <motion.div className="hero__frame" style={{ scale: frameScale, borderRadius: frameRadius }}>
        {/* ── animated golden background ── */}
        <motion.div
          className="hero__bg"
          initial={{ clipPath: 'inset(100% 0 0 0)' }}
          animate={ready ? { clipPath: 'inset(0% 0 0 0)' } : {}}
          transition={{ duration: 1.3, ease }}
        >
          <motion.div className="hero__glow" style={{ left: glowX, top: glowY }} />
          <div className="hero__arc hero__arc--1" />
          <div className="hero__arc hero__arc--2" />
          <div className="hero__blob" />
          <div className="hero__embers">
            {embers.map((e) => (
              <span
                key={e.key}
                style={{
                  left: `${e.left}%`,
                  width: e.size,
                  height: e.size,
                  animationDuration: `${e.dur}s`,
                  animationDelay: `${e.delay}s`,
                }}
              />
            ))}
          </div>
        </motion.div>

        {/* ── giant word ── */}
        <motion.div className="hero__headline" style={{ x: wordX, y: wordScrollY }}>
          <motion.span
            className="hero__kicker"
            initial={{ opacity: 0, x: -20 }}
            animate={ready ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: soft, delay: 0.5 }}
          >
            I build <i className="pulse-dot" />
          </motion.span>
          <h1 className="hero__word" aria-label={site.heroWords.join(', ')}>
            <AnimatePresence mode="wait">
              <span className="hero__word-inner" key={word}>
                {word.split('').map((c, i) => (
                  <span className="hero__mask" key={i}>
                    <motion.span
                      initial={{ y: '105%' }}
                      animate={ready ? { y: '0%' } : {}}
                      exit={{ y: '-105%' }}
                      transition={{
                        duration: 0.8,
                        ease: soft,
                        delay: (firstRun.current ? 0.55 : 0) + i * 0.045,
                      }}
                    >
                      {c === ' ' ? ' ' : c}
                    </motion.span>
                  </span>
                ))}
              </span>
            </AnimatePresence>
          </h1>
        </motion.div>

        {/* ── right dark panel ── */}
        <motion.div
          className="hero__panel"
          initial={{ clipPath: 'inset(0 0 0 100% round 28px)' }}
          animate={ready ? { clipPath: 'inset(0 0 0 0% round 28px)' } : {}}
          transition={{ duration: 1.2, ease, delay: 0.25 }}
        >
          <div className="hero__panel-lines" />
          <motion.div
            className="hero__avail"
            initial={{ opacity: 0, y: 30 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, ease: soft, delay: 1.2 }}
          >
            <span className="hero__avail-label">
              Available for <i className="pulse-dot" />
            </span>
            <strong>{site.availability}</strong>
          </motion.div>

          <motion.div
            className="hero__badge"
            initial={{ opacity: 0, scale: 0.6, rotate: -90 }}
            animate={ready ? { opacity: 1, scale: 1, rotate: 0 } : {}}
            transition={{ duration: 1.2, ease: soft, delay: 1.35 }}
          >
            <svg viewBox="0 0 120 120" className="hero__badge-ring">
              <defs>
                <path id="circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
              </defs>
              <text>
                <textPath href="#circle">SOFTWARE • WEB APPS • AI AGENTS • </textPath>
              </text>
            </svg>
            <span className="hero__badge-core">✦</span>
          </motion.div>

          <motion.div
            className="hero__testimonial"
            initial={{ opacity: 0, y: 40 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, ease: soft, delay: 1.5 }}
          >
            <span className="hero__quote">“</span>
            <p>{site.testimonial.quote}</p>
            <div className="hero__testimonial-foot">
              <div>
                <strong>{site.testimonial.name}</strong>
                <small>{site.testimonial.title}</small>
              </div>
              <span className="avatar avatar--lg" style={{ '--h': 24 }}>
                JC
              </span>
            </div>
          </motion.div>
        </motion.div>

        {/* ── the person ── */}
        <motion.div className="hero__person-wrap" style={{ x: personX, scale: personScale }}>
          {/* continuous gentle left ↔ right sway */}
          <motion.div
            animate={isLowPower ? undefined : { x: ['-6%', '6%'] }}
            transition={{ duration: 5, ease: 'easeInOut', repeat: Infinity, repeatType: 'mirror' }}
          >
            <motion.img
              src="/hero.png"
              alt={site.name}
              className="hero__person"
              style={{ y: personY }}
              initial={isLowPower ? { opacity: 0, y: 120 } : { opacity: 0, y: 120, scale: 1.08, filter: 'blur(12px)' }}
              animate={ready ? (isLowPower ? { opacity: 1, y: 0 } : { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }) : {}}
              transition={{ duration: 1.6, ease: soft, delay: 0.7 }}
            />
          </motion.div>
        </motion.div>

        {/* ── bottom-left content ── */}
        <motion.div className="hero__left" style={{ opacity: fade }}>
          <motion.p
            className="hero__tagline"
            variants={{ hide: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 1.1 } } }}
            initial="hide"
            animate={go}
          >
            {site.heroTagline.map((l) => (
              <span className="hero__mask" key={l}>
                <motion.span
                  style={{ display: 'block' }}
                  variants={{ hide: { y: '110%' }, show: { y: '0%', transition: { duration: 1, ease: soft } } }}
                >
                  {l}
                </motion.span>
              </span>
            ))}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, ease: soft, delay: 1.4 }}
          >
            <Magnetic>
              <Link to="/projects" className="btn btn--light">
                View work <span className="btn__arrow">↗</span>
              </Link>
            </Magnetic>
          </motion.div>

          <motion.div
            className="hero__trust"
            initial={{ opacity: 0 }}
            animate={ready ? { opacity: 1 } : {}}
            transition={{ duration: 1, delay: 1.7 }}
          >
            <p>Follow me</p>
            <div className="socials">
              {site.socials.map((s, i) => (
                <motion.a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  title={s.label}
                  className="social"
                  initial={{ scale: 0, rotate: -45 }}
                  animate={ready ? { scale: 1, rotate: 0 } : {}}
                  whileHover={{ y: -5, scale: 1.12, transition: { type: 'spring', stiffness: 400, damping: 15 } }}
                  whileTap={{ scale: 0.92 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 16, delay: 1.7 + i * 0.07 }}
                >
                  <SocialIcon name={s.label} />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero__scroll"
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : {}}
          transition={{ delay: 2 }}
        >
          <span>Scroll</span>
          <i />
        </motion.div>
      </motion.div>
    </section>
  )
}
