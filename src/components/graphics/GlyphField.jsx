import { useEffect, useRef } from 'react'
import { syllables } from '../../data/unicodeMyanmar'

/**
 * GlyphField — the hero artwork.
 *
 * A lattice of "data points" (a tensor-like grid) that gathers, left to right
 * in reading order, into the shape of real Myanmar text. The shape is sampled
 * from the browser's own shaped rendering of the string (canvas fillText,
 * which runs the font's OpenType shaping), so the glyph structure is never
 * hand-drawn or distorted. Once assembled, the true text is drawn faintly
 * underneath and the points respond to the cursor.
 *
 * Accessibility: decorative (aria-hidden). The text it depicts is provided
 * to assistive technology by the parent.
 */
/**
 * `place` (optional) lets a composition position the word:
 *   place(W, vh, wide) -> { boxW, x | cx, top, bottom, align: 'left'|'center' }
 * The word is fitted to boxW and to the band between top and bottom.
 * After layout the field publishes the syllable spans (canvas = hero coords)
 * as a `glyphlayout` window event, used to draw interlinear links.
 */
export default function GlyphField({ text = 'မြန်မာစာ', reduced = false, place = null }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const FONT = '"Noto Sans Myanmar", sans-serif'

    let W = 0, H = 0, dpr = 1
    let particles = []
    let lattice = []
    let glyphBox = null
    let raf = 0
    let running = false
    let visible = true
    let start = 0
    const pointer = { x: -9999, y: -9999, active: false }

    const build = () => {
      const rect = canvas.getBoundingClientRect()
      W = Math.max(1, rect.width)
      H = Math.max(1, rect.height)
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(W * dpr)
      canvas.height = Math.round(H * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      // ---- Where the word sits -------------------------------------------
      const wide = W >= 900
      const vh = Math.min(H, window.innerHeight || H)
      const boxW = wide ? W * 0.56 : W * 0.9
      // On narrow screens the word sits in a reserved band under the top line.
      // desktop: upper left; mobile: in its own band below the architecture
      const centerY = wide ? vh * 0.36 : vh * 0.62

      // Fit the font size to the box width.
      const off = document.createElement('canvas')
      const octx = off.getContext('2d', { willReadFrequently: true })
      octx.font = `700 100px ${FONT}`
      const m = octx.measureText(text)
      const P = place ? place(W, vh, wide) : null
      let size = (100 * (P ? P.boxW : boxW)) / Math.max(1, m.width)
      if (P && P.size) {
        size = P.size
      } else if (P) {
        // fit the band height too (ascent + descent scale linearly with size)
        const k = ((m.actualBoundingBoxAscent || 80) + (m.actualBoundingBoxDescent || 30)) / 100
        size = Math.min(size, (P.bottom - P.top) / k)
      } else {
        size = Math.min(size, vh * (wide ? 0.265 : 0.165))
      }
      octx.font = `700 ${size}px ${FONT}`
      const m2 = octx.measureText(text)
      const asc = m2.actualBoundingBoxAscent || size * 0.8
      const desc = m2.actualBoundingBoxDescent || size * 0.3
      const tw = m2.width
      let tx, baseline
      if (P) {
        tx = P.cx != null ? P.cx - tw / 2 : P.align === 'center' ? (W - tw) / 2 : P.x
        baseline = P.baseline != null ? P.baseline : P.bottom - desc
      } else {
        // desktop: anchored left, crossing into the architecture on the right
        tx = wide ? W * 0.05 : (W - tw) / 2
        baseline = centerY + (asc - desc) / 2
        // keep clear of the catalogue line under the navigation on desktop
        if (wide && baseline - asc < 150) baseline = 150 + asc
      }
      glyphBox = { x: tx, y: baseline, size, tw, asc, desc }

      // publish syllable spans for interlinear links
      let acc = ''
      const spans = syllables(text).map((syl) => {
        const x0 = tx + octx.measureText(acc).width
        acc += syl
        const x1 = tx + octx.measureText(acc).width
        return { syl, x0, x1 }
      })
      const layout = { spans, top: baseline - asc, bottom: baseline + desc, wide }
      window.__glyphLayout = layout
      window.dispatchEvent(new CustomEvent('glyphlayout', { detail: layout }))

      // ---- Sample the shaped glyphs ---------------------------------------
      off.width = Math.ceil(W)
      off.height = Math.ceil(H)
      octx.clearRect(0, 0, off.width, off.height)
      octx.fillStyle = '#fff'
      octx.font = `700 ${size}px ${FONT}`
      octx.textBaseline = 'alphabetic'
      octx.fillText(text, tx, baseline)

      const area = tw * (asc + desc)
      const target = W < 640 ? 1300 : 2600
      let step = Math.max(3, Math.round(Math.sqrt((area * 0.35) / target)))
      const data = octx.getImageData(0, 0, off.width, off.height).data
      const pts = []
      for (let y = 0; y < off.height; y += step) {
        for (let x = 0; x < off.width; x += step) {
          if (data[(y * off.width + x) * 4 + 3] > 140) pts.push([x, y])
        }
      }

      // ---- Lattice: the "uncomputed" grid -----------------------------------
      const gap = W < 640 ? 22 : 28
      lattice = []
      for (let y = gap; y < H; y += gap) for (let x = gap; x < W; x += gap) lattice.push([x, y])

      // Each particle starts on a lattice node and travels to a glyph sample.
      particles = pts.map(([x, y], i) => {
        const node = lattice[(i * 7919) % lattice.length]
        const accent = (i * 2654435761) % 100 < 14
        return {
          sx: node[0], sy: node[1],
          tx: x, ty: y,
          x: node[0], y: node[1],
          vx: 0, vy: 0,
          // delay follows reading direction (left → right) plus a little noise
          delay: ((x - tx) / Math.max(1, tw)) * 1100 + ((i * 37) % 300),
          accent,
          s: accent ? step * 0.66 : step * 0.5,
        }
      })
    }

    const ease = (t) => 1 - Math.pow(1 - t, 4)

    const draw = (now) => {
      const t = now - start
      ctx.clearRect(0, 0, W, H)

      // lattice — faint computation grid
      ctx.fillStyle = 'rgba(214,173,92,0.08)'
      for (let i = 0; i < lattice.length; i++) {
        const [x, y] = lattice[i]
        ctx.fillRect(x, y, 1, 1)
      }

      // underlying true text, fades in as points settle
      if (glyphBox) {
        const a = reduced ? 1 : Math.min(1, Math.max(0, (t - 1800) / 1400))
        if (a > 0) {
          ctx.save()
          ctx.globalAlpha = 0.16 * a
          ctx.fillStyle = '#c49a4a'
          ctx.font = `700 ${glyphBox.size}px ${FONT}`
          ctx.textBaseline = 'alphabetic'
          ctx.fillText(text, glyphBox.x, glyphBox.y)
          ctx.restore()
        }
      }

      const R = 90
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        let k = reduced ? 1 : ease(Math.min(1, Math.max(0, (t - p.delay) / 1600)))
        const hx = p.sx + (p.tx - p.sx) * k
        const hy = p.sy + (p.ty - p.sy) * k

        if (!reduced && k >= 1) {
          // settled — spring to home, repel from pointer
          let fx = (hx - p.x) * 0.08
          let fy = (hy - p.y) * 0.08
          if (pointer.active) {
            const dx = p.x - pointer.x
            const dy = p.y - pointer.y
            const d2 = dx * dx + dy * dy
            if (d2 < R * R && d2 > 0.01) {
              const d = Math.sqrt(d2)
              const f = (1 - d / R) * 6
              fx += (dx / d) * f
              fy += (dy / d) * f
            }
          }
          p.vx = (p.vx + fx) * 0.78
          p.vy = (p.vy + fy) * 0.78
          p.x += p.vx
          p.y += p.vy
        } else {
          p.x = hx
          p.y = hy
        }

        ctx.fillStyle = p.accent ? '#d6ad5c' : `rgba(242,232,210,${0.35 + 0.55 * k})`
        ctx.fillRect(p.x, p.y, p.s, p.s)
      }
    }

    const loop = (now) => {
      draw(now)
      if (running) raf = requestAnimationFrame(loop)
    }
    const play = () => {
      if (running || reduced || !visible || document.hidden) return
      running = true
      raf = requestAnimationFrame(loop)
    }
    const pause = () => {
      running = false
      cancelAnimationFrame(raf)
    }

    let cancelled = false
    const init = async () => {
      try {
        if (document.fonts?.load) {
          await Promise.race([
            document.fonts.load(`700 120px "Noto Sans Myanmar"`, text),
            new Promise((r) => setTimeout(r, 2500)),
          ])
        }
      } catch { /* fall through with whatever font is available */ }
      if (cancelled) return
      build()
      start = performance.now()
      if (reduced) draw(start + 10000)
      else play()
    }
    init()

    let rt = 0
    let lastW = window.innerWidth
    const onResize = () => {
      // Mobile browsers fire resize when the URL bar shows/hides; only a
      // width change needs a new layout.
      if (window.innerWidth === lastW) return
      lastW = window.innerWidth
      clearTimeout(rt)
      rt = setTimeout(() => {
        build()
        // keep the assembled state after a resize
        start = performance.now() - 10000
        particles.forEach((p) => { p.x = p.tx; p.y = p.ty })
        if (reduced) draw(performance.now())
      }, 150)
    }
    const onMove = (e) => {
      const r = canvas.getBoundingClientRect()
      pointer.x = e.clientX - r.left
      pointer.y = e.clientY - r.top
      pointer.active = true
    }
    const onLeave = () => { pointer.active = false }
    const onVis = () => (document.hidden ? pause() : play())

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      visible ? play() : pause()
    })
    io.observe(canvas)

    window.addEventListener('resize', onResize)
    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerleave', onLeave)
    document.addEventListener('visibilitychange', onVis)

    return () => {
      cancelled = true
      pause()
      io.disconnect()
      clearTimeout(rt)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [text, reduced, place])

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" aria-hidden="true" />
}
