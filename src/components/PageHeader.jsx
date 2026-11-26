import { motion } from 'framer-motion'

const soft = [0.22, 1, 0.36, 1]

/** Big animated title used at the top of inner pages. */
export default function PageHeader({ eyebrow, title, serif, children }) {
  return (
    <header className="page-header container">
      <div className="page-header__glow" />
      <motion.span
        className="eyebrow eyebrow--gold"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.7 }}
      >
        {eyebrow}
      </motion.span>
      <h1 className="page-header__title">
        {title.split('').map((c, i) => (
          <span className="hero__mask" key={i}>
            <motion.span
              initial={{ y: '105%' }}
              animate={{ y: 0 }}
              transition={{ duration: 1.1, ease: soft, delay: 0.6 + i * 0.04 }}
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
            transition={{ duration: 1.1, ease: soft, delay: 1 }}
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
          transition={{ duration: 1, ease: soft, delay: 1.1 }}
        >
          {children}
        </motion.div>
      )}
    </header>
  )
}
