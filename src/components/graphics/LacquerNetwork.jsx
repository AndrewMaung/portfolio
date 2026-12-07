import { useState } from 'react'
import { useReveal } from '../../hooks/motion'

/**
 * DatarrX as infrastructure, drawn in the manner of incised lacquerware:
 * concentric engraved bands with fine repeated ticks, a gilded hub, and
 * hairline connections between the initiative's real projects and channels.
 * (Original interpretation — not a reproduction of a traditional design.)
 */
const KIND = {
  hub: { ring: 0, color: '#c27f35' },
  dataset: { ring: 1, color: '#f2e8d2' },
  project: { ring: 1, color: '#f2e8d2' },
  tool: { ring: 1, color: '#f2e8d2' },
  channel: { ring: 2, color: '#d6ad5c' },
}

export default function LacquerNetwork({ nodes }) {
  const ref = useReveal({ threshold: 0.3 })
  const [hover, setHover] = useState(null)
  const S = 520
  const c = S / 2
  const R = [0, 140, 214]

  // Fixed angles (degrees, 0 = right, clockwise) chosen so labels never collide.
  const ANGLE = { bhsd: -75, xiv: 10, pyu: 95, dhalay: 160, scraper: 225, hf: -30, gh: 150 }
  const ring1 = nodes.filter((n) => KIND[n.kind].ring === 1)
  const ring2 = nodes.filter((n) => KIND[n.kind].ring === 2)
  const pos = { hub: { x: c, y: c } }
  ;[...ring1, ...ring2].forEach((n, i) => {
    const r = KIND[n.kind].ring === 1 ? R[1] : R[2]
    const a = ((ANGLE[n.id] ?? i * 50) * Math.PI) / 180
    pos[n.id] = { x: c + Math.cos(a) * r, y: c + Math.sin(a) * r, a }
  })

  const edges = [
    ...ring1.map((n) => ['hub', n.id]),
    ...ring2.map((n) => ['hub', n.id]),
    ['bhsd', 'hf'], ['pyu', 'gh'], ['dhalay', 'gh'], ['scraper', 'gh'],
  ].filter(([a, b]) => pos[a] && pos[b])

  const on = (e) => !hover || e[0] === hover || e[1] === hover

  const ticks = (r1, r2, n, offset = 0) =>
    Array.from({ length: n }).map((_, i) => {
      const a = (i / n) * Math.PI * 2 + offset
      return (
        <line
          key={`${r1}-${i}`}
          x1={c + Math.cos(a) * r1}
          y1={c + Math.sin(a) * r1}
          x2={c + Math.cos(a) * r2}
          y2={c + Math.sin(a) * r2}
          stroke="#c27f35"
          strokeOpacity="0.35"
          strokeWidth="0.6"
          style={{ '--len': 12, '--d': `${(i % 30) * 20}ms` }}
        />
      )
    })

  return (
    <figure ref={ref} className="incise">
      <svg viewBox={`-70 0 ${S + 140} ${S}`} className="w-full h-auto max-w-[560px] mx-auto" role="img" aria-label="Network of DatarrX projects, datasets, tools and channels">
        {/* engraved bands */}
        {[46, 98, 176, 240, 250].map((r, i) => (
          <circle key={r} className="stroke" cx={c} cy={c} r={r} fill="none" stroke="#f2e8d2" strokeOpacity={i > 2 ? 0.25 : 0.1} strokeWidth="0.7" style={{ '--len': 2 * Math.PI * r, '--d': `${i * 150}ms` }} />
        ))}
        {ticks(240, 250, 144)}
        {ticks(170, 176, 72, 0.02)}
        {ticks(92, 98, 36)}

        {/* edges */}
        {edges.map((e, i) => {
          const a = pos[e[0]]
          const b = pos[e[1]]
          const curve = e[0] !== 'hub'
          const mx = (a.x + b.x) / 2 + (c - (a.x + b.x) / 2) * 0.35
          const my = (a.y + b.y) / 2 + (c - (a.y + b.y) / 2) * 0.35
          const d = curve ? `M${a.x} ${a.y} Q${mx} ${my} ${b.x} ${b.y}` : `M${a.x} ${a.y} L${b.x} ${b.y}`
          return (
            <path
              key={i}
              d={d}
              fill="none"
              stroke={curve ? '#d6ad5c' : '#f2e8d2'}
              strokeOpacity={on(e) ? (curve ? 0.7 : 0.45) : 0.06}
              strokeWidth="0.9"
              style={{ '--len': 420, '--d': `${600 + i * 90}ms`, transition: 'stroke-dashoffset 2.2s cubic-bezier(.22,1,.36,1), stroke-opacity .3s' }}
            />
          )
        })}

        {/* nodes */}
        {nodes.map((n) => {
          const p = pos[n.id]
          const k = KIND[n.kind]
          const isHub = n.kind === 'hub'
          const right = !isHub && Math.cos(p.a) >= 0
          return (
            <g
              key={n.id}
              tabIndex={0}
              onMouseEnter={() => setHover(n.id)}
              onMouseLeave={() => setHover(null)}
              onFocus={() => setHover(n.id)}
              onBlur={() => setHover(null)}
              className="outline-none cursor-default"
              opacity={!hover || hover === n.id || edges.some((e) => (e[0] === hover && e[1] === n.id) || (e[1] === hover && e[0] === n.id)) ? 1 : 0.3}
              style={{ transition: 'opacity .3s' }}
            >
              <circle cx={p.x} cy={p.y} r={isHub ? 30 : 5} fill={isHub ? '#140d08' : k.color} stroke={k.color} strokeWidth={isHub ? 1.2 : 0} />
              {isHub && <circle cx={p.x} cy={p.y} r={22} fill="none" stroke="#c27f35" strokeOpacity="0.6" strokeWidth="0.6" />}
              <text
                x={isHub ? p.x : p.x + (right ? 12 : -12)}
                y={isHub ? p.y + 4 : p.y + 4}
                textAnchor={isHub ? 'middle' : right ? 'start' : 'end'}
                className="font-mono"
                fontSize={isHub ? 10 : 10}
                letterSpacing="0.5"
                fill={isHub ? '#dcbb73' : '#f2e8d2'}
              >
                {n.label}
              </text>
              {!isHub && (
                <text x={p.x + (right ? 12 : -12)} y={p.y + 16} textAnchor={right ? 'start' : 'end'} className="font-mono" fontSize="7.5" fill="#a8977c" letterSpacing="1">
                  {n.kind.toUpperCase()}
                </text>
              )}
            </g>
          )
        })}
      </svg>
      <figcaption className="label text-mute mt-4 text-center leading-relaxed">
        The DatarrX ecosystem as an engraved network. Rings: initiative · work · channels.
      </figcaption>
    </figure>
  )
}
