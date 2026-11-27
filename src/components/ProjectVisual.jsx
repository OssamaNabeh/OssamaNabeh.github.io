// Generated SVG thumbnails — original artwork, no external images needed, crisp at any size.
const Frame = ({ children, label }) => (
  <svg viewBox="0 0 640 400" className="pv" role="img" aria-label={label} preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="pvbg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#0d1020" />
        <stop offset="1" stopColor="#12102a" />
      </linearGradient>
      <linearGradient id="pvac" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#3b82f6" />
        <stop offset="1" stopColor="#8b5cf6" />
      </linearGradient>
    </defs>
    <rect width="640" height="400" fill="url(#pvbg)" />
    {children}
  </svg>
)

function Grid() {
  const cols = 12, rows = 7, s = 44, ox = 56, oy = 46
  const path = [[0, 5], [1, 5], [2, 5], [2, 4], [3, 4], [4, 4], [4, 3], [5, 3], [6, 3], [6, 2], [7, 2], [8, 2], [8, 1], [9, 1], [10, 1], [11, 1]]
  const blocked = new Set(['3-2', '5-5', '4-6', '7-4', '9-3', '1-2', '10-5', '6-0', '8-5'])
  const heavy = new Set(['2-2', '7-0', '5-1', '3-6'])
  const cells = []
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      const k = `${c}-${r}`
      const fill = blocked.has(k) ? '#1f2440' : heavy.has(k) ? 'rgba(139,92,246,.35)' : 'rgba(59,130,246,.07)'
      cells.push(<rect key={k} x={ox + c * s} y={oy + r * s} width={s - 4} height={s - 4} rx="6" fill={fill} stroke="rgba(120,140,255,.18)" />)
    }
  const pts = path.map(([c, r]) => `${ox + c * s + (s - 4) / 2},${oy + r * s + (s - 4) / 2}`).join(' ')
  const [sx, sy] = pts.split(' ')[0].split(',')
  const [ex, ey] = pts.split(' ').slice(-1)[0].split(',')
  return (
    <Frame label="City grid with an optimal route found by a search algorithm">
      {cells}
      <polyline points={pts} fill="none" stroke="url(#pvac)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1 11" />
      <polyline points={pts} fill="none" stroke="#67e8f9" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" opacity=".9" />
      <circle cx={sx} cy={sy} r="9" fill="#3b82f6" /><circle cx={ex} cy={ey} r="9" fill="#22d3ee" />
      <circle cx={ex} cy={ey} r="18" fill="none" stroke="#22d3ee" strokeOpacity=".4" />
    </Frame>
  )
}

function Quiz() {
  return (
    <Frame label="Quiz interface with question, answer options and a grade summary">
      <rect x="60" y="48" width="330" height="304" rx="16" fill="#141833" stroke="rgba(120,140,255,.25)" />
      <rect x="84" y="74" width="120" height="12" rx="6" fill="url(#pvac)" />
      <rect x="84" y="100" width="270" height="10" rx="5" fill="#2a3158" />
      <rect x="84" y="120" width="200" height="10" rx="5" fill="#2a3158" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x="84" y={150 + i * 46} width="282" height="36" rx="10" fill={i === 1 ? 'rgba(59,130,246,.22)' : '#1a1f3d'} stroke={i === 1 ? '#3b82f6' : 'rgba(120,140,255,.15)'} />
          <circle cx="104" cy={168 + i * 46} r="7" fill="none" stroke={i === 1 ? '#3b82f6' : '#4a5282'} strokeWidth="2" />
          {i === 1 && <circle cx="104" cy={168 + i * 46} r="3.5" fill="#3b82f6" />}
          <rect x="124" y={163 + i * 46} width={120 + i * 22} height="9" rx="4.5" fill="#323a6a" />
        </g>
      ))}
      <rect x="420" y="48" width="170" height="140" rx="16" fill="#141833" stroke="rgba(120,140,255,.25)" />
      <circle cx="505" cy="118" r="38" fill="none" stroke="#242b52" strokeWidth="10" />
      <circle cx="505" cy="118" r="38" fill="none" stroke="url(#pvac)" strokeWidth="10" strokeLinecap="round" strokeDasharray="170 240" transform="rotate(-90 505 118)" />
      <rect x="420" y="208" width="170" height="144" rx="16" fill="#141833" stroke="rgba(120,140,255,.25)" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <circle cx="446" cy={238 + i * 38} r="10" fill="#242b52" />
          <rect x="466" y={230 + i * 38} width="80" height="8" rx="4" fill="#323a6a" />
          <rect x="466" y={244 + i * 38} width="50" height="6" rx="3" fill="#232a50" />
        </g>
      ))}
    </Frame>
  )
}

function Library() {
  const colors = ['#3b82f6', '#8b5cf6', '#22d3ee', '#6366f1', '#3b82f6', '#8b5cf6', '#22d3ee']
  const hs = [150, 190, 130, 175, 160, 200, 140]
  return (
    <Frame label="Bookshelf and search bar illustrating a library management app">
      <rect x="56" y="44" width="528" height="40" rx="12" fill="#141833" stroke="rgba(120,140,255,.25)" />
      <circle cx="82" cy="64" r="8" fill="none" stroke="#6f79b8" strokeWidth="2.5" />
      <line x1="88" y1="70" x2="95" y2="77" stroke="#6f79b8" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="110" y="59" width="150" height="10" rx="5" fill="#323a6a" />
      <rect x="500" y="52" width="76" height="24" rx="8" fill="url(#pvac)" />
      {colors.map((c, i) => (
        <g key={i}>
          <rect x={90 + i * 62} y={320 - hs[i]} width="48" height={hs[i]} rx="6" fill={c} opacity=".85" />
          <rect x={98 + i * 62} y={336 - hs[i]} width="32" height="6" rx="3" fill="#fff" opacity=".35" />
          <rect x={98 + i * 62} y={350 - hs[i]} width="22" height="6" rx="3" fill="#fff" opacity=".2" />
        </g>
      ))}
      <rect x="70" y="320" width="500" height="10" rx="5" fill="#242b52" />
      <rect x="470" y="110" width="110" height="64" rx="12" fill="#141833" stroke="rgba(120,140,255,.3)" />
      <circle cx="492" cy="132" r="7" fill="#22d3ee" />
      <rect x="506" y="127" width="56" height="8" rx="4" fill="#323a6a" />
      <rect x="486" y="150" width="76" height="8" rx="4" fill="#232a50" />
    </Frame>
  )
}

const map = { grid: Grid, quiz: Quiz, library: Library }

export default function ProjectVisual({ type }) {
  const V = map[type] || Grid
  return <V />
}
