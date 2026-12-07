/*
 * AH MAUNG OO — custom SVG wordmark, three constructions.
 *
 *  terrace  Modular. Every letter is built cell by cell on a 9-row module grid
 *           (stroke = 2 modules). Outer corners step back one module, the
 *           profile of a Bagan terrace and of the mural's stepped frame. The
 *           cell structure also ties the name to the hero's computed points.
 *  arcade   Geometric. A fixed 20-unit stroke on a 90-unit cap height; the
 *           A and M are pointed arches, the O and G are ogival lenses.
 *  axis     Typeset from Anybody's outlines at three axis positions
 *           (50/900, 150/800, 100/900) and cut by a double rule taken from
 *           the mural's border bands.
 *
 * The SVG is always aria-hidden; the caller supplies the accessible text.
 */
import { useId } from 'react'
import outlines from './anybodyOutlines'

const GOLD = '#d6ad5c'
const GOLD_DEEP = '#c49a4a'

/* ------------------------------------------------------------- terrace ---- */
// '#' = ink cell, 'o' = accent cell, '.' = empty. 9 rows each.
const T = {
  A: ['..oooo..', '.##..##.', '.##..##.', '##....##', '##....##', '########', '########', '##....##', '##....##'],
  H: ['##....##', '##....##', '##....##', '##....##', '########', '########', '##....##', '##....##', '##....##'],
  M: ['###....###', '####..####', '##.####.##', '##..##..##', '##......##', '##......##', '##......##', '##......##', '##......##'],
  U: ['##....##', '##....##', '##....##', '##....##', '##....##', '##....##', '##....##', '########', '.######.'],
  N: ['###...##', '####..##', '##.##.##', '##.##.##', '##..####', '##..####', '##...###', '##....##', '##....##'],
  G: ['.######.', '########', '##......', '##......', '##..####', '##..####', '##....##', '########', '.######.'],
  O: ['.######.', '########', '##....##', '##....##', '##....##', '##....##', '##....##', '########', '.######.'],
  '.': ['..', '..', '..', '..', '..', '..', '..', 'oo', 'oo'],
}
function terraceRuns(word, capstone) {
  const cells = []
  let x = 0
  const chars = [...word]
  chars.forEach((ch, ci) => {
    const g = T[ch]
    if (!g) {
      x += 3
      return
    }
    g.forEach((row, r) => {
      let start = -1
      let kind = null
      for (let c = 0; c <= row.length; c++) {
        const k = row[c]
        const kk = k === 'o' && !capstone ? '#' : k
        const on = kk === '#' || kk === 'o'
        if (on && start < 0) {
          start = c
          kind = kk
        } else if (start >= 0 && (!on || kk !== kind)) {
          cells.push({ x: x + start, y: r, w: c - start, accent: kind === 'o', col: x + start })
          start = on ? c : -1
          kind = on ? kk : null
        }
      }
    })
    x += g[0].length + (ci < chars.length - 1 ? 2 : 0)
  })
  return { cells, width: x }
}

/* -------------------------------------------------------------- arcade ---- */
const A_W = 20 // stroke
const ARC = {
  A: { w: 70, d: 'M10 90 V46 C10 26 24 12 35 4 C46 12 60 26 60 46 V90 M10 62 H60' },
  H: { w: 64, d: 'M10 0 V90 M54 0 V90 M10 46 H54' },
  M: { w: 100, d: 'M10 90 V40 C10 22 20 10 30 4 C40 10 50 22 50 40 V90 M50 40 C50 22 60 10 70 4 C80 10 90 22 90 40 V90' },
  U: { w: 64, d: 'M10 0 V56 C10 72 20 82 32 86 C44 82 54 72 54 56 V0' },
  // N is a filled construction: a stroked diagonal would throw a miter spike
  N: { w: 66, fill: 'M0 90 V0 H20 L46 52 V0 H66 V90 H46 L20 38 V90 Z' },
  G: { w: 70, d: 'M58 26 C54 14 46 8 35 4 C14 16 10 34 10 46 C10 62 18 76 35 86 C52 76 60 62 60 48 H36' },
  O: { w: 70, d: 'M10 46 C10 62 18 76 35 86 C52 76 60 62 60 46 C60 34 56 16 35 4 C14 16 10 34 10 46 Z' },
  '.': { w: 22, dot: true },
}

/* ---------------------------------------------------------------- axis ---- */
const AXIS_FOR = (word) => (word === 'AH' ? 'cond' : word === 'MAUNG' ? 'wide' : 'norm')

/* ------------------------------------------------------------- layout ----- */
/**
 * lines: array of lines; each line is an array of words, e.g. [['AH','MAUNG'],['OO.']]
 * accentWords: words drawn in gold
 */
export default function Wordmark({
  variant = 'terrace',
  lines = [['AH', 'MAUNG'], ['OO.']],
  color = '#f2e8d2',
  accentWords = ['AH'],
  className = '',
  animate = true,
  style,
}) {
  const maskId = 'wmcut' + useId().replace(/:/g, '')
  const CAP = 90
  const LINE_GAP = variant === 'terrace' ? 20 : 18
  const WORD_GAP = variant === 'terrace' ? 40 : 34
  const LETTER_GAP = 10

  let maxW = 0
  const rendered = []
  lines.forEach((words, li) => {
    const y0 = li * (CAP + LINE_GAP)
    let x = 0
    words.forEach((word, wi) => {
      const fill = accentWords.includes(word) ? GOLD : color
      if (variant === 'terrace') {
        const U = 10
        const { cells, width } = terraceRuns(word, word === 'AH' || word.endsWith('.'))
        rendered.push(
          <g key={`${li}-${wi}`} data-word={word.replace('.', '')} transform={`translate(${x} ${y0})`}>
            {cells.map((c, i) => (
              <rect
                key={i}
                className={animate ? 'wm-cell' : undefined}
                x={c.x * U}
                y={c.y * U - 0.3}
                width={c.w * U + 0.3}
                height={U + 0.6}
                fill={c.accent ? GOLD_DEEP : fill}
                style={animate ? { '--d': `${(x / U + c.col) * 9 + c.y * 14}ms` } : undefined}
              />
            ))}
          </g>,
        )
        x += width * U
      } else if (variant === 'arcade') {
        const chars = [...word]
        chars.forEach((ch, ci) => {
          const g = ARC[ch]
          if (!g) return
          rendered.push(
            g.dot ? (
              <rect key={`${li}-${wi}-${ci}`} x={x + 2} y={y0 + CAP - 20} width="20" height="20" fill={GOLD_DEEP} />
            ) : g.fill ? (
              <path
                key={`${li}-${wi}-${ci}`}
                d={g.fill}
                transform={`translate(${x} ${y0})`}
                fill={fill}
                className={animate ? 'wm-fill' : undefined}
                style={animate ? { '--d': `${rendered.length * 70 + 500}ms` } : undefined}
              />
            ) : (
              <path
                key={`${li}-${wi}-${ci}`}
                d={g.d}
                transform={`translate(${x} ${y0})`}
                fill="none"
                stroke={fill}
                strokeWidth={A_W}
                strokeLinejoin="miter"
                strokeMiterlimit="8"
                className={animate ? 'wm-stroke' : undefined}
                pathLength={animate ? 1 : undefined}
                style={animate ? { '--d': `${(rendered.length) * 70}ms` } : undefined}
              />
            ),
          )
          x += g.w + (ci < chars.length - 1 ? LETTER_GAP : 0)
        })
      } else {
        const set = outlines[AXIS_FOR(word.replace('.', '') || word)]
        const k = CAP / set.cap
        const chars = [...word]
        chars.forEach((ch, ci) => {
          const g = set.glyphs[ch]
          if (!g) return
          rendered.push(
            <path
              key={`${li}-${wi}-${ci}`}
              d={g.d}
              transform={`translate(${x} ${y0}) scale(${k})`}
              fill={ch === '.' ? GOLD_DEEP : fill}
            />,
          )
          // tighten: optical spacing at large size
          x += g.adv * k - 4
        })
      }
      if (wi < words.length - 1) x += WORD_GAP
    })
    maxW = Math.max(maxW, x)
  })
  const H = lines.length * CAP + (lines.length - 1) * LINE_GAP
  const pad = variant === 'arcade' ? 2 : 0

  return (
    <svg
      viewBox={`${-pad} ${-pad} ${maxW + pad * 2} ${H + pad * 2}`}
      className={`block overflow-visible ${variant === 'arcade' && animate ? 'draw-wm' : ''} ${className}`}
      style={style}
      aria-hidden="true"
      focusable="false"
    >
      {variant === 'axis' && (
        <defs>
          <mask id={maskId} maskUnits="userSpaceOnUse" x="-10" y="-10" width={maxW + 20} height={H + 20}>
            <rect x="-10" y="-10" width={maxW + 20} height={H + 20} fill="#fff" />
            {lines.map((_, li) => (
              <g key={li}>
                <rect x="-10" y={li * (CAP + LINE_GAP) + 50} width={maxW + 20} height="2.2" fill="#000" />
                <rect x="-10" y={li * (CAP + LINE_GAP) + 55.5} width={maxW + 20} height="1.2" fill="#000" />
              </g>
            ))}
          </mask>
        </defs>
      )}
      {variant === 'axis' ? <g mask={`url(#${maskId})`}>{rendered}</g> : rendered}
    </svg>
  )
}

/* Implemented mark: terrace (owner's choice after the study). */
export const CHOSEN = 'terrace'

export const VARIANTS = [
  { id: 'terrace', name: 'A · Terrace', note: 'Modular cells, stepped corners, gold capstone' },
  { id: 'arcade', name: 'B · Arcade', note: 'Fixed stroke, pointed arches, ogival O' },
  { id: 'axis', name: 'C · Axis', note: 'Anybody at 50/900 · 150/800 · 100/900, cut by a double rule' },
]
