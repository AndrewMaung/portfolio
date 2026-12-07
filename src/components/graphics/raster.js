/*
 * Rasterise one Myanmar glyph into an n × n grid of ink coverage (0–1),
 * the way a small recogniser's input layer would see it.
 *
 * The glyph is typeset in Noto Sans Myanmar, its ink box is scaled to fill
 * `fit` of the frame (preserving aspect) and centred — the same normalisation
 * MNIST-style datasets use — then each cell averages the alpha it covers.
 * Shared by the MyanNet entry and the Script Lab.
 */
let canvas = null
let fontReady = null

export function fontLoaded(sample = 'ကခဂ၀၁၂') {
  if (!fontReady) {
    fontReady = Promise.race([
      document.fonts?.load('400 120px "Noto Sans Myanmar"', sample) ?? Promise.resolve(),
      new Promise((r) => setTimeout(r, 2500)),
    ]).catch(() => {})
  }
  return fontReady
}

export function rasterize(ch, n, { fit = 0.8, S = 168 } = {}) {
  canvas = canvas || document.createElement('canvas')
  canvas.width = S
  canvas.height = S
  const x = canvas.getContext('2d', { willReadFrequently: true })
  x.clearRect(0, 0, S, S)
  x.fillStyle = '#fff'
  x.textBaseline = 'alphabetic'
  x.font = `400 ${S * 0.6}px "Noto Sans Myanmar"`
  const m = x.measureText(ch)
  const gw = Math.max(1, m.actualBoundingBoxLeft + m.actualBoundingBoxRight)
  const gh = Math.max(1, m.actualBoundingBoxAscent + m.actualBoundingBoxDescent)
  const k = (S * fit) / Math.max(gw, gh)
  x.save()
  x.translate(S / 2, S / 2)
  x.scale(k, k)
  x.fillText(ch, -gw / 2 + m.actualBoundingBoxLeft, -gh / 2 + m.actualBoundingBoxAscent)
  x.restore()
  const data = x.getImageData(0, 0, S, S).data
  const out = new Float32Array(n * n)
  const b = S / n
  for (let j = 0; j < n; j++) {
    for (let i = 0; i < n; i++) {
      let sum = 0
      let cnt = 0
      const y0 = Math.floor(j * b), y1 = Math.floor((j + 1) * b)
      const x0 = Math.floor(i * b), x1 = Math.floor((i + 1) * b)
      for (let yy = y0; yy < y1; yy++) for (let xx = x0; xx < x1; xx++) { sum += data[(yy * S + xx) * 4 + 3]; cnt++ }
      out[j * n + i] = cnt ? sum / cnt / 255 : 0
    }
  }
  return out
}

/** Euclidean distance between two grids of the same size. */
export function distance(a, b) {
  let s = 0
  for (let i = 0; i < a.length; i++) { const d = a[i] - b[i]; s += d * d }
  return Math.sqrt(s)
}
