import { motion } from 'framer-motion'

const ease = [0.76, 0, 0.24, 1]

/** Wraps every page: gold + black panels sweep across on route change. */
export default function PageTransition({ children, className = '' }) {
  return (
    <>
      <motion.main
        className={`page ${className}`}
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0, transition: { duration: 0.9, ease, delay: 0.35 } }}
        exit={{ opacity: 0, y: -40, transition: { duration: 0.5, ease } }}
      >
        {children}
      </motion.main>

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
  )
}
