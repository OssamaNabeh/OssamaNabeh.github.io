import { useState } from 'react'
import { motion } from 'framer-motion'
import { Cpu, BarChart3 } from 'lucide-react'
import { profile } from '../data/profile'

// Neural network layout (viewBox 0 0 400 400)
const layers = [
  [110, 200, 290],
  [60, 140, 220, 300, 340].map((y) => y).slice(0, 4).map((_, i) => 70 + i * 86),
  [100, 200, 300],
  [150, 250],
]
const xs = [60, 150, 250, 340]
const nodes = layers.map((ys, li) => ys.map((y, ni) => ({ x: xs[li], y, id: `${li}-${ni}` })))
const edges = []
for (let l = 0; l < nodes.length - 1; l++)
  nodes[l].forEach((a) => nodes[l + 1].forEach((b) => edges.push({ a, b, id: `${a.id}>${b.id}` })))

const bars = [38, 62, 46, 80, 58, 92, 70]

function Portrait() {
  const [ok, setOk] = useState(true)
  return (
    <div className="hv-portrait">
      <div className="hv-portrait-frame">
        {ok ? (
          <img src={`./${profile.photo}`} alt="Portrait of Osama Nabih" onError={() => setOk(false)} decoding="async" />
        ) : (
          <div className="hv-mono" aria-label="Osama Nabih monogram">ON</div>
        )}
        <span className="hv-scan" aria-hidden="true" />
      </div>
      <span className="hv-corner c-tl" /><span className="hv-corner c-br" />
    </div>
  )
}

export default function HeroVisual() {
  return (
    <div className="hv" role="img" aria-label="Abstract illustration of a neural network, code and data charts">
      <div className="hv-glow" />
      <div className="hv-ring hv-ring-1" />
      <div className="hv-ring hv-ring-2" />

      <svg className="hv-net" viewBox="0 0 400 400" aria-hidden="true">
        <defs>
          <linearGradient id="edge" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#3b82f6" />
            <stop offset="1" stopColor="#8b5cf6" />
          </linearGradient>
          <radialGradient id="node">
            <stop offset="0" stopColor="#67e8f9" />
            <stop offset="1" stopColor="#3b82f6" />
          </radialGradient>
        </defs>
        {edges.map((e, i) => (
          <line key={e.id} x1={e.a.x} y1={e.a.y} x2={e.b.x} y2={e.b.y} stroke="url(#edge)" strokeOpacity="0.28" strokeWidth="1" className="edge-flow" style={{ animationDelay: `${(i % 9) * 0.35}s` }} />
        ))}
        {nodes.flat().map((n, i) => (
          <g key={n.id}>
            <circle cx={n.x} cy={n.y} r="14" fill="#3b82f6" opacity="0.12" className="node-halo" style={{ animationDelay: `${(i % 7) * 0.4}s` }} />
            <circle cx={n.x} cy={n.y} r="6" fill="url(#node)" />
          </g>
        ))}
      </svg>

      <Portrait />

      <motion.div className="hv-card hv-code" animate={{ y: [0, -10, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}>
        <div className="hv-dots"><i /><i /><i /></div>
        <pre><code>
<span className="k">def</span> <span className="f">a_star</span>(grid, start, goal):{'\n'}
{'  '}frontier = <span className="f">PriorityQueue</span>(){'\n'}
{'  '}frontier.<span className="f">put</span>(start, <span className="n">0</span>){'\n'}
{'  '}<span className="c"># explore lowest cost first</span>
        </code></pre>
      </motion.div>

      <motion.div className="hv-card hv-chart" animate={{ y: [0, 9, 0] }} transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}>
        <div className="hv-card-head"><BarChart3 size={14} /> data / viz</div>
        <div className="hv-bars">
          {bars.map((h, i) => (
            <motion.span key={i} initial={{ height: 0 }} animate={{ height: `${h}%` }} transition={{ duration: 0.9, delay: 0.8 + i * 0.07 }} />
          ))}
        </div>
      </motion.div>

      <motion.div className="hv-card hv-tag" animate={{ y: [0, -7, 0] }} transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}>
        <Cpu size={15} /> model.fit(X, y)
      </motion.div>

      <span className="hv-particle p1" /><span className="hv-particle p2" /><span className="hv-particle p3" /><span className="hv-particle p4" />
    </div>
  )
}
