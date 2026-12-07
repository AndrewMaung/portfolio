import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Pixel, spriteSize } from './Pixel'
import { useReducedMotion } from '../../hooks/motion'

/*
 * The site's hens. Original sprites (see tools/pixel-art.py): one small hen
 * in five breeds and four states (idle, step, peck, sleep), always drawn at
 * the same pixel size as the scene it stands in.
 *
 * <Walker> wanders inside its positioned parent along the bottom edge.
 *   mode="roam"  walks back and forth, stopping now and then to peck
 *   mode="pass"  crosses once, leaves, and returns only after `every` seconds
 * It animates only while on screen and the tab is visible; with reduced
 * motion it stands still at `rest` (0–1 of the band).
 *
 * Pass `say` to make the chicken a button: hover, focus or tap shows the
 * line in a small bubble and the chicken stops to peck.
 */


/** Speech bubble. Measures itself and nudges back inside the viewport. */
export function Bubble({ text, side = 'right', center = false }) {
  const ref = useRef(null)
  const [dx, setDx] = useState(0)
  useLayoutEffect(() => {
    const r = ref.current?.getBoundingClientRect()
    if (!r) return
    const m = 10
    if (r.right > window.innerWidth - m) setDx(window.innerWidth - m - r.right)
    else if (r.left < m) setDx(m - r.left)
  }, [text])
  const pos = center ? 'left-1/2' : side === 'left' ? 'right-0' : 'left-0'
  const base = center ? -50 : 0
  return (
    <span
      ref={ref}
      role="status"
      className={`pixel-bubble absolute bottom-full mb-2 ${pos} whitespace-nowrap`}
      style={{ transform: `translateX(calc(${base}% + ${dx}px))` }}
    >
      {text}
    </span>
  )
}

export function Walker({
  sprite = 'hen',
  breed = 'cream',
  scale = 3,
  mode = 'roam',
  every = 45,
  delay = 4,
  speed = 18,
  rest = 0.3,
  say,
  className = '',
}) {
  const reduced = useReducedMotion()
  const host = useRef(null)
  const body = useRef(null)
  const [frame, setFrame] = useState('idle')
  const [flip, setFlip] = useState(false)
  const [talk, setTalk] = useState(false)
  const st = useRef({ x: 0, dir: 1, mode: 'walk', t: 0, next: 3, frameT: 0, wait: delay, out: mode === 'pass' })
  const talkRef = useRef(false)
  const w = spriteSize(`${sprite}_idle`).w * scale

  useEffect(() => { talkRef.current = talk }, [talk])

  useEffect(() => {
    const el = host.current
    const parent = el?.parentElement
    if (!el || !parent) return
    const band = () => parent.clientWidth
    const s = st.current
    const place = () => { if (body.current) body.current.style.transform = `translate3d(${Math.round(s.x)}px,0,0)` }

    if (reduced) {
      s.x = Math.max(0, Math.min(band() - w, band() * rest))
      place()
      body.current.style.visibility = 'visible'
      return
    }
    if (mode === 'pass') { s.x = -w - 10; s.out = true } else { s.x = Math.max(0, band() * rest) }
    place()

    let raf = 0, last = 0, onScreen = false
    const tick = (now) => {
      const dt = Math.min(0.05, (now - (last || now)) / 1000)
      last = now
      const B = band()
      if (talkRef.current) {
        s.frameT += dt
        if (s.frameT > 0.22) { s.frameT = 0; setFrame((f) => (f === 'peck' ? 'idle' : 'peck')) }
      } else if (mode === 'pass' && s.out) {
        s.wait -= dt
        if (s.wait <= 0) { s.out = false; s.x = -w - 4; s.dir = 1; s.mode = 'walk'; s.next = 2 + Math.random() * 3; setFlip(false); body.current.style.visibility = 'visible' }
      } else {
        s.t += dt
        s.frameT += dt
        if (s.mode === 'walk') {
          s.x += s.dir * speed * (scale / 3) * dt
          if (s.frameT > 0.18) { s.frameT = 0; setFrame((f) => (f === 'step' ? 'idle' : 'step')) }
          if (mode === 'roam' && (s.x < 0 || s.x > B - w)) {
            s.x = Math.max(0, Math.min(B - w, s.x)); s.dir *= -1; setFlip(s.dir < 0)
          }
          if (mode === 'pass' && s.x > B + 8) { s.out = true; s.wait = every; body.current.style.visibility = 'hidden' }
          if (s.t > s.next) { s.mode = 'peck'; s.t = 0; s.next = 1.2 + Math.random() * 1.2 }
        } else {
          if (s.frameT > 0.2) { s.frameT = 0; setFrame((f) => (f === 'peck' ? 'idle' : 'peck')) }
          if (s.t > s.next) {
            s.mode = 'walk'; s.t = 0; s.next = 2.5 + Math.random() * 4
            if (mode === 'roam' && Math.random() < 0.45) { s.dir *= -1; setFlip(s.dir < 0) }
            setFrame('idle')
          }
        }
      }
      place()
      if (onScreen && !document.hidden) raf = requestAnimationFrame(tick)
    }
    const start = () => { cancelAnimationFrame(raf); last = 0; raf = requestAnimationFrame(tick) }
    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting
      if (onScreen) start(); else cancelAnimationFrame(raf)
    })
    io.observe(parent)
    const vis = () => { if (!document.hidden && onScreen) start() }
    document.addEventListener('visibilitychange', vis)
    if (mode === 'pass') body.current.style.visibility = 'hidden'
    return () => { cancelAnimationFrame(raf); io.disconnect(); document.removeEventListener('visibilitychange', vis) }
  }, [reduced, mode, every, speed, scale, rest, w])

  // a spoken line lasts 2.6 s
  useEffect(() => {
    if (!talk) return
    const t = setTimeout(() => { setTalk(false); setFrame('idle') }, 2600)
    return () => clearTimeout(t)
  }, [talk])

  const side = st.current.x > (host.current?.parentElement?.clientWidth || 0) / 2 ? 'left' : 'right'
  const img = <Pixel name={`${sprite}_${frame}`} breed={breed} scale={scale} flip={flip} />

  return (
    <div ref={host} className={`absolute inset-x-0 bottom-0 h-0 pointer-events-none ${className}`} aria-hidden={say ? undefined : true}>
      <div ref={body} className="absolute bottom-0 left-0 will-change-transform" style={{ width: w }}>
        {say ? (
          <button
            type="button"
            className="pixel-hit relative block pointer-events-auto"
            aria-label={`A small ${breed} chicken. ${say}`}
            onClick={() => setTalk(true)}
            onMouseEnter={() => setTalk(true)}
            onFocus={() => setTalk(true)}
          >
            {img}
            {talk && <Bubble text={say} side={side} />}
          </button>
        ) : (
          img
        )}
      </div>
    </div>
  )
}

/** A chicken that stays put: sitting by a sign, or asleep. */
export function Sitter({ sprite = 'hen', breed = 'cream', scale = 3, state = 'idle', flip = false, say, className = '' }) {
  const reduced = useReducedMotion()
  const [talk, setTalk] = useState(false)
  const [frame, setFrame] = useState(state)
  useEffect(() => {
    if (!talk) return
    if (reduced) { const t = setTimeout(() => setTalk(false), 2600); return () => clearTimeout(t) }
    let n = 0
    const iv = setInterval(() => { n++; setFrame((f) => (f === 'peck' ? 'idle' : 'peck')); if (n > 8) { clearInterval(iv); setFrame(state); setTalk(false) } }, 260)
    return () => clearInterval(iv)
  }, [talk, reduced, state])

  const img = <Pixel name={`${sprite}_${frame}`} breed={breed} scale={scale} flip={flip} />
  const zs = state === 'sleep' && (
    <span aria-hidden="true" className={`absolute -top-4 ${flip ? 'left-0' : 'right-0'} text-gold-soft ${reduced ? '' : 'pixel-z'}`}>
      {/* a 4 × 4 z on the scene's own pixel grid */}
      <svg width={4 * scale} height={4 * scale} viewBox="0 0 4 4" shapeRendering="crispEdges" className="pixel block">
        {['1111', '0010', '0100', '1111'].flatMap((r, y) => [...r].map((b, x) => (b === '1' ? <rect key={`${x}${y}`} x={x} y={y} width={1} height={1} fill="currentColor" /> : null)))}
      </svg>
    </span>
  )
  if (!say) return <span className={`relative inline-block ${className}`} aria-hidden="true">{img}{zs}</span>
  return (
    <button
      type="button"
      className={`pixel-hit relative inline-block ${className}`}
      aria-label={`A small ${breed} chicken. ${say}`}
      onClick={() => setTalk(true)}
      onMouseEnter={() => setTalk(true)}
      onFocus={() => setTalk(true)}
    >
      {img}
      {zs}
      {talk && <Bubble text={say} side={flip ? 'right' : 'left'} />}
    </button>
  )
}
