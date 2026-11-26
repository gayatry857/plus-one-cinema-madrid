// Flat poster artwork used instead of icons. Brand colours only, no gradients or glows.
const N = '#2B0A12'
const M = '#6E1A31'
const Y = '#F8CD4B'
const W = '#FFFFFF'
const B = '#1A00B0'
const C = '#FFF4D2'

const head = (x, y, s, fill) => (
  <g>
    <circle cx={x} cy={y} r={s} fill={fill} />
    <path d={`M${x - s * 1.9} ${y + s * 3.6} C${x - s * 1.9} ${y + s * 0.6} ${x + s * 1.9} ${y + s * 0.6} ${x + s * 1.9} ${y + s * 3.6}Z`} fill={fill} />
  </g>
)

const seat = (x, y, w, fill) => (
  <g stroke={N} strokeWidth="4" strokeLinejoin="round" fill={fill}>
    <path d={`M${x} ${y + w * 0.34} Q${x} ${y} ${x + w * 0.34} ${y} H${x + w * 0.66} Q${x + w} ${y} ${x + w} ${y + w * 0.34} V${y + w} H${x}Z`} />
    <rect x={x - 8} y={y + w * 0.72} width={w + 16} height={w * 0.28} />
    <rect x={x + 8} y={y + w} width="10" height={w * 0.24} fill={N} />
    <rect x={x + w - 18} y={y + w} width="10" height={w * 0.24} fill={N} />
  </g>
)

const kernel = (x, y, s, key) => (
  <g key={key}>
    {[[0, -9], [9, -2], [5, 8], [-6, 8], [-9, -2]].map(([a, b], i) => <circle key={i} cx={x + a * s} cy={y + b * s} r={9 * s} fill={C} stroke={N} strokeWidth="3" />)}
    <circle cx={x} cy={y} r={11 * s} fill={C} />
    <circle cx={x + 3 * s} cy={y + 3 * s} r={4 * s} fill={Y} />
  </g>
)

const SKIN = '#46162A'

// One viewer from behind: head, neck and shoulders, with a thin line of screen light along the top.
function Viewer({ x, y, s, long, id }) {
  const body = long
    ? 'M-34 0C-34-26-20-42 0-42S34-26 34 0C34 16 38 30 44 40C58 46 70 62 72 96L-72 96C-70 62-58 46-44 40C-38 30-34 16-34 0Z'
    : 'M-29-6C-29-30-16-42 0-42S29-30 29-6C29 10 22 22 14 28C14 36 17 40 24 42C52 46 68 64 72 96L-72 96C-68 64-52 46-24 42C-17 40-14 36-14 28C-22 22-29 10-29-6Z'
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={body} fill={SKIN} />
      <path d={body} fill="none" stroke={`url(#${id})`} strokeWidth="2.5" />
    </g>
  )
}

function Audience({ people, label, name, className }) {
  const fade = 'linear-gradient(to bottom, #000 70%, transparent)'
  return (
    <svg viewBox="0 0 390 300" className={className} role="img" aria-label={label} style={{ WebkitMaskImage: fade, maskImage: fade }}>
      <defs>
        <radialGradient id={name + '-halo'} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={Y} stopOpacity="0.42" />
          <stop offset="1" stopColor={Y} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={name + '-screen'} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFE9A8" />
          <stop offset="1" stopColor={Y} stopOpacity="0.62" />
        </linearGradient>
        <linearGradient id={name + '-rim'} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFE9A8" stopOpacity="0.95" />
          <stop offset="0.55" stopColor="#FFE9A8" stopOpacity="0" />
        </linearGradient>
      </defs>
      <ellipse cx="195" cy="112" rx="195" ry="128" fill={`url(#${name}-halo)`} />
      <path d="M48 52Q195 24 342 52L330 158Q195 140 60 158Z" fill={`url(#${name}-screen)`} />
      {people.map((p, i) => <Viewer key={i} {...p} id={name + '-rim'} />)}
      <path d="M-10 262Q195 236 400 262L400 300L-10 300Z" fill={SKIN} opacity="0.85" />
    </svg>
  )
}

// Two people side by side.
export function ArtScreen({ className = '' }) {
  return <Audience className={className} name="pair" label="Two people watching a film together" people={[{ x: 148, y: 184, s: 1, long: true }, { x: 250, y: 188, s: 1.04 }]} />
}

// A small group watching together.
export function ArtRow({ className = '' }) {
  return <Audience className={className} name="row" label="A group of people watching a film together" people={[{ x: 62, y: 206, s: 0.74 }, { x: 150, y: 190, s: 0.86, long: true }, { x: 242, y: 196, s: 0.84 }, { x: 328, y: 204, s: 0.76, long: true }]} />
}

export function ArtTaste() {
  return (
    <svg viewBox="0 0 300 260" className="w-full" aria-hidden="true">
      {[[96, 98, 1.5], [150, 70, 1.8], [204, 96, 1.5], [124, 112, 1.4], [178, 112, 1.5]].map(([x, y, s], i) => <g key={i} className="move from-top" style={{ transitionDelay: i * 90 + 'ms' }}>{kernel(x, y, s, i)}</g>)}
      <path d="M66 118 H234 L212 252 H88Z" fill={W} stroke={N} strokeWidth="5" />
      {[0, 1, 2].map((i) => <path key={i} d={`M${86 + i * 52} 120 h24 l${-4 + i * -3} 130 h-18Z`} fill={M} />)}
    </svg>
  )
}

export function ArtMatch() {
  const portrait = (cx, id, back, hair, long) => (
    <g>
      <clipPath id={id}><circle cx={cx} cy="130" r="76" /></clipPath>
      <circle cx={cx} cy="130" r="76" fill={back} />
      <g clipPath={`url(#${id})`}>
        {long && <path d={`M${cx - 40} 178 C${cx - 52} 70 ${cx - 26} 68 ${cx} 68 C${cx + 26} 68 ${cx + 52} 70 ${cx + 40} 178Z`} fill={hair} />}
        <path d={`M${cx - 56} 214 C${cx - 56} 150 ${cx + 56} 150 ${cx + 56} 214Z`} fill={C} />
        <circle cx={cx} cy="116" r="28" fill={C} />
        <path d={long ? `M${cx - 29} 112 C${cx - 24} 78 ${cx + 24} 78 ${cx + 29} 112 C${cx + 8} 110 ${cx - 4} 100 ${cx - 10} 94 C${cx - 14} 104 ${cx - 20} 109 ${cx - 29} 112Z` : `M${cx - 29} 110 C${cx - 34} 74 ${cx + 36} 72 ${cx + 29} 112 C${cx + 18} 96 ${cx - 8} 94 ${cx - 29} 110Z`} fill={hair} />
      </g>
      <circle cx={cx} cy="130" r="76" fill="none" stroke={W} strokeWidth="5" />
    </g>
  )
  return (
    <svg viewBox="12 44 276 190" className="w-full" aria-hidden="true">
      <g className="move from-left">{portrait(96, 'match-left', M, N, true)}</g>
      <g className="move from-right">{portrait(204, 'match-right', '#A33D5C', N, false)}</g>
      <g className="move from-below">
        <circle cx="150" cy="196" r="30" fill={Y} stroke={N} strokeWidth="4" />
        <path d="M150 182v28M136 196h28" stroke={N} strokeWidth="7" strokeLinecap="round" />
      </g>
    </svg>
  )
}

export function ArtSeats() {
  return (
    <svg viewBox="0 0 300 260" className="w-full" aria-hidden="true">
      <g className="move from-left">{seat(30, 70, 112, M)}</g>
      <g className="move from-right">{seat(158, 70, 112, W)}</g>
      <g className="move from-top"><path d="M120 22 h60 v34 h-60Z" fill={W} stroke={N} strokeWidth="4" /><path d="M162 22 v34" stroke={N} strokeWidth="3" strokeDasharray="5 5" /></g>
    </svg>
  )
}

export function ArtGlasses() {
  const glass = (x, drink) => (
    <g stroke={N} strokeWidth="5" strokeLinejoin="round">
      <path d={`M${x} 56 h86 l-12 74 q-31 26 -62 0Z`} fill={W} />
      <path d={`M${x + 7} 88 h72 l-7 40 q-29 22 -58 0Z`} fill={drink} />
      <path d={`M${x + 43} 146 v66`} fill="none" stroke="currentColor" />
      <path d={`M${x + 12} 216 h62`} fill="none" stroke="currentColor" />
    </g>
  )
  return (
    <svg viewBox="0 0 300 260" className="w-full" aria-hidden="true">
      <g className="move from-left"><g transform="rotate(11 100 150)">{glass(54, M)}</g></g>
      <g className="move from-right"><g transform="rotate(-11 200 150)">{glass(160, Y)}</g></g>
      <g className="move from-below">{[[150, 18], [124, 30], [176, 30]].map(([x, y], i) => <rect key={i} x={x - 4} y={y} width="8" height="22" fill="currentColor" transform={`rotate(${(x - 150) * 1.4} ${x} ${y + 11})`} />)}</g>
    </svg>
  )
}

// A cinema ticket that gets stamped.
export function ArtStamp({ label }) {
  return (
    <svg viewBox="0 0 340 200" className="w-full" aria-hidden="true">
      <path d="M10 30 H330 V82 a18 18 0 0 0 0 36 V170 H10 V118 a18 18 0 0 0 0 -36Z" fill={W} stroke={M} strokeWidth="4" />
      <path d="M240 34 V166" stroke={N} strokeWidth="3" strokeDasharray="8 8" />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={262 + i * 11} y="58" width={i % 2 ? 3 : 7} height="84" fill={N} />)}
      <rect x="38" y="60" width="150" height="14" fill={N} opacity="0.15" />
      <rect x="38" y="86" width="110" height="14" fill={N} opacity="0.15" />
      <rect x="38" y="126" width="170" height="14" fill={N} opacity="0.15" />
      <g className="stamp">
        <rect x="56" y="68" width="188" height="64" fill={Y} stroke={N} strokeWidth="5" />
        <text x="150" y="114" textAnchor="middle" fontFamily="Outfit, sans-serif" fontWeight="600" letterSpacing="4" fontSize="28" fill={N}>{label}</text>
      </g>
    </svg>
  )
}
