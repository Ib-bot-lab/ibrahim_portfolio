import { motion } from 'framer-motion'
import { isLowPower } from '../lib/device'

const ease = [0.76, 0, 0.24, 1]

/*
 * Desktop: the page slides in while gold + black panels sweep across.
 * Phones: moving a whole long page plus two full-screen panels is too heavy,
 * so the page just fades and a single panel sweeps quickly.
 */
const main = isLowPower
  ? {
      initial: { opacity: 0 },
      animate: { opacity: 1, transition: { duration: 0.35, delay: 0.15 } },
      exit: { opacity: 0, transition: { duration: 0.2 } },
    }
  : {
      initial: { opacity: 0, y: 60 },
      animate: { opacity: 1, y: 0, transition: { duration: 0.9, ease, delay: 0.35 } },
      exit: { opacity: 0, y: -40, transition: { duration: 0.5, ease } },
    }

/** Wraps every page. */
export default function PageTransition({ children, className = '' }) {
  return (
    <>
      <motion.main className={`page ${className}`} {...main}>
        {children}
      </motion.main>

      {isLowPower ? (
        <motion.div
          className="pt-panel pt-panel--dark"
          initial={{ scaleY: 1, transformOrigin: 'top' }}
          animate={{ scaleY: 0, transition: { duration: 0.4, ease } }}
          exit={{ scaleY: 1, transformOrigin: 'bottom', transition: { duration: 0.2, ease } }}
        />
      ) : (
        <>
          <motion.div
            className="pt-panel pt-panel--gold"
            initial={{ scaleY: 1, transformOrigin: 'top' }}
            animate={{ scaleY: 0, transition: { duration: 0.8, ease, delay: 0.1 } }}
            exit={{ scaleY: 1, transformOrigin: 'bottom', transition: { duration: 0.6, ease } }}
          />
          <motion.div
            className="pt-panel pt-panel--dark"
            initial={{ scaleY: 1, transformOrigin: 'top' }}
            animate={{ scaleY: 0, transition: { duration: 0.8, ease, delay: 0.2 } }}
            exit={{ scaleY: 1, transformOrigin: 'bottom', transition: { duration: 0.6, ease, delay: 0.08 } }}
          />
        </>
      )}
    </>
  )
}
