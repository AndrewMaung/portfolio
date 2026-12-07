import { useEffect, useMemo, useRef, useState } from 'react'
import { SectionHead, GridOverlay } from './ui/primitives'
import { CONSONANTS } from './graphics/CharacterGrid'
import { fontLoaded, rasterize, distance } from './graphics/raster'
import { nameOf, hasSegmenter, isMark, myClass, graphemes, syllables } from '../data/unicodeMyanmar'

const WORDS = [
  { w: 'အမောင်ဦး', gloss: 'Ah Maung Oo', note: 'the vowel sign ေ is stored after မ but drawn before it' },
  { w: 'မင်္ဂလာပါ', gloss: 'hello (mingalaba)', note: 'kinzi: a stacked nasal written above the next consonant' },
  { w: 'ကျောင်း', gloss: 'school', note: 'a vowel sign stored after the consonant but drawn before it' },
  { w: 'မြန်မာ', gloss: 'Myanmar', note: 'medial ra wraps around its consonant' },
  { w: 'လက်ရေး', gloss: 'handwriting', note: 'asat closes a syllable' },
  { w: 'ဉာဏ်ရည်တု', gloss: 'artificial intelligence', note: 'three syllables, nine code points' },
  { w: 'ဘာသာစကား', gloss: 'language', note: 'visarga marks a high tone' },
]

const CLASS_COLOR = {
  consonant: '#f2e8d2',
  medial: '#dcbb73',
  'vowel sign': '#d6ad5c',
  'asat (vowel killer)': '#a8977c',
  'stacking (virama)': '#c27f35',
  'tone / nasal mark': '#c9774a',
  'independent vowel': '#f2e8d2',
  digit: '#f2e8d2',
  punctuation: '#a8977c',
}

const hex = (cp) => cp.toString(16).toUpperCase().padStart(4, '0')

/* ------------------------------------------------------------------ Digits --
 * Myanmar digits (U+1040–U+1049) and the two letters they are routinely
 * confused with. Every control here computes something.
 */
const OTHER_NAMES = { 0x20: 'Space', 0x200b: 'Zero Width Space', 0x200c: 'Zero Width Non-Joiner', 0x200d: 'Zero Width Joiner' }
const toMy = (s) => s.replace(/[0-9]/g, (d) => String.fromCharCode(0x1040 + Number(d)))
const toLatin = (s) => s.replace(/[၀-၉]/g, (d) => String(d.charCodeAt(0) - 0x1040))

const PAIRS = [
  { digit: '၀', letter: 'ဝ', dName: 'Digit Zero', lName: 'Letter Wa' },
  { digit: '၇', letter: 'ရ', dName: 'Digit Seven', lName: 'Letter Ra' },
]
const LOOK = { 'ဝ': '၀', 'ရ': '၇' }
const isDigit = (c) => c >= '၀' && c <= '၉'
const isSign = (c) => c >= 'ါ' && c <= 'ှ' // vowel signs and medials attached to a letter

/** Replace ဝ / ရ with ၀ / ၇ when they sit inside a run of Myanmar digits
 *  (a digit on either side, no vowel sign or medial attached). */
function fixLookalikes(s) {
  const a = [...s]
  const changed = new Set()
  // repeat until stable, so runs like ဝဝ၁ resolve from either side
  for (let pass = true; pass; ) {
    pass = false
    a.forEach((c, i) => {
      if (!LOOK[c]) return
      const prev = a[i - 1], next = a[i + 1]
      if (((prev && isDigit(prev)) || (next && isDigit(next))) && !(next && isSign(next))) {
        a[i] = LOOK[c]
        changed.add(i)
        pass = true
      }
    })
  }
  return { out: a.join(''), changed: [...changed] }
}

function DigitLab() {
  const [num, setNum] = useState('2026')
  const [pair, setPair] = useState(0)
  const [overlay, setOverlay] = useState(false)
  const [raw, setRaw] = useState('ဖုန်း ၀၉ ဝ၇၅ ၄ရ၁၂')
  const P = PAIRS[pair]
  // digits of either script, with spaces, commas or a decimal point between them
  const bad = [...new Set([...num].filter((c) => !/[0-9\u1040-\u1049 ,.]/.test(c)))]
  const valid = num.trim() !== '' && bad.length === 0
  const my = valid ? toMy(num) : ''
  const latin = valid ? toLatin(num) : ''
  const fixed = useMemo(() => fixLookalikes(raw), [raw])

  return (
    <div className="grid grid-cols-12 gap-x-4 md:gap-x-8 gap-y-14">
      <div className="col-span-12 lg:col-span-4">
        <p className="text-ivory/75 leading-relaxed">
          Myanmar has its own ten digits. Two of them are drawn almost exactly like letters, so scanned forms and typed text
          mix them up — and a model trained on clean data will read a phone number as a word. Cleaning that up is one of the first
          normalisation steps in a Burmese text pipeline.
        </p>
      </div>

      {/* converter */}
      <div className="col-span-12 md:col-span-6 lg:col-span-4">
        <label className="block">
          <span className="label text-mute">Type a number — Latin or Myanmar digits</span>
          <input
            value={num}
            inputMode="text"
            maxLength={24}
            aria-invalid={!valid && num !== ''}
            aria-describedby="num-msg"
            onChange={(e) => setNum(e.target.value)}
            className={`mt-2 w-full bg-transparent border-b ${!valid && num !== '' ? 'border-sienna' : 'border-ivory/30'} focus:border-gold outline-none font-mono text-xl py-2`}
          />
        </label>
        <p id="num-msg" className={`label mt-2 ${bad.length ? 'text-[#e0896a]' : 'text-mute'}`} aria-live="polite">
          {num === ''
            ? 'Enter digits 0–9 or ၀–၉.'
            : bad.length
              ? `Not a digit: ${bad.slice(0, 4).map((c) => `“${c}”`).join(' ')}. Use 0–9 or ၀–၉ (spaces, commas and a decimal point are kept).`
              : 'Converted both ways.'}
        </p>
        <ToolBar
          onExample={() => setNum(['2026', '၁၉၄၇', '1,250', '3.14'][Math.floor(Math.random() * 4)])}
          copies={[{ label: 'Copy Myanmar', text: my }, { label: 'Copy Latin', text: latin }]}
          onClear={() => setNum('')}
          onReset={() => setNum('2026')}
        />
        <div className="mt-6 grid grid-cols-2 gap-6" aria-live="polite">
          <div>
            <p className="label text-mute">Myanmar</p>
            <p lang="my" className="my-display text-[clamp(2.2rem,5vw,3.4rem)] leading-[1.5] text-gold-soft break-all">{my || '—'}</p>
          </div>
          <div>
            <p className="label text-mute">Latin</p>
            <p className="display w-75 text-[clamp(2.2rem,5vw,3.4rem)] leading-[1.5] break-all">{latin || '—'}</p>
          </div>
        </div>
        <ol className="mt-4 flex flex-wrap gap-x-3 gap-y-1 tech text-mute normal-case" aria-label="Myanmar code points">
          {[...my].filter((c) => /[\u1040-\u1049]/.test(c)).map((c, i) => <li key={i}>U+{hex(c.codePointAt(0))}</li>)}
        </ol>
      </div>

      {/* look-alikes */}
      <div className="col-span-12 md:col-span-6 lg:col-span-4">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2" role="group" aria-label="Look-alike pair">
          {PAIRS.map((p, i) => (
            <button
              key={p.digit}
              type="button"
              aria-pressed={pair === i}
              onClick={() => setPair(i)}
              className={`label ink-link ${pair === i ? 'text-gold-soft bg-[length:100%_1px]' : 'text-ivory/70'}`}
            >
              <span lang="my" className="font-my text-base mr-1">{p.digit}</span>/ <span lang="my" className="font-my text-base ml-1">{p.letter}</span>
            </button>
          ))}
          <button type="button" aria-pressed={overlay} onClick={() => setOverlay((v) => !v)} className={`label ink-link ml-auto ${overlay ? 'text-gold-soft bg-[length:100%_1px]' : 'text-ivory/70'}`}>
            {overlay ? 'Side by side' : 'Overlay'}
          </button>
        </div>
        <div className="relative mt-4 h-[200px] border border-ivory/15 flex items-center justify-center overflow-hidden">
          <span
            lang="my"
            className="font-my text-[8rem] leading-none text-ivory transition-transform duration-700 ease-leaf motion-reduce:transition-none"
            style={{ transform: overlay ? 'translateX(0)' : 'translateX(-62%)' }}
          >
            {P.digit}
          </span>
          <span
            lang="my"
            className="absolute font-my text-[8rem] leading-none text-gold mix-blend-screen transition-transform duration-700 ease-leaf motion-reduce:transition-none"
            style={{ transform: overlay ? 'translateX(0)' : 'translateX(62%)', opacity: overlay ? 0.75 : 1 }}
          >
            {P.letter}
          </span>
        </div>
        <dl className="mt-3 grid grid-cols-2 gap-4 text-sm">
          <div><dt className="tech text-mute">U+{hex(P.digit.codePointAt(0))}</dt><dd className="text-ivory">{P.dName}</dd></div>
          <div><dt className="tech text-gold">U+{hex(P.letter.codePointAt(0))}</dt><dd className="text-gold-soft">{P.lName}</dd></div>
        </dl>
        <p className="mt-3 font-mono text-xs text-mute">'{P.digit}' === '{P.letter}' <span className="text-ivory">→ false</span></p>
      </div>

      {/* clean-up */}
      <div className="col-span-12 lg:col-span-8 lg:col-start-5">
        <label className="block">
          <span className="label text-mute">Paste text with numbers — letters standing in for digits are corrected</span>
          <input
            lang="my"
            value={raw}
            maxLength={60}
            onChange={(e) => setRaw(e.target.value)}
            className="mt-2 w-full bg-transparent border-b border-ivory/30 focus:border-gold outline-none font-my text-xl py-2"
          />
        </label>
        <ToolBar
          onExample={() => setRaw('ဖုန်း ၀၉ ဝ၇၅ ၄ရ၁၂')}
          copies={[{ label: 'Copy corrected', text: fixed.out }]}
          onClear={() => setRaw('')}
          onReset={() => setRaw('ဖုန်း ၀၉ ဝ၇၅ ၄ရ၁၂')}
        />
        <p lang="my" className="mt-5 font-my text-[1.7rem] leading-[1.9]" aria-live="polite">
          {[...fixed.out].map((c, i) =>
            fixed.changed.includes(i) ? (
              <mark key={i} className="bg-gold text-umber px-0.5">{c}</mark>
            ) : (
              <span key={i}>{c}</span>
            ),
          )}
        </p>
        <p className="label text-mute mt-2">
          {fixed.changed.length
            ? `${fixed.changed.length} letter${fixed.changed.length > 1 ? 's' : ''} inside a number replaced with the digit it imitates.`
            : raw.trim() === '' ? 'Paste some text to check.' : 'Nothing to correct: no ဝ or ရ is standing inside a number.'}{' '}
          A letter carrying a vowel sign or medial is left alone — that is a word, not a digit.
        </p>
      </div>
    </div>
  )
}

/* --------------------------------------------------------------- toolbar --
 * Shared controls for every instrument: load an example, copy a result,
 * clear the input, reset to the starting state. Copy uses the async
 * clipboard API with a textarea fallback, and reports what happened.
 */
async function copyText(t) {
  try {
    await navigator.clipboard.writeText(t)
    return true
  } catch {
    try {
      const ta = document.createElement('textarea')
      ta.value = t
      ta.setAttribute('readonly', '')
      ta.style.position = 'fixed'
      ta.style.opacity = '0'
      document.body.appendChild(ta)
      ta.select()
      const ok = document.execCommand('copy')
      ta.remove()
      return ok
    } catch {
      return false
    }
  }
}

function ToolBar({ onExample, copies = [], onClear, onReset }) {
  const [msg, setMsg] = useState('')
  useEffect(() => {
    if (!msg) return
    const t = setTimeout(() => setMsg(''), 2200)
    return () => clearTimeout(t)
  }, [msg])
  const btn = 'label px-2.5 py-1.5 border border-ivory/20 text-ivory/85 hover:border-gold hover:text-gold-soft disabled:opacity-40 disabled:hover:border-ivory/20 disabled:hover:text-ivory/85 transition-colors'
  return (
    <div className="flex flex-wrap items-center gap-2 mt-3" role="group" aria-label="Tool actions">
      {onExample && <button type="button" className={btn} onClick={onExample}>Example</button>}
      {copies.map((c) => (
        <button
          key={c.label}
          type="button"
          className={btn}
          disabled={!c.text}
          onClick={async () => setMsg((await copyText(c.text)) ? `${c.label}: copied` : 'Copy failed — select the text and copy it manually')}
        >
          {c.label}
        </button>
      ))}
      {onClear && <button type="button" className={btn} onClick={onClear}>Clear</button>}
      {onReset && <button type="button" className={btn} onClick={onReset}>Reset</button>}
      <span className="label text-gold-soft" role="status" aria-live="polite">{msg}</span>
    </div>
  )
}

function WordAnatomy() {
  const [text, setText] = useState(WORDS[0].w)
  const [step, setStep] = useState(null) // number of code points shown, null = all
  const preset = WORDS.find((x) => x.w === text)

  const cps = useMemo(() => [...text].map((ch) => ({ ch, cp: ch.codePointAt(0) })), [text])
  const clusters = useMemo(() => graphemes(text), [text])
  const sylls = useMemo(() => syllables(text), [text])
  const prefixes = useMemo(() => cps.map((_, i) => cps.slice(0, i + 1).map((c) => c.ch).join('')), [cps])
  const shown = step == null ? text : prefixes[step - 1] || ''
  const reorders = cps.some((c) => c.cp === 0x1031 || c.cp === 0x103c)
  const isMyanmar = cps.length > 0 && cps.every((c) => (c.cp >= 0x1000 && c.cp <= 0x109f) || c.cp === 0x20 || c.cp === 0x200c || c.cp === 0x200b)

  return (
        <div className="grid grid-cols-12 gap-x-4 md:gap-x-8 gap-y-10">
          {/* controls */}
          <div className="col-span-12 lg:col-span-3">
            <p className="label text-mute mb-3">Specimens</p>
            <ul className="border-t border-ivory/10">
              {WORDS.map((x) => (
                <li key={x.w} className="border-b border-ivory/10">
                  <button
                    type="button"
                    onClick={() => { setText(x.w); setStep(null) }}
                    aria-pressed={text === x.w}
                    className={`w-full flex items-baseline justify-between gap-3 py-2.5 text-left transition-colors ${text === x.w ? 'text-gold-soft' : 'text-ivory/80 hover:text-ivory'}`}
                  >
                    <span lang="my" className="font-my text-lg">{x.w}</span>
                    <span className="label text-mute">{x.gloss}</span>
                  </button>
                </li>
              ))}
            </ul>
            <label className="block mt-6">
              <span className="label text-mute">Or type Burmese</span>
              <input
                lang="my"
                value={text}
                maxLength={60}
                placeholder="မြန်မာ"
                onChange={(e) => { setText(e.target.value); setStep(null) }}
                className="mt-2 w-full bg-transparent border-b border-ivory/30 focus:border-gold outline-none font-my text-xl py-2"
              />
            </label>
            <ToolBar
              onExample={() => { const i = (WORDS.findIndex((x) => x.w === text) + 1) % WORDS.length; setText(WORDS[i].w); setStep(null) }}
              copies={[
                { label: 'Copy text', text },
                { label: 'Copy code points', text: cps.map((c) => `U+${hex(c.cp)} ${nameOf(c.cp) || ''}`.trim()).join('\n') },
              ]}
              onClear={() => { setText(''); setStep(null) }}
              onReset={() => { setText(WORDS[0].w); setStep(null) }}
            />
            {!text && <p className="label text-gold-soft mt-3">Type or paste some Burmese to begin.</p>}
          </div>

          {/* specimen */}
          <div className="col-span-12 lg:col-span-5">
            <div className="relative border border-ivory/15 min-h-[260px] flex flex-col items-center justify-center px-4 py-10 overflow-hidden">
              <span className="absolute top-3 left-3 label text-mute">Rendered</span>
              <span className="absolute top-3 right-3 font-mono text-[0.65rem] text-mute">
                {step == null ? cps.length : step} / {cps.length} code points
              </span>
              <p lang="my" className="my-display text-[clamp(3rem,7vw,5.5rem)] leading-[1.7] text-ivory text-center break-all" aria-live="polite">
                {shown || ' '}
              </p>
              {preset && <p className="label text-mute mt-2 text-center">{preset.gloss} — {preset.note}</p>}
            </div>

            <div className="mt-4">
              <label className="flex items-center justify-between label text-mute">
                <span>Build up, one code point at a time</span>
                <button type="button" className="ink-link text-ivory" onClick={() => setStep(null)}>Show all</button>
              </label>
              <input
                type="range"
                min="1"
                max={Math.max(1, cps.length)}
                value={step == null ? cps.length : step}
                onChange={(e) => setStep(Number(e.target.value))}
                className="w-full mt-2 accent-[#d6ad5c]"
                aria-label="Number of code points shown"
              />
            </div>

            <div className="mt-6 grid sm:grid-cols-2 gap-6">
              <div>
                <p className="label text-mute mb-2">Syllables · {sylls.length}</p>
                <div className="flex flex-wrap gap-2">
                  {sylls.map((g, i) => (
                    <span key={i} lang="my" className="font-my text-2xl px-3 py-1 bg-ivory text-umber leading-[1.8]">{g}</span>
                  ))}
                </div>
              </div>
              <div>
                <p className="label text-mute mb-2">Unicode grapheme clusters · {clusters.length}{!hasSegmenter && ' (this browser has no segmenter: showing code points)'}</p>
                <div className="flex flex-wrap gap-2">
                  {clusters.map((g, i) => (
                    <span key={i} lang="my" className="font-my text-2xl px-3 py-1 border border-ivory/20 leading-[1.8]">{isMark(g.codePointAt(0)) ? '\u25CC' + g : g}</span>
                  ))}
                </div>
              </div>
            </div>
            <p className="label text-mute mt-4 leading-relaxed">
              Three different answers to “what is one character?” — code points (storage), grapheme clusters (Unicode's default segmentation, computed live by your browser) and syllables (rule-based). Choosing the output unit is a modelling decision in Burmese OCR.
            </p>
          </div>

          {/* code points */}
          <div className="col-span-12 lg:col-span-4">
            <p className="label text-mute mb-3">Stored order</p>
            <ol className="font-mono text-xs border-t border-ivory/10">
              {cps.map((c, i) => {
                const cls = myClass(c.cp)
                const active = step == null || i < step
                return (
                  <li
                    key={i}
                    className={`grid grid-cols-[1.6rem_2.2rem_3.9rem_minmax(0,1fr)] items-center gap-2 py-1.5 border-b border-ivory/10 transition-opacity ${active ? '' : 'opacity-25'}`}
                  >
                    <span className="text-mute">{String(i + 1).padStart(2, '0')}</span>
                    <span lang="my" className="font-my text-lg text-center" style={{ color: CLASS_COLOR[cls] || '#f2e8d2' }}>
                      {/* combining marks are shown on a dotted circle so they render correctly */}
                      {isMark(c.cp) ? '◌' + c.ch : c.ch}
                    </span>
                    <span>U+{hex(c.cp)}</span>
                    <span className="truncate min-w-0 text-mute" title={nameOf(c.cp) || ''}>
                      {nameOf(c.cp) || OTHER_NAMES[c.cp] || 'Outside the Myanmar blocks'}
                      <span className="block text-[0.6rem] uppercase tracking-wider" style={{ color: CLASS_COLOR[cls] || '#a8977c' }}>{cls}</span>
                    </span>
                  </li>
                )
              })}
            </ol>
            {reorders && (
              <p className="mt-4 text-sm text-ivory/80 leading-relaxed border-l-2 border-gold pl-3">
                This word contains <span className="font-mono text-xs">U+1031</span> or <span className="font-mono text-xs">U+103C</span>: stored after its consonant, drawn to its left. A recogniser reading pixels left-to-right has to learn to put it back.
              </p>
            )}
            {!isMyanmar && cps.length > 0 && (
              <p className="mt-4 label text-gold-soft">Some characters are outside the Myanmar block.</p>
            )}
          </div>
        </div>
  )
}

/* ------------------------------------------------------ What a model sees --
 * Pick any of the 33 consonants, choose the input resolution, and see the
 * grid a small recogniser would receive. Its nearest neighbours are computed
 * live: Euclidean distance between the normalised rasters of all 33 letters
 * at the same resolution. A crude proxy for confusability, not model output.
 */
function ModelSees() {
  const [sel, setSel] = useState(CONSONANTS.findIndex((c) => c.ch === 'ဂ'))
  const [n, setN] = useState(16)
  const [ready, setReady] = useState(false)
  useEffect(() => {
    let alive = true
    fontLoaded(CONSONANTS.map((c) => c.ch).join('')).then(() => alive && setReady(true))
    return () => { alive = false }
  }, [])
  const grids = useMemo(() => (ready ? CONSONANTS.map((c) => rasterize(c.ch, n)) : null), [ready, n])
  const near = useMemo(() => {
    if (!grids) return []
    return CONSONANTS.map((c, i) => ({ i, d: distance(grids[sel], grids[i]) }))
      .filter((x) => x.i !== sel)
      .sort((a, b) => a.d - b.d)
      .slice(0, 3)
  }, [grids, sel])
  const C = CONSONANTS[sel]
  const lit = grids ? grids[sel].filter((v) => v > 0.25).length : 0

  const Grid = ({ g, size, dim }) => (
    <div className="grid border border-ivory/15 bg-umber shrink-0" style={{ width: size, aspectRatio: '1', gridTemplateColumns: `repeat(${n}, 1fr)`, gridTemplateRows: `repeat(${n}, 1fr)` }} aria-hidden="true">
      {g && [...g].map((v, i) => (
        <span key={i} style={{ background: v > 0.02 ? `rgba(${dim ? '220,176,90' : '242,232,210'},${Math.min(1, v * 1.2)})` : 'transparent' }} />
      ))}
    </div>
  )

  return (
    <div className="grid grid-cols-12 gap-x-4 md:gap-x-8 gap-y-10">
      <div className="col-span-12 lg:col-span-4">
        <p className="text-ivory/75 leading-relaxed">
          A recogniser never sees a letter, only a grid of numbers. Pick a consonant and lower the resolution: strokes merge,
          and letters that differ by one small loop start to look alike. That is the margin a Burmese OCR model works in.
        </p>
        <div className="mt-6 grid grid-cols-11 border-l border-t border-ivory/12" role="group" aria-label="Choose a consonant">
          {CONSONANTS.map((c, i) => (
            <button
              key={c.cp}
              type="button"
              onClick={() => setSel(i)}
              aria-pressed={sel === i}
              aria-label={`${c.ch}, U+${c.hex}`}
              className={`aspect-square border-r border-b border-ivory/12 flex items-center justify-center transition-colors ${sel === i ? 'bg-gold text-umber' : 'text-ivory/80 hover:bg-ivory/5'}`}
            >
              <span lang="my" className="font-my text-[clamp(0.95rem,1.9vw,1.25rem)] leading-none">{c.ch}</span>
            </button>
          ))}
        </div>
        <label className="block mt-6">
          <span className="flex items-center justify-between label text-mute">
            <span>Input resolution</span>
            <span className="font-mono text-ivory">{n} × {n}</span>
          </span>
          <input type="range" min="6" max="28" value={n} onChange={(e) => setN(Number(e.target.value))} className="w-full mt-2 accent-[#d6ad5c]" />
        </label>
      </div>

      <figure className="col-span-12 sm:col-span-7 lg:col-span-5">
        <div className="flex items-end gap-5 w-full">
          <Grid g={grids && grids[sel]} size="min(100%, 300px)" />
          <span lang="my" className="font-my text-[4.5rem] leading-[1.4] text-ivory/90 hidden sm:block">{C.ch}</span>
        </div>
        <figcaption className="label text-mute mt-3" aria-live="polite">
          <span lang="my" className="font-my">{C.ch}</span> U+{C.hex} at {n}×{n}: {lit} of {n * n} cells carry ink.
        </figcaption>
      </figure>

      <div className="col-span-12 sm:col-span-5 lg:col-span-3">
        <p className="label text-mute mb-3">Nearest at this resolution</p>
        <ol className="space-y-3">
          {near.map(({ i, d }) => (
            <li key={i}>
              <button type="button" onClick={() => setSel(i)} className="group flex items-center gap-4 text-left w-full">
                <Grid g={grids[i]} size="72px" dim />
                <span>
                  <span lang="my" className="font-my text-2xl text-ivory group-hover:text-gold-soft">{CONSONANTS[i].ch}</span>
                  <span className="block font-mono text-[0.7rem] text-mute">U+{CONSONANTS[i].hex} · d = {d.toFixed(2)}</span>
                </span>
              </button>
            </li>
          ))}
        </ol>
        <p className="label text-mute mt-5 leading-relaxed">Pixel distance between typeset letters, recomputed for every resolution. A rough guide to what gets confused, not the output of a trained model.</p>
      </div>
    </div>
  )
}

/* ---------------------------------------------------------- Normalisation --
 * ဦ (U+1026) is the only character in the Myanmar blocks with a canonical
 * decomposition: ဥ + ီ (U+1025 U+102E). Both spellings render the same, but
 * compare unequal until normalised — and it is the last letter of the name
 * at the top of this page.
 */
function Normalisation() {
  const name = 'အမောင်ဦး'
  const nfc = name.normalize('NFC')
  const nfd = name.normalize('NFD')
  const EX = ['ဦ', '\u1025\u102E', 'ဦးလေး', 'မြန်မာ']
  const [typed, setTyped] = useState('\u1025\u102E')
  const rows = (s) => [...s].map((c) => 'U+' + hex(c.codePointAt(0)))
  const T = { nfc: typed.normalize('NFC'), nfd: typed.normalize('NFD') }
  const Col = ({ title, s }) => (
    <div>
      <p className="label text-mute">{title}</p>
      <p lang="my" className="my-display text-[clamp(2.4rem,5vw,3.6rem)] leading-[1.6] text-ivory">{s}</p>
      <ol className="flex flex-wrap gap-x-2.5 gap-y-1 font-mono text-[0.72rem] text-mute">
        {rows(s).map((r, i) => <li key={i} className={r === 'U+1026' || r === 'U+1025' || r === 'U+102E' ? 'text-gold-soft' : ''}>{r}</li>)}
      </ol>
      <p className="font-mono text-[0.72rem] text-ivory/70 mt-2">length {[...s].length}</p>
    </div>
  )
  return (
    <div className="grid grid-cols-12 gap-x-4 md:gap-x-8 gap-y-10">
      <div className="col-span-12 lg:col-span-4">
        <p className="text-ivory/75 leading-relaxed">
          The ဦ that ends <span lang="my" className="font-my">{name}</span> can be stored two ways: as one code point, or as
          ဥ followed by the vowel sign ီ. They look identical and they are canonically equivalent, but a dataset that mixes
          them gives one word two different label sequences. It is the only character in the Myanmar blocks with such a
          decomposition, so normalising to NFC before training is cheap insurance.
        </p>
      </div>
      <div className="col-span-12 lg:col-span-8 grid sm:grid-cols-2 gap-8">
        <Col title="Composed (NFC)" s={nfc} />
        <Col title="Decomposed (NFD)" s={nfd} />
        <div className="sm:col-span-2 font-mono text-[0.8rem] space-y-1 border-t border-ivory/12 pt-5">
          <p>nfc === nfd <span className="text-ivory">→ {String(nfc === nfd)}</span></p>
          <p>nfc.normalize('NFC') === nfd.normalize('NFC') <span className="text-gold-soft">→ {String(nfc.normalize('NFC') === nfd.normalize('NFC'))}</span></p>
        </div>
        <label className="sm:col-span-2 block">
          <span className="label text-mute">Try any Burmese text</span>
          <input lang="my" value={typed} maxLength={60} onChange={(e) => setTyped(e.target.value)} className="mt-2 w-full bg-transparent border-b border-ivory/30 focus:border-gold outline-none font-my text-xl py-2" />
          <span className="block mt-3 font-mono text-[0.75rem] text-mute" aria-live="polite">
            Original {rows(typed).join(' ') || '—'} <br />
            NFC {rows(T.nfc).join(' ') || '—'} <br />
            NFD {rows(T.nfd).join(' ') || '—'} <br />
            <span className={T.nfc === T.nfd ? 'text-mute' : 'text-gold-soft'}>
              {typed === ''
                ? 'Type or paste text to normalise.'
                : T.nfc === T.nfd
                  ? 'Same in both forms: nothing to normalise.'
                  : typed === T.nfc
                    ? 'Already in NFC. Its decomposed form differs, so normalise before comparing or training.'
                    : 'Not in NFC: normalising changes it. Copy the NFC form below.'}
            </span>
          </span>
        </label>
        <div className="sm:col-span-2">
          <ToolBar
            onExample={() => setTyped(EX[(EX.indexOf(typed) + 1) % EX.length])}
            copies={[{ label: 'Copy NFC', text: T.nfc }, { label: 'Copy NFD', text: T.nfd }]}
            onClear={() => setTyped('')}
            onReset={() => setTyped('\u1025\u102E')}
          />
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ stations */
const STATIONS = [
  { id: 'anatomy', title: 'Anatomy of a word', C: WordAnatomy },
  { id: 'sees', title: 'What a model sees', C: ModelSees },
  { id: 'norm', title: 'One letter, two spellings', C: Normalisation },
  { id: 'digits', title: 'Digits & their doubles', C: DigitLab },
]

export default function ScriptLab() {
  const [tab, setTab] = useState(0)
  const tabs = useRef([])
  const onKey = (e) => {
    const k = e.key
    if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(k)) return
    e.preventDefault()
    const n = STATIONS.length
    const next = k === 'Home' ? 0 : k === 'End' ? n - 1 : (tab + (k === 'ArrowRight' ? 1 : -1) + n) % n
    setTab(next)
    tabs.current[next]?.focus()
  }
  return (
    <section id="script-lab" className="bg-umber-2 relative isolate py-24 md:py-36" aria-labelledby="lab-h">
      <GridOverlay />
      <div className="page">
        <SectionHead
          id="lab-h"
          en="Script Lab"
          my="စာ"
          lede="Four small instruments for the questions Burmese OCR runs into first: what is stored versus drawn, what a model actually receives, when two identical words are different strings, and which digits pretend to be letters."
        />

        <div role="tablist" aria-label="Script Lab instruments" onKeyDown={onKey} className="mt-14 md:mt-16 flex flex-wrap gap-x-1 gap-y-1 border-b border-ivory/15">
          {STATIONS.map((st, i) => (
            <button
              key={st.id}
              ref={(el) => (tabs.current[i] = el)}
              role="tab"
              id={`tab-${st.id}`}
              aria-selected={tab === i}
              aria-controls={`panel-${st.id}`}
              tabIndex={tab === i ? 0 : -1}
              onClick={() => setTab(i)}
              className={`relative px-3 sm:px-4 py-3 text-[0.92rem] font-medium transition-colors ${tab === i ? 'text-umber bg-gold' : 'text-ivory/70 hover:text-ivory'}`}
            >
              <span className="font-mono text-[0.7rem] mr-2 opacity-70">{String(i + 1).padStart(2, '0')}</span>
              {st.title}
            </button>
          ))}
        </div>

        {STATIONS.map((st, i) => (
          <div key={st.id} role="tabpanel" id={`panel-${st.id}`} aria-labelledby={`tab-${st.id}`} hidden={tab !== i} tabIndex={0} className="pt-10 md:pt-12 focus:outline-none">
            {tab === i && <st.C />}
          </div>
        ))}
      </div>
    </section>
  )
}
