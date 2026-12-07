import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import { person } from '../../data/content'

/* ---------------------------------------------------------------- Tagline --
 * "Building intelligence. / Advancing language." as a typographic lockup:
 * both lines are fitted to exactly the same measure, one on the narrow end of
 * Anybody's width axis and one on the wide end. The full stops are the gold
 * module square of the wordmark. Real text throughout.
 */
const LINE_STYLE = [
  { fontStretch: '64%', fontWeight: 900 },
  { fontStretch: '150%', fontWeight: 800 },
]

export function TaglineLockup({ className = '', colors = ['text-ivory', 'text-gold-soft'], scale = [1, 1], stacked = true, as: Tag = 'p' }) {
  const box = useRef(null)
  const meas = useRef([])
  const [sizes, setSizes] = useState(null)
  const [s0, s1] = scale

  const fit = useCallback(() => {
    const el = box.current
    if (!el) return
    const W = el.offsetWidth
    if (!W) return
    const k = [s0, s1]
    const next = meas.current.map((m, i) => {
      // layout width (offsetWidth ignores any rotation applied by the parent)
      const w = m ? m.offsetWidth : 1
      return Math.round(((100 * W * k[i]) / Math.max(1, w)) * 100) / 100
    })
    setSizes((prev) => (prev && prev[0] === next[0] && prev[1] === next[1] ? prev : next))
  }, [s0, s1])

  useLayoutEffect(() => {
    fit()
    const ro = new ResizeObserver(fit)
    if (box.current) ro.observe(box.current)
    document.fonts?.ready.then(fit)
    return () => ro.disconnect()
  }, [fit])

  const words = [person.headline[0].replace(/\.$/, ''), person.headline[1].replace(/\.$/, '')]
  const Dot = () => <span aria-hidden="true" className="inline-block bg-gold align-baseline ml-[0.08em]" style={{ width: '0.17em', height: '0.17em' }} />

  return (
    <Tag ref={box} className={`relative ${className}`}>
      {/* invisible measuring copies at 100px */}
      <span aria-hidden="true" className="absolute left-0 top-0 invisible whitespace-nowrap pointer-events-none">
        {words.map((w, i) => (
          <span key={i} ref={(n) => (meas.current[i] = n)} className="display inline-block" style={{ ...LINE_STYLE[i], fontSize: 100, lineHeight: 1 }}>
            {w}<Dot />
          </span>
        ))}
      </span>
      {words.map((w, i) => (
        <span
          key={i}
          className={`display ${stacked ? 'block' : 'inline'} whitespace-nowrap ${colors[i]}`}
          style={{ ...LINE_STYLE[i], fontSize: sizes ? sizes[i] : undefined, lineHeight: 0.92, letterSpacing: i === 0 ? '0' : '-0.02em' }}
        >
          {w}<Dot />
          {i === 0 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  )
}
