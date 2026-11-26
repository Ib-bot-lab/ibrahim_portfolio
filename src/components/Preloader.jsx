import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { site } from '../data/site'

const ease = [0.76, 0, 0.24, 1]

export default function Preloader({ onDone }) {
  const [count, setCount] = useState(0)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    let n = 0
    const tick = () => {
      n += Math.max(1, Math.round((100 - n) / 9))
      if (n >= 100) {
        setCount(100)
        setTimeout(() => setLeaving(true), 350)
        setTimeout(onDone, 1350)
        return
      }
      setCount(n)
      t = setTimeout(tick, 40 + Math.random() * 70)
    }
    let t = setTimeout(tick, 300)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <motion.div
      className="preloader"
      initial={{ clipPath: 'inset(0 0 0% 0)' }}
      animate={leaving ? { clipPath: 'inset(0 0 100% 0)' } : {}}
      transition={{ duration: 1, ease }}
    >
      <div className="preloader__center">
        <motion.span
          className="preloader__logo"
          initial={{ y: '110%' }}
          animate={{ y: leaving ? '-110%' : '0%' }}
          transition={{ duration: 0.9, ease }}
        >
          {site.name.split(' ')[0]}
          <em>.dev</em>
        </motion.span>
      </div>
      <div className="preloader__bar">
        <motion.div className="preloader__fill" animate={{ scaleX: count / 100 }} transition={{ ease: 'easeOut' }} />
      </div>
      <div className="preloader__meta">
        <span>Portfolio ©{new Date().getFullYear()}</span>
        <span>{site.role}</span>
      </div>
      <div className="preloader__count">{String(count).padStart(3, '0')}</div>
    </motion.div>
  )
}
