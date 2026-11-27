import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { profile } from '../data/profile'

const lines = [
  '> booting portfolio.exe',
  '> loading python Â· c++ Â· javascript Â· c#',
  '> training curiosity... done',
]
const DURATION = 4600
const KEY = 'on-intro-seen'

// Pseudo-random but stable node field for the intro backdrop
const nodes = Array.from({ length: 26 }, (_, i) => ({
  x: ((i * 137.5) % 100),
  y: ((i * 61.8 + 13) % 100),
}))
const links = []
nodes.forEach((a, i) => nodes.slice(i + 1).forEach((b, j) => {
  const d = Math.hypot(a.x - b.x, a.y - b.y)
  if (d < 24) links.push({ a, b, k: `${i}-${j}`, d })
}))

export default function Intro({ onDone }) {
  const [visible, setVisible] = useState(() => {
    try { return !sessionStorage.getItem(KEY) && !window.matchMedia('(prefers-reduced-motion: reduce)').matches } catch { return true }
  })
  const [progress, setProgress] = useState(0)

  const finish = () => {
    try { sessionStorage.setItem(KEY, '1') } catch { /* ignore */ }
    setVisible(false)
  }

  useEffect(() => {
    if (!visible) { onDone?.(); return }
    document.body.style.overflow = 'hidden'
    const start = performance.now()
    let raf
    const tick = (t) => {
      const p = Math.min(1, (t - start) / DURATION)
      setProgress(p)
      if (p < 1) raf = requestAnimationFrame(tick)
      else finish()
    }
    raf = requestAnimationFrame(tick)
    const onKey = (e) => (e.key === 'Escape' || e.key === 'Enter') && finish()
    window.addEventListener('keydown', onKey)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible])

  const name = profile.name.toUpperCase().split('')

  return (
    <AnimatePresence onExitComplete={onDone}>
      {visible && (
        <motion.div
          className="intro"
          role="dialog"
          aria-label="Introduction"
          exit={{ clipPath: 'inset(0 0 100% 0)', transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1] } }}
          initial={{ clipPath: 'inset(0 0 0% 0)' }}
        >
          <svg className="intro-net" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            {links.map((l, i) => (
              <motion.line key={l.k} x1={l.a.x} y1={l.a.y} x2={l.b.x} y2={l.b.y} stroke="#6d83ff" strokeWidth="0.12"
                initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 0.55 }} transition={{ duration: 1.2, delay: 0.3 + (i % 20) * 0.06 }} />
            ))}
            {nodes.map((n, i) => (
              <motion.circle key={i} cx={n.x} cy={n.y} r="0.55" fill={i % 3 === 0 ? '#22d3ee' : i % 3 === 1 ? '#3b82f6' : '#8b5cf6'}
                initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.1 + i * 0.05 }} />
            ))}
          </svg>
          <div className="intro-scan" aria-hidden="true" />

          <div className="intro-center">
            <div className="intro-term">
              {lines.map((t, i) => (
                <motion.p key={t} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.7 }}>
                  {t}
                </motion.p>
              ))}
            </div>

            <h1 className="intro-name" aria-label={profile.name}>
              {name.map((ch, i) => (
                <motion.span key={i} aria-hidden="true"
                  initial={{ opacity: 0, y: 40, filter: 'blur(14px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{ delay: 1.9 + i * 0.06, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
                  {ch === ' ' ? '\u00A0' : ch}
                </motion.span>
              ))}
            </h1>
            <motion.p className="intro-sub" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 3 }}>
              AI Engineer <i>Â·</i> Software Developer <i>Â·</i> Data Science
            </motion.p>
          </div>

          <div className="intro-foot">
            <div className="intro-bar"><span style={{ transform: `scaleX(${progress})` }} /></div>
            <span className="intro-pct">{String(Math.round(progress * 100)).padStart(3, '0')}</span>
            <button className="intro-skip" onClick={finish}>Skip intro</button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
