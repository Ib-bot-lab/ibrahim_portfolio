import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView } from 'framer-motion'
import { aiServices } from '../data/site'
import { SplitReveal, FadeIn } from '../components/Reveal'
import { isLowPower } from '../lib/device'

/* ── tiny inline icons ── */
const icons = {
  agent: <path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1M12 8a4 4 0 100 8 4 4 0 000-8z" />,
  assistant: <path d="M12 3a7 7 0 00-7 7v3l-2 3h18l-2-3v-3a7 7 0 00-7-7zM9 19a3 3 0 006 0" />,
  chat: <path d="M4 5h16v11H8l-4 4V5zM8 10h8M8 13h5" />,
  rag: <path d="M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zm0 0v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" />,
  flow: <path d="M5 4h5v5H5zM14 15h5v5h-5zM7.5 9v4a2 2 0 002 2H14M14 6.5h3a2 2 0 012 2V15" />,
  plug: <path d="M9 2v5M15 2v5M6 7h12v4a6 6 0 01-12 0V7zM12 17v5" />,
}

const script = [
  { from: 'user', text: 'Can you find our top 3 churn reasons from last month’s tickets?' },
  { from: 'ai', text: 'Analysing 1,284 tickets… done. Top reasons: 1) slow onboarding, 2) missing integrations, 3) billing confusion.' },
  { from: 'user', text: 'Draft a fix plan and create tasks in Linear.' },
  { from: 'ai', text: 'Done ✓ Created 6 tasks, assigned owners and drafted a summary for the team channel.' },
]

function ChatDemo() {
  const ref = useRef(null)
  const inView = useInView(ref, { margin: '-20% 0px' })
  const [shown, setShown] = useState(0)
  const [typing, setTyping] = useState(false)

  useEffect(() => {
    if (!inView) return
    if (shown >= script.length) {
      const t = setTimeout(() => setShown(0), 4000)
      return () => clearTimeout(t)
    }
    const next = script[shown]
    setTyping(next.from === 'ai')
    const t = setTimeout(
      () => {
        setTyping(false)
        setShown((s) => s + 1)
      },
      next.from === 'ai' ? 1700 : 900,
    )
    return () => clearTimeout(t)
  }, [inView, shown])

  return (
    <div className="chat" ref={ref}>
      <div className="chat__head">
        <span className="chat__avatar">✦</span>
        <div>
          <strong>Atlas Agent</strong>
          <small>
            <i className="pulse-dot" /> online — using 4 tools
          </small>
        </div>
      </div>
      <div className="chat__body">
        <AnimatePresence initial={false}>
          {script.slice(0, shown).map((m, i) => (
            <motion.div
              key={`${i}-${m.text}`}
              className={`bubble bubble--${m.from}`}
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              {m.text}
            </motion.div>
          ))}
          {typing && (
            <motion.div
              key="typing"
              className="bubble bubble--ai bubble--typing"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <i />
              <i />
              <i />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <div className="chat__input">
        <span>Ask the agent anything…</span>
        <b>↵</b>
      </div>
    </div>
  )
}

function NeuralBg() {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    let w, h
    let raf = 0
    let visible = false
    const dpr = isLowPower ? 1 : Math.min(window.devicePixelRatio, 2)
    const nodes = Array.from({ length: isLowPower ? 18 : 46 }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.0006,
      vy: (Math.random() - 0.5) * 0.0006,
    }))
    const resize = () => {
      w = canvas.offsetWidth
      h = canvas.offsetHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    const draw = (t) => {
      ctx.clearRect(0, 0, w, h)
      for (const n of nodes) {
        n.x += n.vx
        n.y += n.vy
        if (n.x < 0 || n.x > 1) n.vx *= -1
        if (n.y < 0 || n.y > 1) n.vy *= -1
      }
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i]
          const b = nodes[j]
          const dx = (a.x - b.x) * w
          const dy = (a.y - b.y) * h
          const d = Math.hypot(dx, dy)
          if (d < 170) {
            ctx.strokeStyle = `rgba(245,158,43,${(1 - d / 170) * 0.22})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(a.x * w, a.y * h)
            ctx.lineTo(b.x * w, b.y * h)
            ctx.stroke()
          }
        }
      }
      nodes.forEach((n, i) => {
        const pulse = 1.5 + Math.sin(t / 600 + i) * 1
        ctx.fillStyle = 'rgba(255,180,90,0.8)'
        ctx.beginPath()
        ctx.arc(n.x * w, n.y * h, pulse, 0, Math.PI * 2)
        ctx.fill()
      })
      raf = visible ? requestAnimationFrame(draw) : 0
    }
    resize()
    // Only animate while the section is on screen
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible && !raf) raf = requestAnimationFrame(draw)
    })
    io.observe(canvas)
    window.addEventListener('resize', resize)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])
  return <canvas ref={ref} className="ai__canvas" />
}

function SpotCard({ item, i }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
  }
  return (
    <FadeIn delay={i * 0.07}>
      <div className="ai-card" onMouseMove={onMove}>
        <svg viewBox="0 0 24 24" className="ai-card__icon" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          {icons[item.icon]}
        </svg>
        <h4>{item.title}</h4>
        <p>{item.text}</p>
      </div>
    </FadeIn>
  )
}

export default function AISection() {
  return (
    <section className="ai section">
      <NeuralBg />
      <div className="ai__fade" />
      <div className="container ai__inner">
        <div className="ai__top">
          <div>
            <span className="eyebrow eyebrow--gold">( Beyond code )</span>
            <h2 className="h1 ai__title">
              <SplitReveal as="span" text="I also build" />
              <br />
              <span className="ai__gradient">
                <SplitReveal as="span" text="AI that works." delay={0.2} />
              </span>
            </h2>
            <FadeIn delay={0.2}>
              <p className="lead">
                AI agents, assistants and chatbots that plug into your tools, understand your data and take real
                action, built with production-grade reliability, guardrails and evaluation.
              </p>
            </FadeIn>
            <FadeIn delay={0.3} className="ai__chips">
              {['LLM Agents', 'Tool Calling', 'RAG', 'Voice', 'Evaluations', 'Guardrails'].map((c) => (
                <span key={c} className="tag tag--gold">
                  {c}
                </span>
              ))}
            </FadeIn>
          </div>
          <FadeIn delay={0.15}>
            <ChatDemo />
          </FadeIn>
        </div>

        <div className="ai__grid">
          {aiServices.map((s, i) => (
            <SpotCard key={s.title} item={s} i={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
