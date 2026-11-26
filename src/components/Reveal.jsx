import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'

import { isLowPower } from '../lib/device'

const ease = [0.22, 1, 0.36, 1]
const dur = isLowPower ? 0.6 : 1

/** Splits text into words that slide up from a mask when scrolled into view. */
export function SplitReveal({ text, as: Tag = 'h2', className = '', delay = 0, stagger = 0.045, once = true }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once, margin: '-10% 0px' })
  const words = text.split(' ')
  return (
    <Tag ref={ref} className={`split ${className}`} aria-label={text}>
      {words.map((w, i) => (
        <span className="split__mask" key={i} aria-hidden="true">
          <motion.span
            className="split__word"
            initial={{ y: '110%', rotate: 4 }}
            animate={inView ? { y: '0%', rotate: 0 } : {}}
            transition={{ duration: dur, ease, delay: delay + i * stagger }}
          >
            {w}
          </motion.span>
          {i < words.length - 1 && ' '}
        </span>
      ))}
    </Tag>
  )
}

/** Fades & lifts any block into view. */
export function FadeIn({ children, delay = 0, y = 40, className = '', as = 'div' }) {
  const M = motion[as]
  return (
    <M
      className={className}
      initial={{ opacity: 0, y: isLowPower ? Math.min(y, 20) : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: dur, ease, delay: isLowPower ? Math.min(delay, 0.15) : delay }}
    >
      {children}
    </M>
  )
}

/** Paragraph whose words light up one by one as you scroll through it. */
export function ScrollWords({ text, className = '' }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] })
  const words = text.split(' ')
  return (
    <p ref={ref} className={`scroll-words ${className}`}>
      {words.map((w, i) => {
        const start = i / words.length
        const end = start + 1 / words.length
        return <Word key={i} progress={scrollYProgress} range={[start, end]} word={w} />
      })}
    </p>
  )
}

function Word({ progress, range, word }) {
  const opacity = useTransform(progress, range, [0.14, 1])
  const accent = /\*(.+)\*/.exec(word)
  return (
    <motion.span style={{ opacity }} className={accent ? 'accent-serif' : ''}>
      {accent ? accent[1] : word}{' '}
    </motion.span>
  )
}
