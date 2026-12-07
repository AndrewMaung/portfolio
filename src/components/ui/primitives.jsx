import { useId } from 'react'
import { useReveal } from '../../hooks/motion'

/** Wrapper that reveals its children when scrolled into view. */
export function Reveal({ as: Tag = 'div', className = '', delay = 0, variant = 'reveal', children, ...rest }) {
  const ref = useReveal()
  return (
    <Tag ref={ref} className={`${variant} ${className}`} style={{ '--d': `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  )
}

/** Large heading split into masked lines. `lines` is an array of strings. */
export function MaskHeading({ as: Tag = 'h2', lines, className = '', step = 90 }) {
  const ref = useReveal()
  return (
    <Tag ref={ref} className={className}>
      {lines.map((l, i) => (
        <span key={i} className="mask-line">
          <span style={{ '--d': `${i * step}ms` }}>{l}</span>
          {i < lines.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  )
}

/**
 * Section head (Level 1): the English title in Jersey 15 pixel capitals with
 * its Burmese name set beside it at the cap line, the way အမောင်ဦး sits beside
 * AH. Burmese stays in Noto Sans Myanmar. size 'sm' steps one size down.
 */
export function SectionHead({ id, en, my, lede, kicker, tone = 'dark', size = 'md' }) {
  const ref = useReveal({ threshold: 0.3 })
  const dark = tone === 'dark'
  return (
    <header ref={ref} className="relative max-w-[60rem]">
      {kicker && <p className={`label mb-4 ${dark ? 'text-gold-soft' : 'text-sienna'}`}>{kicker}</p>}
      <div className="flex flex-wrap items-start gap-x-[0.6em] gap-y-2">
        <h2 id={id} className={`${size === 'sm' ? 'type-px1-sm' : 'type-px1'} min-w-0 ${dark ? 'text-ivory' : 'text-umber'}`}>{en}</h2>
        {my && (
          <p lang="my" className={`my-display text-[clamp(1.2rem,2vw,1.9rem)] leading-[1.4] ${dark ? 'text-gold-soft/90' : 'text-sienna'}`}>
            {my}
          </p>
        )}
      </div>
      {lede && (
        <p className={`mt-7 md:mt-9 max-w-[38rem] text-[1.06rem] leading-relaxed ${dark ? 'text-ivory/75' : 'text-umber/80'}`}>
          {lede}
        </p>
      )}
    </header>
  )
}

/**
 * Pixel seam: the edge where a dark section meets a light one, drawn as a
 * three-row dither in the colour of the section below (or above, with `up`).
 */
export function Seam({ color = '#e9dbbb', up = false, cell = 4 }) {
  const uid = useId().replace(/:/g, '')
  const rows = ['..x.....x...', 'x.xx.x.xxx.x', 'xxxxxxxxxxxx']
  const ordered = up ? [...rows].reverse() : rows
  return (
    <svg aria-hidden="true" className="block w-full" height={cell * 3} shapeRendering="crispEdges" style={{ marginBottom: -1 }}>
      <defs>
        <pattern id={`seam${uid}`} width={cell * 12} height={cell * 3} patternUnits="userSpaceOnUse">
          {ordered.flatMap((r, y) => [...r].map((c, x) => (c === 'x' ? <rect key={`${x}-${y}`} x={x * cell} y={y * cell} width={cell} height={cell} fill={color} /> : null)))}
        </pattern>
      </defs>
      <rect width="100%" height={cell * 3} fill={`url(#seam${uid})`} />
    </svg>
  )
}

/**
 * Modular grid overlay: the 12-column page grid drawn as hairlines.
 * Sits under content (parent needs `isolate`). Press G anywhere to emphasise it.
 */
export function GridOverlay({ tone = 'dark' }) {
  return (
    <div aria-hidden="true" className={`grid-overlay grid-overlay-${tone} pointer-events-none absolute inset-0 -z-10`}>
      <div className="page h-full">
        <div className="grid grid-cols-12 gap-x-4 h-full">
          {Array.from({ length: 12 }).map((_, i) => (
            <span key={i} className="grid-col h-full" />
          ))}
        </div>
      </div>
    </div>
  )
}

export function ExtLink({ href, children, className = '' }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`ink-link ${className}`}>
      {children} <span className="arrow arrow-ne" aria-hidden="true">↗</span>
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  )
}
