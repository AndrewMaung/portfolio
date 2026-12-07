import { useEffect, useMemo, useState } from 'react'
import { fontLoaded, rasterize } from './raster'

const DIGITS = ['၀', '၁', '၂', '၃', '၄', '၅', '၆', '၇', '၈', '၉']

/**
 * "What a small network sees": a Myanmar digit rasterised to an N×N grid.
 * The digit is typeset with Noto Sans Myanmar and sampled in the browser —
 * it illustrates input resolution, it is not a dataset sample.
 */
export default function PixelDigit({ max = 340 }) {
  const [d, setD] = useState(5)
  const [n, setN] = useState(16)
  const [cells, setCells] = useState([])
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let alive = true
    fontLoaded(DIGITS.join('')).then(() => alive && setReady(true))
    return () => { alive = false }
  }, [])

  useEffect(() => {
    if (ready) setCells([...rasterize(DIGITS[d], n)])
  }, [d, n, ready])

  const lit = useMemo(() => cells.filter((v) => v > 0.25).length, [cells])

  return (
    <figure className="w-full" style={{ '--pd': `${max}px` }}>
      <div className="flex flex-wrap gap-1 mb-5" role="group" aria-label="Choose a Myanmar digit">
        {DIGITS.map((g, i) => (
          <button
            key={g}
            type="button"
            onClick={() => setD(i)}
            aria-pressed={d === i}
            aria-label={`Digit ${i}`}
            className={`font-my w-9 h-10 text-lg leading-none border transition-colors ${d === i ? 'bg-gold border-gold text-umber' : 'border-ivory/20 text-ivory/80 hover:border-ivory'}`}
          >
            <span lang="my">{g}</span>
          </button>
        ))}
      </div>

      <div
        className="grid aspect-square w-full max-w-[var(--pd)] border border-ivory/15 bg-umber-2"
        style={{ gridTemplateColumns: `repeat(${n}, 1fr)` }}
        aria-hidden="true"
      >
        {cells.map((v, i) => (
          <span
            key={i}
            style={{
              background: v > 0.02 ? `rgba(242,232,210,${Math.min(1, v * 1.15)})` : 'transparent',
              outline: '0.5px solid rgba(242,232,210,0.06)',
              transition: 'background .25s',
            }}
          />
        ))}
      </div>

      <div className="mt-5 max-w-[var(--pd)]">
        <label className="flex items-center justify-between label text-mute">
          <span>Input grid</span>
          <span className="font-mono text-ivory">{n} × {n}</span>
        </label>
        <input
          type="range"
          min="6"
          max="28"
          step="1"
          value={n}
          onChange={(e) => setN(Number(e.target.value))}
          className="w-full mt-2 accent-[#d6ad5c]"
          aria-label="Input grid resolution"
        />
      </div>
      <figcaption className="label text-mute mt-4 leading-relaxed max-w-[var(--pd)]">
        <span lang="my" className="font-my normal-case tracking-normal">{DIGITS[d]}</span> ({d}) typeset and resampled to {n}×{n}: {lit} active cells. Illustration of input resolution, not a dataset sample.
      </figcaption>
    </figure>
  )
}
