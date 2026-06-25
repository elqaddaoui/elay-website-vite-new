import { memo } from 'react'

interface ArtProps {
  hueA: number
  hueB: number
  hueC?: number
  pattern: 'waves' | 'grid' | 'orbs' | 'ribbon' | 'topo' | 'prism'
  className?: string
  seed?: number
  rounded?: boolean
}

/**
 * Generative SVG art — premium gradient compositions.
 * Each project gets a unique, deterministic visual identity.
 * Used for portfolio cards, hero images, and gallery.
 */
function ProjectArtBase({ hueA, hueB, hueC, pattern, className = '', seed = 0, rounded = true }: ArtProps) {
  const c = hueC ?? hueB
  const id = `art-${pattern}-${hueA}-${hueB}-${seed}`

  return (
    <svg
      className={className}
      viewBox="0 0 800 1000"
      preserveAspectRatio="xMidYMid slice"
      style={{ display: 'block', width: '100%', height: '100%', borderRadius: rounded ? 'inherit' : 0 }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={`hsl(${hueA}, 70%, 14%)`} />
          <stop offset="55%" stopColor={`hsl(${hueB}, 60%, 10%)`} />
          <stop offset="100%" stopColor={`hsl(${c}, 65%, 7%)`} />
        </linearGradient>
        <linearGradient id={`${id}-g1`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={`hsl(${hueA}, 90%, 60%)`} />
          <stop offset="100%" stopColor={`hsl(${hueB}, 90%, 60%)`} stopOpacity="0.2" />
        </linearGradient>
        <linearGradient id={`${id}-g2`} x1="1" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor={`hsl(${hueB}, 90%, 65%)`} />
          <stop offset="100%" stopColor={`hsl(${c}, 90%, 60%)`} stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`${id}-glow`} cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor={`hsl(${hueA}, 90%, 60%)`} stopOpacity="0.45" />
          <stop offset="100%" stopColor={`hsl(${hueA}, 90%, 60%)`} stopOpacity="0" />
        </radialGradient>
        <filter id={`${id}-blur`}><feGaussianBlur stdDeviation="22" /></filter>
      </defs>

      {/* Base */}
      <rect width="800" height="1000" fill={`url(#${id}-bg)`} />
      <rect width="800" height="1000" fill={`url(#${id}-glow)`} />

      {pattern === 'waves' && <Waves id={id} hueA={hueA} hueB={hueB} seed={seed} />}
      {pattern === 'grid' && <Grid id={id} hueA={hueA} hueB={hueB} seed={seed} />}
      {pattern === 'orbs' && <Orbs id={id} hueA={hueA} hueB={hueB} hueC={c} seed={seed} />}
      {pattern === 'ribbon' && <Ribbon id={id} hueA={hueA} hueB={hueB} seed={seed} />}
      {pattern === 'topo' && <Topo id={id} hueA={hueA} hueB={hueB} seed={seed} />}
      {pattern === 'prism' && <Prism id={id} hueA={hueA} hueB={hueB} hueC={c} seed={seed} />}

      {/* Vignette for depth */}
      <rect width="800" height="1000" fill="url(#vignette)" opacity="0.5" />
      <defs>
        <radialGradient id="vignette" cx="50%" cy="50%" r="75%">
          <stop offset="60%" stopColor="#000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000" stopOpacity="0.55" />
        </radialGradient>
      </defs>
    </svg>
  )
}

function Waves({ id, hueA, hueB, seed }: { id: string; hueA: number; hueB: number; seed: number }) {
  const lines = Array.from({ length: 18 }, (_, i) => {
    const y = 120 + i * 48
    const a = 18 + seed * 3 + i * 1.4
    return (
      <path
        key={i}
        d={`M -50 ${y} Q 200 ${y - a} 400 ${y} T 850 ${y}`}
        fill="none"
        stroke={`hsl(${i % 2 === 0 ? hueA : hueB}, 85%, ${55 + i * 0.4}%)`}
        strokeWidth={i < 4 ? 2.2 : 1.1}
        opacity={0.12 + (i < 4 ? 0.3 : 0)}
      />
    )
  })
  return <g filter={`url(#${id}-blur)`} opacity="0.7"><g>{lines}</g></g>
}

function Grid({ id, hueA, hueB, seed }: { id: string; hueA: number; hueB: number; seed: number }) {
  const cols = 16, rows = 22
  const dots = []
  for (let r = 0; r < rows; r++) {
    for (let col = 0; col < cols; col++) {
      const x = 40 + col * 46
      const y = 40 + r * 46
      const d = Math.hypot(col - 8 + seed, r - 11)
      const radius = Math.max(0.6, 4.5 - d * 0.32)
      const hue = d < 5 ? hueA : hueB
      dots.push(
        <circle key={`${r}-${col}`} cx={x} cy={y} r={radius}
          fill={`hsl(${hue}, 90%, 65%)`}
          opacity={Math.max(0.1, 0.9 - d * 0.08)} />
      )
    }
  }
  return <g filter={`url(#${id}-blur)`} opacity="0.85">{dots}</g>
}

function Orbs({ id, hueA, hueB, hueC, seed }: { id: string; hueA: number; hueB: number; hueC: number; seed: number }) {
  const orbs = [
    { cx: 220, cy: 300, r: 130, hue: hueA },
    { cx: 560, cy: 220, r: 95, hue: hueB },
    { cx: 480, cy: 620, r: 160, hue: hueC },
    { cx: 180, cy: 720, r: 80, hue: hueA },
    { cx: 650, cy: 780, r: 110, hue: hueB },
  ]
  return (
    <g filter={`url(#${id}-blur)`}>
      {orbs.map((o, i) => (
        <circle key={i} cx={o.cx + seed * 4} cy={o.cy} r={o.r}
          fill={`hsl(${o.hue}, 90%, 60%)`} opacity={0.35} />
      ))}
    </g>
  )
}

function Ribbon({ id, hueA, hueB, seed }: { id: string; hueA: number; hueB: number; seed: number }) {
  return (
    <g filter={`url(#${id}-blur)`} opacity="0.9">
      <path d={`M 0 ${500 + seed * 10} C 200 200, 600 800, 800 300`} fill="none"
        stroke={`url(#${id}-g1)`} strokeWidth="60" strokeLinecap="round" />
      <path d={`M 0 ${560 + seed * 10} C 250 260, 650 860, 800 360`} fill="none"
        stroke={`url(#${id}-g2)`} strokeWidth="34" strokeLinecap="round" opacity="0.6" />
      <path d={`M 0 ${620 + seed * 10} C 300 320, 700 920, 800 420`} fill="none"
        stroke={`hsl(${hueA}, 90%, 70%)`} strokeWidth="14" strokeLinecap="round" opacity="0.5" />
    </g>
  )
}

function Topo({ id, hueA, hueB, seed }: { id: string; hueA: number; hueB: number; seed: number }) {
  const rings = Array.from({ length: 11 }, (_, i) => {
    const cx = 400 + Math.sin(i + seed) * 30
    const cy = 480 + Math.cos(i + seed) * 30
    const rx = 120 + i * 38
    const ry = 90 + i * 30
    return (
      <ellipse key={i} cx={cx} cy={cy} rx={rx} ry={ry}
        fill="none"
        stroke={`hsl(${i % 2 === 0 ? hueA : hueB}, 85%, 60%)`}
        strokeWidth={i < 3 ? 1.8 : 0.9}
        opacity={Math.max(0.08, 0.5 - i * 0.035)} />
    )
  })
  return <g filter={`url(#${id}-blur)`} opacity="0.85">{rings}</g>
}

function Prism({ id, hueA, hueB, hueC, seed }: { id: string; hueA: number; hueB: number; hueC: number; seed: number }) {
  const facets = [
    { p: '400,120 620,420 180,420', hue: hueA },
    { p: '180,420 620,420 400,720', hue: hueB },
    { p: '400,720 620,420 660,680', hue: hueC },
    { p: '400,120 180,420 140,260', hue: hueA },
  ]
  return (
    <g filter={`url(#${id}-blur)`} opacity="0.55">
      {facets.map((f, i) => (
        <polygon key={i} points={f.p} fill={`hsl(${f.hue}, 90%, 58%)`} opacity={0.5} />
      ))}
    </g>
  )
}

export const ProjectArt = memo(ProjectArtBase)
export default ProjectArt
