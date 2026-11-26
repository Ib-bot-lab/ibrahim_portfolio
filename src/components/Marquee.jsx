import { useRef } from 'react'
import { motion, useScroll, useTransform, useVelocity, useSpring } from 'framer-motion'
import { isLowPower } from '../lib/device'

/** Infinite marquee that also skews with scroll velocity. */
export default function Marquee({ items, reverse = false, outline = false }) {
  const { scrollY } = useScroll()
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 300 })
  const skew = useTransform(velocity, [-2000, 2000], [-8, 8])
  const ref = useRef(null)
  const row = [...items, ...items]

  return (
    <div className={`marquee ${outline ? 'marquee--outline' : ''}`} ref={ref}>
      <motion.div className={`marquee__track ${reverse ? 'is-reverse' : ''}`} style={isLowPower ? undefined : { skewX: skew }}>
        {[0, 1].map((k) => (
          <div className="marquee__group" key={k} aria-hidden={k === 1}>
            {row.map((t, i) => (
              <span className="marquee__item" key={i}>
                {t}
                <i className="marquee__star">✦</i>
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  )
}
