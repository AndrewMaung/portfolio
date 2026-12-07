/*
 * Architectural graphics: original SVG constructions, not tracings.
 *
 *  Pagoda       a Bagan-style stupa (stepped terraces, bell, ringed spire)
 *               drawn as a computational wireframe with contour rings, plus
 *               technical-drawing callouts.
 *  Skyline      layered silhouettes of stupas and temples on a horizon.
 *  OrnamentBand a divider built from the border bands of the supplied mural
 *               reference: double rules, a row of ovals and a twisted cord.
 *  ArchArcade   a repeating row of pointed arches.
 *
 * Generic architectural forms only; no religious figures or symbols.
 */
import { useId } from 'react'
import { useReveal } from '../../hooks/motion'

/* ------------------------------------------------------------------ Pagoda */

// Bell profile: cubic Bézier from base (y=440) to shoulder (y=304); returns half-width at y.
function bellHalfWidth(y) {
  // P0(75,440) P1(75,380) P2(50,330) P3(30,304) in half-width space
  const P = [[75, 440], [75, 382], [52, 330], [30, 304]]
  let lo = 0, hi = 1
  for (let i = 0; i < 30; i++) {
    const t = (lo + hi) / 2
    const yy = (1 - t) ** 3 * P[0][1] + 3 * (1 - t) ** 2 * t * P[1][1] + 3 * (1 - t) * t ** 2 * P[2][1] + t ** 3 * P[3][1]
    if (yy > y) lo = t; else hi = t
  }
  const t = (lo + hi) / 2
  return (1 - t) ** 3 * P[0][0] + 3 * (1 - t) ** 2 * t * P[1][0] + 3 * (1 - t) * t ** 2 * P[2][0] + t ** 3 * P[3][0]
}

export function Pagoda({ className = '', annotate = true, tone = 'gold' }) {
  const ref = useReveal({ threshold: 0.05 })
  const gid = useId().replace(/:/g, '')
  const c = 200
  const stroke = tone === 'gold' ? '#d6ad5c' : '#f2e8d2'
  const faint = tone === 'gold' ? 'rgba(214,173,92,0.32)' : 'rgba(214,173,92,0.55)'

  const terraces = [
    { x: 40, y: 540, w: 320, h: 52 },
    { x: 72, y: 496, w: 256, h: 44 },
    { x: 102, y: 458, w: 196, h: 38 },
  ]
  const bellRings = []
  for (let y = 312; y <= 436; y += 12) bellRings.push({ y, rx: bellHalfWidth(y) })
  const spire = []
  for (let i = 0; i <= 15; i++) {
    const y = 280 - i * 11
    spire.push({ y, rx: 24 * (1 - i / 16.5) })
  }
  const bellPath = 'M125 440 C125 382 148 330 170 304 L230 304 C252 330 275 382 275 440 Z'
  // pointed arch niches along the lowest terrace
  const arches = [70, 120, 170, 220, 270, 320].map((x) => `M${x - 14} 592 V566 Q${x - 14} 551 ${x} 545 Q${x + 14} 551 ${x + 14} 566 V592`)

  let d = 0
  const nd = (step = 70) => `${(d += step)}ms`

  return (
    <svg ref={ref} viewBox="0 0 400 600" className={`draw overflow-visible ${className}`} aria-hidden="true" preserveAspectRatio="xMidYMax meet">
      <defs>
        <radialGradient id={`glow-${gid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#e9c27a" stopOpacity="0.38" />
          <stop offset="0.45" stopColor="#c49a4a" stopOpacity="0.12" />
          <stop offset="1" stopColor="#c49a4a" stopOpacity="0" />
        </radialGradient>
        <pattern id={`scan-${gid}`} width="6" height="5" patternUnits="userSpaceOnUse">
          <line x1="0" y1="0.5" x2="6" y2="0.5" stroke={stroke} strokeOpacity="0.16" strokeWidth="0.6" />
        </pattern>
      </defs>

      {/* soft light behind the spire */}
      <circle cx={c} cy="250" r="230" fill={`url(#glow-${gid})`} />

      {/* terraces: scanline fill + outline */}
      {terraces.map((t, i) => (
        <g key={i}>
          <rect x={t.x} y={t.y} width={t.w} height={t.h} fill="#140d08" fillOpacity="0.72" />
          <rect x={t.x} y={t.y} width={t.w} height={t.h} fill={`url(#scan-${gid})`} />
          <rect x={t.x} y={t.y} width={t.w} height={t.h} fill="none" stroke={stroke} strokeWidth="1.1" pathLength="1" style={{ '--d': nd() }} />
        </g>
      ))}
      {arches.map((a, i) => (
        <path key={i} d={a} fill="#140d08" fillOpacity="0.55" stroke={stroke} strokeWidth="0.9" pathLength="1" style={{ '--d': nd(40) }} />
      ))}
      {/* corner stupas on the upper terraces */}
      {[[78, 496], [322, 496], [108, 458], [292, 458]].map(([x, y], i) => (
        <path key={i} d={`M${x - 7} ${y} Q${x - 6} ${y - 12} ${x} ${y - 24} Q${x + 6} ${y - 12} ${x + 7} ${y}`} fill="none" stroke={stroke} strokeWidth="0.9" pathLength="1" style={{ '--d': nd(40) }} />
      ))}

      {/* plinth moulding */}
      <rect x="118" y="440" width="164" height="18" fill="#140d08" fillOpacity="0.8" stroke={stroke} strokeWidth="1" pathLength="1" style={{ '--d': nd() }} />

      {/* bell: outline, contour rings, meridians */}
      <path d={bellPath} fill="#140d08" fillOpacity="0.78" stroke={stroke} strokeWidth="1.4" pathLength="1" style={{ '--d': nd(120) }} />
      {bellRings.map((r, i) => (
        <ellipse key={i} cx={c} cy={r.y} rx={r.rx} ry={r.rx * 0.13} fill="none" stroke={faint} strokeWidth="0.8" pathLength="1" style={{ '--d': nd(45) }} />
      ))}
      {[-0.62, -0.25, 0.25, 0.62].map((k, i) => (
        <path
          key={i}
          d={`M${c + 75 * k} 440 C${c + 75 * k} 382 ${c + 52 * k} 330 ${c + 30 * k} 304`}
          fill="none"
          stroke={faint}
          strokeWidth="0.8"
          pathLength="1"
          style={{ '--d': nd(45) }}
        />
      ))}

      {/* neck mouldings */}
      {[[296, 36], [288, 31], [281, 27]].map(([y, w], i) => (
        <rect key={i} x={c - w} y={y} width={w * 2} height="8" fill="#140d08" fillOpacity="0.8" stroke={stroke} strokeWidth="0.9" pathLength="1" style={{ '--d': nd(50) }} />
      ))}

      {/* spire: stacked rings */}
      <path d={`M${c - 24} 280 L${c} 88 L${c + 24} 280Z`} fill="#140d08" fillOpacity="0.7" />
      <path d={`M${c - 24} 280 L${c} 88 L${c + 24} 280`} fill="none" stroke={stroke} strokeWidth="1.2" pathLength="1" style={{ '--d': nd(100) }} />
      {spire.map((r, i) => (
        <ellipse key={i} cx={c} cy={r.y} rx={r.rx} ry={Math.max(0.6, r.rx * 0.18)} fill="none" stroke={faint} strokeWidth="0.8" pathLength="1" style={{ '--d': nd(30) }} />
      ))}
      <line x1={c} y1="88" x2={c} y2="52" stroke={stroke} strokeWidth="1" pathLength="1" style={{ '--d': nd() }} />
      <circle cx={c} cy="49" r="2.4" fill={stroke} />

      {/* axis + ground */}
      <line x1={c} y1="30" x2={c} y2="600" stroke={stroke} strokeOpacity="0.18" strokeDasharray="2 5" />
      <line x1="0" y1="592" x2="400" y2="592" stroke={stroke} strokeWidth="1" pathLength="1" style={{ '--d': '0ms' }} />

      {annotate && (
        <g className="font-mono hidden lg:inline" fontSize="9" letterSpacing="1.2" fill="#a8977c">
          {[
            { y: 180, label: 'SPIRE', x0: c + 14 },
            { y: 372, label: 'BELL', x0: 268 },
            { y: 476, label: 'TERRACE ×3', x0: 300 },
          ].map((a, i) => (
            <g key={i}>
              <line x1={a.x0} y1={a.y} x2="388" y2={a.y} stroke="#a8977c" strokeOpacity="0.5" strokeWidth="0.6" pathLength="1" style={{ '--d': nd(60) }} />
              <circle cx={a.x0} cy={a.y} r="1.6" fill="#d6ad5c" />
              <text x="392" y={a.y + 3}>{a.label}</text>
            </g>
          ))}
        </g>
      )}
    </svg>
  )
}

/* ----------------------------------------------------------------- Skyline */

function stupaPath(cx, g, s) {
  // terraces, bell, spire — a closed silhouette made of overlapping subpaths
  const p = []
  p.push(`M${cx - 40 * s} ${g} h${80 * s} v${-10 * s} h${-80 * s}Z`)
  p.push(`M${cx - 30 * s} ${g - 10 * s} h${60 * s} v${-9 * s} h${-60 * s}Z`)
  p.push(`M${cx - 26 * s} ${g - 19 * s} C${cx - 26 * s} ${g - 40 * s} ${cx - 16 * s} ${g - 54 * s} ${cx - 9 * s} ${g - 60 * s} L${cx + 9 * s} ${g - 60 * s} C${cx + 16 * s} ${g - 54 * s} ${cx + 26 * s} ${g - 40 * s} ${cx + 26 * s} ${g - 19 * s}Z`)
  p.push(`M${cx - 8 * s} ${g - 59 * s} L${cx} ${g - 112 * s} L${cx + 8 * s} ${g - 59 * s}Z`)
  return p.join(' ')
}
function templePath(cx, g, s) {
  const p = []
  p.push(`M${cx - 50 * s} ${g} h${100 * s} v${-34 * s} h${-100 * s}Z`)
  p.push(`M${cx - 42 * s} ${g - 34 * s} h${84 * s} v${-8 * s} h${-84 * s}Z`)
  p.push(`M${cx - 34 * s} ${g - 42 * s} h${68 * s} v${-8 * s} h${-68 * s}Z`)
  p.push(`M${cx - 26 * s} ${g - 50 * s} h${52 * s} v${-8 * s} h${-52 * s}Z`)
  // curvilinear tower
  p.push(`M${cx - 18 * s} ${g - 58 * s} C${cx - 18 * s} ${g - 80 * s} ${cx - 10 * s} ${g - 98 * s} ${cx} ${g - 120 * s} C${cx + 10 * s} ${g - 98 * s} ${cx + 18 * s} ${g - 80 * s} ${cx + 18 * s} ${g - 58 * s}Z`)
  p.push(`M${cx - 1.5 * s} ${g - 118 * s} h${3 * s} v${-14 * s} h${-3 * s}Z`)
  // small corner spires
  for (const dx of [-38, 38]) p.push(`M${cx + (dx - 4) * s} ${g - 34 * s} L${cx + dx * s} ${g - 50 * s} L${cx + (dx + 4) * s} ${g - 34 * s}Z`)
  return p.join(' ')
}

export function Skyline({ className = '', layers = 3 }) {
  const g = 300
  const far = [
    ['s', 70, 0.55], ['t', 210, 0.6], ['s', 330, 0.4], ['s', 520, 0.5], ['t', 700, 0.7], ['s', 860, 0.45],
    ['t', 1010, 0.55], ['s', 1180, 0.6], ['s', 1290, 0.38], ['t', 1450, 0.62], ['s', 1560, 0.5],
  ]
  const mid = [['t', 120, 0.95], ['s', 420, 0.8], ['s', 610, 0.6], ['t', 900, 1.05], ['s', 1220, 0.85], ['t', 1500, 0.9]]
  const near = [['s', 260, 1.25], ['t', 1120, 1.3], ['s', 1380, 1.0]]
  const path = (list) => list.map(([k, x, s]) => (k === 's' ? stupaPath(x, g, s) : templePath(x, g, s))).join(' ')
  return (
    <svg viewBox="0 0 1600 300" preserveAspectRatio="xMidYMax slice" className={className} aria-hidden="true">
      <path d={path(far)} fill="#c49a4a" fillOpacity="0.13" />
      {layers > 1 && <path d={path(mid)} fill="#3a2717" />}
      {layers > 2 && <path d={path(near)} fill="#1d140d" />}
      <rect x="0" y={g - 2} width="1600" height="4" fill="#1d140d" />
    </svg>
  )
}

/* ------------------------------------------------------------ OrnamentBand */

export function OrnamentBand({ tone = 'dark', className = '' }) {
  const ref = useReveal({ threshold: 0.4 })
  const id = useId().replace(/:/g, '')
  const color = tone === 'dark' ? '#c49a4a' : '#6b2e17'
  return (
    <div ref={ref} className={`unroll ${className}`} aria-hidden="true" style={{ color }}>
      <svg width="100%" height="46" className="block">
        <defs>
          <pattern id={`ov-${id}`} width="14" height="10" patternUnits="userSpaceOnUse">
            <ellipse cx="7" cy="5" rx="3.1" ry="2" fill="none" stroke="currentColor" strokeWidth="0.9" />
          </pattern>
          <pattern id={`rope-${id}`} width="13" height="12" patternUnits="userSpaceOnUse">
            <path d="M-2 11 C3 11 5 1 10 1 M4 11 C9 11 11 1 16 1" fill="none" stroke="currentColor" strokeWidth="1" />
          </pattern>
        </defs>
        <line x1="0" y1="1" x2="100%" y2="1" stroke="currentColor" strokeWidth="1" />
        <line x1="0" y1="4" x2="100%" y2="4" stroke="currentColor" strokeWidth="0.5" />
        <rect x="0" y="6" width="100%" height="10" fill={`url(#ov-${id})`} />
        <line x1="0" y1="17.5" x2="100%" y2="17.5" stroke="currentColor" strokeWidth="0.6" />
        <rect x="0" y="18" width="100%" height="12" fill={`url(#rope-${id})`} />
        <line x1="0" y1="30.5" x2="100%" y2="30.5" stroke="currentColor" strokeWidth="0.6" />
        <rect x="0" y="32" width="100%" height="10" fill={`url(#ov-${id})`} />
        <line x1="0" y1="42.5" x2="100%" y2="42.5" stroke="currentColor" strokeWidth="0.5" />
        <line x1="0" y1="45.5" x2="100%" y2="45.5" stroke="currentColor" strokeWidth="1" />
      </svg>
    </div>
  )
}
