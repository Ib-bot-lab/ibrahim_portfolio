import { motion } from 'framer-motion'

import { isLowPower } from '../lib/device'

const soft = [0.22, 1, 0.36, 1]
// phones: start sooner so the page doesn't feel stuck
const d = isLowPower ? 0.25 : 0.6
const dur = isLowPower ? 0.7 : 1.1

/** Big animated title used at the top of inner pages. */
export default function PageHeader({ eyebrow, title, serif, children }) {
  return (
    <header className="page-header container">
      {!isLowPower && <div className="page-header__glow" />}
      <motion.span
        className="eyebrow eyebrow--gold"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: d + 0.1 }}
      >
        {eyebrow}
      </motion.span>
      <h1 className="page-header__title">
        {title.split('').map((c, i) => (
          <span className="hero__mask" key={i}>
            <motion.span
              initial={{ y: '105%' }}
              animate={{ y: 0 }}
              transition={{ duration: dur, ease: soft, delay: d + i * (isLowPower ? 0.025 : 0.04) }}
            >
              {c === ' ' ? ' ' : c}
            </motion.span>
          </span>
        ))}
        {serif && (
          <motion.em
            className="page-header__serif"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: dur, ease: soft, delay: d + 0.4 }}
          >
            {serif}
          </motion.em>
        )}
      </h1>
      {children && (
        <motion.div
          className="page-header__sub"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: dur, ease: soft, delay: d + 0.5 }}
        >
          {children}
        </motion.div>
      )}
    </header>
  )
}
