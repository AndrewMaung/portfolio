import { useEffect, useRef } from 'react'
import GlyphField from './graphics/GlyphField'
import Wordmark, { CHOSEN } from './wordmark/Wordmark'
import { Pagoda, Skyline } from './graphics/Architecture'
import { Walker } from './pixel/Chicken'
import { person, links } from '../data/content'
import { useReducedMotion } from '../hooks/motion'
import { TaglineLockup } from './hero/parts'

const MY = person.nameMy // အမောင်ဦး

/*
 * Hero — "Leaf".
 *
 * Hierarchy: 1 AH MAUNG OO · 2 အမောင်ဦး · 3 the stupa · 4 the tagline · 5 the introduction.
 *
 * Desktop: the pixel name is stacked on three lines (46% of the width, so one
 * module = 0.0092W). Its short first and last lines leave two notches: the
 * Burmese name sits in the upper one, resting on MAUNG, reaching toward the
 * drawing; the introduction fills the lower one, the height of OO. The stupa
 * stands to the right; the tagline runs down the right edge as a spine.
 *
 * Phones: name, then the Burmese name at full measure, then the drawing, then
 * tagline and introduction. Everything is sized in vw so the reserved space
 * for the canvas word matches the DOM.
 *
 * No navigation chrome inside the hero; the index appears after it.
 */

// Desktop geometry (fractions of viewport width W / height vh)
const G = 0.039 // left margin
const NAME_W = 0.46 // stacked name width; the widest line (MAUNG) is 50 modules
const MOD = NAME_W / 50 // one pixel module (0.92vw)
const PITCH = 11 * MOD // line pitch: 9-module cap + 2-module gap
const NAME_TOP = 0.27 // × vh — cap top of AH

// Phone geometry (px); the name is min(100vw − 40px, 600px) wide
const M_TOP = 84
const M_GUT = 20
const mNameW = (W) => Math.min(W - 2 * M_GUT, 600)

/*
 * Burmese metrics, measured from the self-hosted Noto Sans Myanmar Bold at
 * load time: consonant body (အ) ascent, and the word's full ascent/descent.
 * At 100px they are about 56 / 101 / 47 px.
 */
let METRICS = null
function metrics() {
  if (METRICS) return METRICS
  const c = document.createElement('canvas').getContext('2d')
  c.font = '700 100px "Noto Sans Myanmar"'
  const body = c.measureText('အ').actualBoundingBoxAscent / 100 || 0.56
  const m = c.measureText(MY)
  METRICS = { body, asc: m.actualBoundingBoxAscent / 100 || 1.01, desc: m.actualBoundingBoxDescent / 100 || 0.47, width: m.width / 100 || 4.46 }
  return METRICS
}

/*
 * Desktop: the Burmese name is the second word on the AH line. Its consonant
 * body starts on AH's cap top and the tail of ဦ ends on AH's baseline, so the
 * two names share one line height; only the vowel marks rise above. It begins
 * one word space (4 modules) after AH.
 * Phones: it is the fourth line of the name, one line gap below OO.
 */
function place(W, vh) {
  const k = metrics()
  if (W >= 1024) { // same breakpoint as the CSS (lg)
    // effective width: the name block scales with min(W, 1.6 × vh), matching --ew in the CSS,
    // so very wide but short screens keep the same proportions
    const EW = Math.min(W, vh * 1.6)
    const capTop = vh * NAME_TOP
    const cap = 9 * MOD * EW
    const size = cap / (k.body + k.desc)
    // 3 modules after AH: closer than a word space, so the two names read as one line
    return { x: W * G + EW * 21 * MOD, size, baseline: capTop + k.body * size, boxW: W, top: 0, bottom: 0 }
  }
  const nw = mNameW(W)
  const size = nw / k.width
  const top = M_TOP + nw * 0.665 + nw * 0.04 // name block (AH at 1.25×) + 2 modules
  return { x: M_GUT, size, baseline: top + k.asc * size, boxW: W, top: 0, bottom: 0 }
}

export default function Hero() {
  const reduced = useReducedMotion()
  const ref = useRef(null)

  useEffect(() => {
    const t = setTimeout(() => ref.current?.classList.add('is-in'), 80)
    return () => clearTimeout(t)
  }, [])

  // restrained drift of the drawing toward the pointer
  useEffect(() => {
    const el = ref.current
    if (!el || reduced || window.matchMedia('(hover: none)').matches) return
    let raf = 0
    const move = (e) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        el.style.setProperty('--px', ((e.clientX / window.innerWidth) * 2 - 1).toFixed(3))
        el.style.setProperty('--py', ((e.clientY / window.innerHeight) * 2 - 1).toFixed(3))
      })
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', move)
    }
  }, [reduced])

  return (
    <section
      id="top"
      ref={ref}
      className="hero-leaf relative isolate lacquer overflow-hidden"
      style={{ '--px': 0, '--py': 0 }}
      aria-labelledby="hero-name"
    >
      {/* golden light behind the drawing */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{ background: 'radial-gradient(48% 55% at 74% 44%, rgba(220,170,90,0.2), rgba(196,154,74,0.05) 45%, transparent 70%), linear-gradient(180deg, transparent 60%, rgba(148,70,31,0.16) 100%)' }}
      />
      <div className="absolute inset-x-0 bottom-0 h-[16vh] lg:h-[22vh] pointer-events-none" aria-hidden="true">
        <Skyline className="w-full h-full opacity-80" />
      </div>
      {/* the first inhabitant: crosses the foot of the page now and then, never over the type */}
      <div className="absolute inset-x-0 bottom-[3px] h-[48px] pointer-events-none z-[1]" aria-hidden="true">
        <Walker breed="brown" scale={3} mode="pass" every={38} delay={5} speed={22} rest={0.08} />
      </div>

      <h1 id="hero-name" className="sr-only">
        Ah Maung Oo <span lang="my">{MY}</span>
      </h1>

      {/* 3 · the stupa in its mural window */}
      <div className="hero-drawing absolute pointer-events-none" aria-hidden="true" style={{ transform: 'translate3d(calc(var(--px) * -10px), calc(var(--py) * -6px), 0)' }}>
        <div className="stepped absolute inset-x-[6%] top-[16%] bottom-[9%] bg-gold/55">
          <div className="stepped absolute inset-[1px] bg-umber-2 overflow-hidden">
            <div className="mural absolute inset-0 reveal-c opacity-75" style={{ '--d': '400ms', transitionDuration: '2.4s' }} />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(20,13,8,0.55) 0%, rgba(20,13,8,0.15) 40%, rgba(20,13,8,0.25) 70%, rgba(20,13,8,0.9) 100%)' }} />
          </div>
        </div>
        <Pagoda className="absolute inset-0 w-full h-full" annotate={false} tone="ivory" />
      </div>

      {/* 2 · the Burmese name, whole, as computed points */}
      <GlyphField text={MY} reduced={reduced} place={place} />

      {/* 1 · the name */}
      <div className="hero-name absolute z-10">
        <Wordmark variant={CHOSEN} lines={[['AH'], ['MAUNG'], ['OO.']]} className="hidden lg:block w-full" />
        {/* phones/tablets: AH drawn at 1.25× so the short line holds its own against MAUNG */}
        <div className="lg:hidden">
          <Wordmark variant={CHOSEN} lines={[['AH']]} className="hero-name-ah" />
          <Wordmark variant={CHOSEN} lines={[['MAUNG'], ['OO.']]} className="w-full hero-name-rest" />
        </div>
      </div>

      {/* 4 · the tagline as a spine (desktop); a lockup after the drawing (phones).
          The rotation lives on the wrapper, the fade on the child. */}
      <div className="hero-spine z-10">
        <div className="reveal-c" style={{ '--d': '1100ms' }}>
          <TaglineLockup />
        </div>
      </div>

      {/* 5 · the introduction: an annotation set beside OO. — left edge one word
          space after it, top on its cap line, right edge on the end of အမောင်ဦး */}
      <div className="hero-intro z-10 reveal-c" style={{ '--d': '900ms' }}>
        <p>
          <strong className="font-semibold text-gold-soft">AI/ML researcher</strong> and{' '}
          <strong className="font-semibold text-gold-soft">Data Science postgraduate</strong>{' '}
          exploring machine learning, computer vision and language technologies — making underrepresented languages more accessible to AI.
        </p>
        {/* shortcuts: one quiet line, the only interface in the hero */}
        <nav aria-label="Shortcuts" className="hero-shortcuts">
          <ul>
            <li><a className="ink-link" href="#archive">Research</a></li>
            <li><a className="ink-link" href="#script-lab">Script Lab</a></li>
            <li><a className="ink-link" href="#publications">Publications</a></li>
            <li><a className="ink-link" href="#contact">Contact</a></li>
            <li><a className="ink-link text-gold-soft" href={links.cv} download>CV <span aria-hidden="true">↓</span><span className="sr-only"> (PDF)</span></a></li>
          </ul>
        </nav>
      </div>
    </section>
  )
}
