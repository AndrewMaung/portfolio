import { memo, useMemo } from 'react'
import { PAL, BREEDS, SPRITES } from './sprites'

/*
 * Pixel art renderer.
 * One art pixel = one SVG unit; horizontal runs of the same colour are merged
 * into one <rect>, so even the desk scene is a few hundred nodes at most.
 * Rendered with shape-rendering="crispEdges" and always at an integer scale,
 * so edges stay sharp on every screen.
 *
 * Scale rule for the whole site: chickens and markers at 3, scenes at 3–4,
 * never fractional.
 */
function runs(rows, pal) {
  const out = []
  rows.forEach((r, y) => {
    let x = 0
    while (x < r.length) {
      const ch = r[x]
      let n = 1
      while (x + n < r.length && r[x + n] === ch) n++
      if (ch !== '.') out.push({ x, y, w: n, fill: pal[ch] })
      x += n
    }
  })
  return out
}

const cache = new Map()
function getRuns(name, breed, tint) {
  const key = name + '|' + breed + '|' + (tint || '')
  if (!cache.has(key)) {
    const rows = SPRITES[name]
    if (!rows) throw new Error(`Unknown sprite: ${name}`)
    const pal = tint ? new Proxy({}, { get: () => tint }) : { ...PAL, ...(BREEDS[breed] || BREEDS.cream) }
    cache.set(key, { w: rows[0].length, h: rows.length, rects: runs(rows, pal) })
  }
  return cache.get(key)
}

export const spriteSize = (name) => ({ w: SPRITES[name][0].length, h: SPRITES[name].length })

/** A single sprite. Decorative by default (aria-hidden); pass `title` to expose it. */
export const Pixel = memo(function Pixel({ name, breed = 'cream', scale = 3, flip = false, tint, className = '', style, title }) {
  const { w, h, rects } = useMemo(() => getRuns(name, breed, tint), [name, breed, tint])
  return (
    <svg
      width={w * scale}
      height={h * scale}
      viewBox={`0 0 ${w} ${h}`}
      shapeRendering="crispEdges"
      className={`pixel block ${className}`}
      style={{ transform: flip ? 'scaleX(-1)' : undefined, ...style }}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      {rects.map((r, i) => (
        <rect key={i} x={r.x} y={r.y} width={r.w} height={1} fill={r.fill} />
      ))}
    </svg>
  )
})

/* ------------------------------------------------------------ pixel type --
 * A 5×7 capital alphabet drawn on the same grid as the sprites. Used
 * sparingly: the Script Lab title, the DatarrX sign and the sleeping z's.
 */
const FONT = {
  A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
  B: ['11110', '10001', '10001', '11110', '10001', '10001', '11110'],
  C: ['01111', '10000', '10000', '10000', '10000', '10000', '01111'],
  D: ['11110', '10001', '10001', '10001', '10001', '10001', '11110'],
  E: ['11111', '10000', '10000', '11110', '10000', '10000', '11111'],
  F: ['11111', '10000', '10000', '11110', '10000', '10000', '10000'],
  G: ['01111', '10000', '10000', '10011', '10001', '10001', '01111'],
  H: ['10001', '10001', '10001', '11111', '10001', '10001', '10001'],
  I: ['11111', '00100', '00100', '00100', '00100', '00100', '11111'],
  K: ['10001', '10010', '10100', '11000', '10100', '10010', '10001'],
  L: ['10000', '10000', '10000', '10000', '10000', '10000', '11111'],
  M: ['10001', '11011', '10101', '10101', '10001', '10001', '10001'],
  N: ['10001', '11001', '10101', '10011', '10001', '10001', '10001'],
  O: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'],
  P: ['11110', '10001', '10001', '11110', '10000', '10000', '10000'],
  R: ['11110', '10001', '10001', '11110', '10100', '10010', '10001'],
  S: ['01111', '10000', '10000', '01110', '00001', '00001', '11110'],
  T: ['11111', '00100', '00100', '00100', '00100', '00100', '00100'],
  U: ['10001', '10001', '10001', '10001', '10001', '10001', '01110'],
  X: ['10001', '10001', '01010', '00100', '01010', '10001', '10001'],
  Y: ['10001', '10001', '01010', '00100', '00100', '00100', '00100'],
  Z: ['11111', '00001', '00010', '00100', '01000', '10000', '11111'],
  z: ['00000', '00000', '11111', '00010', '00100', '01000', '11111'],
  ' ': ['000', '000', '000', '000', '000', '000', '000'],
  '.': ['0', '0', '0', '0', '0', '0', '1'],
}

export const PixelText = memo(function PixelText({ text, scale = 4, color = 'currentColor', gap = 1, className = '', title }) {
  const { w, rects } = useMemo(() => {
    let x = 0
    const rects = []
    ;[...text].forEach((ch, i) => {
      const g = FONT[ch] || FONT[' ']
      g.forEach((row, y) => {
        ;[...row].forEach((b, dx) => { if (b === '1') rects.push({ x: x + dx, y }) })
      })
      x += g[0].length + (i < text.length - 1 ? gap : 0)
    })
    return { w: x, rects }
  }, [text, gap])
  return (
    <svg
      width={w * scale}
      height={7 * scale}
      viewBox={`0 0 ${w} 7`}
      shapeRendering="crispEdges"
      className={`pixel block ${className}`}
      role="img"
      aria-label={title ?? text}
    >
      {rects.map((r, i) => <rect key={i} x={r.x} y={r.y} width={1} height={1} fill={color} />)}
    </svg>
  )
})
