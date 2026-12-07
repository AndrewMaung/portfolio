import { useState } from 'react'
import { useReveal } from '../../hooks/motion'

/**
 * BHSD dataset structure, drawn from the published counts.
 *   rows    = 54 writers, grouped by the writer-disjoint split (38 / 6 / 10)
 *   columns = 50 core prompts (30 NAT · 10 RARE · 10 NONCE)
 *   side    = supplementary block: 10 writers × 15 SUP prompts
 * Row order is schematic — it shows the protocol, not real writer IDs.
 */
export default function WriterMatrix({ split, prompts }) {
  const ref = useReveal({ threshold: 0.25 })
  const [hover, setHover] = useState(null) // { kind: 'split'|'cat', key }

  const C = 7 // cell size
  const G = 1 // gap
  const P = C + G
  const groups = [
    { key: 'train', n: split.train, color: '#f2e8d2', label: 'Train' },
    { key: 'val', n: split.val, color: '#c27f35', label: 'Val' },
    { key: 'test', n: split.test, color: '#d6ad5c', label: 'Test' },
  ]
  const cats = [
    { key: 'NAT', n: prompts.NAT, label: 'Natural' },
    { key: 'RARE', n: prompts.RARE, label: 'Rare' },
    { key: 'NONCE', n: prompts.NONCE, label: 'Nonce' },
  ]
  const core = prompts.NAT + prompts.RARE + prompts.NONCE
  const GROUP_GAP = 6
  const CAT_GAP = 6
  const left = 56
  const top = 34

  // row positions
  const rows = []
  let y = top
  groups.forEach((g) => {
    for (let i = 0; i < g.n; i++) {
      rows.push({ y, group: g })
      y += P
    }
    y += GROUP_GAP
  })
  const coreH = y - top - GROUP_GAP

  // column positions
  const cols = []
  let x = left
  cats.forEach((c) => {
    for (let i = 0; i < c.n; i++) {
      cols.push({ x, cat: c })
      x += P
    }
    x += CAT_GAP
  })
  const coreRight = x - CAT_GAP
  const supX = coreRight + 34
  const width = supX + prompts.SUP * P + 10
  const height = top + coreH + 40

  const dim = (g, c) => {
    if (!hover) return 1
    if (hover.kind === 'split') return hover.key === g ? 1 : 0.12
    if (hover.kind === 'cat') return hover.key === c ? 1 : 0.12
    return 1
  }

  let cellIndex = 0
  return (
    <figure ref={ref} className="unroll" aria-label="Structure of the Burmese Handwritten Sentence Dataset">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto" role="img">
        <title>
          54 writers by 50 core prompts, grouped into 38 training, 6 validation and 10 test writers, plus a supplementary block of 10 writers by 15 prompts.
        </title>

        {/* column group headers */}
        {cats.map((c) => {
          const first = cols.find((k) => k.cat.key === c.key)
          return (
            <g key={c.key} onMouseEnter={() => setHover({ kind: 'cat', key: c.key })} onMouseLeave={() => setHover(null)} className="cursor-default">
              <text x={first.x} y={top - 18} className="fill-current font-mono" fontSize="8" letterSpacing="1">
                {c.key}
              </text>
              <text x={first.x} y={top - 8} fill="#a8977c" className="font-mono" fontSize="7">
                {c.n} prompts
              </text>
            </g>
          )
        })}
        <text x={supX} y={top - 18} className="fill-current font-mono" fontSize="8" letterSpacing="1">SUP</text>
        <text x={supX} y={top - 8} fill="#a8977c" className="font-mono" fontSize="7">15 prompts · 10 writers</text>

        {/* row group labels */}
        {groups.map((g) => {
          const r = rows.filter((k) => k.group.key === g.key)
          const y0 = r[0].y
          const y1 = r[r.length - 1].y + C
          return (
            <g key={g.key} onMouseEnter={() => setHover({ kind: 'split', key: g.key })} onMouseLeave={() => setHover(null)} className="cursor-default">
              <rect x={0} y={y0} width={left - 8} height={y1 - y0} fill="transparent" />
              <line x1={left - 10} y1={y0} x2={left - 10} y2={y1} stroke={g.color} strokeWidth="1.5" />
              <text x={left - 16} y={y0 + 8} textAnchor="end" fill={g.color} className="font-mono" fontSize="8" letterSpacing="1">
                {g.label.toUpperCase()}
              </text>
              <text x={left - 16} y={y0 + 18} textAnchor="end" fill="#a8977c" className="font-mono" fontSize="7">
                {g.n} writers
              </text>
            </g>
          )
        })}

        {/* core cells */}
        {rows.map((r, ri) =>
          cols.map((c, ci) => {
            const i = cellIndex++
            return (
              <rect
                key={`${ri}-${ci}`}
                x={c.x}
                y={r.y}
                width={C}
                height={C}
                fill={r.group.color}
                opacity={(c.cat.key === 'NONCE' ? 0.55 : c.cat.key === 'RARE' ? 0.75 : 0.92) * dim(r.group.key, c.cat.key)}
                style={{ transition: 'opacity .35s' }}
                data-i={i}
              />
            )
          }),
        )}

        {/* supplementary block */}
        {Array.from({ length: 10 }).map((_, ri) =>
          Array.from({ length: prompts.SUP }).map((__, ci) => (
            <rect
              key={`s-${ri}-${ci}`}
              x={supX + ci * P}
              y={top + ri * P}
              width={C}
              height={C}
              fill="none"
              stroke="#f2e8d2"
              strokeOpacity={hover ? 0.15 : 0.6}
              strokeWidth="0.8"
            />
          )),
        )}
        <text x={supX} y={top + 10 * P + 14} fill="#a8977c" className="font-mono" fontSize="7">
          same writers as core
        </text>
        <text x={supX} y={top + 10 * P + 24} fill="#a8977c" className="font-mono" fontSize="7">
          10 × 15 = 150 images
        </text>

        {/* totals */}
        <text x={left} y={top + coreH + 22} fill="#a8977c" className="font-mono" fontSize="7.5">
          54 × {core} = 2,700 core images  +  150 supplementary  =  2,850
        </text>
      </svg>
      <figcaption className="label text-mute mt-4 leading-relaxed">
        Dataset structure from published counts. Hover a split or a prompt type. Row order is schematic; no writer appears in more than one split.
      </figcaption>
    </figure>
  )
}
