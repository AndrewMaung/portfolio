import { useEffect, useMemo, useRef, useState } from 'react'
import { sections, links } from '../data/content'
import Wordmark, { CHOSEN } from './wordmark/Wordmark'
import { useActiveSection, myDigits, scrollToId } from '../hooks/motion'

/*
 * Navigation.
 * The hero carries no interface. Once it has scrolled away, two typographic
 * elements appear: the pixel name (back to top) and a running head — the
 * current section's Myanmar numeral and name, followed by "Index" — which
 * opens a full-screen index set in the display face.
 */

function usePastHero() {
  const [past, setPast] = useState(false)
  useEffect(() => {
    let raf = 0
    const on = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const hero = document.getElementById('top')
        const h = hero ? hero.offsetHeight : window.innerHeight
        setPast(window.scrollY > h * 0.85)
      })
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', on)
      window.removeEventListener('resize', on)
    }
  }, [])
  return past
}

const ext = { target: '_blank', rel: 'noopener noreferrer' }

function IndexOverlay({ open, close, active, panelRef }) {
  const t = open ? 0 : -1
  const channel = 'ink-link text-ivory/85 hover:text-gold-soft text-[1.05rem]'
  return (
    <div
      id="index-overlay"
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label="Site index"
      aria-hidden={!open}
      className={`fixed inset-0 z-40 lacquer transition-[opacity,visibility] duration-500 motion-reduce:duration-0 ${open ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
    >
      <div className="page h-full overflow-y-auto pt-24 pb-12 grid grid-cols-12 gap-x-4 content-start">
        <ol className="col-span-12 lg:col-span-8">
          {sections.map((s, i) => {
            const here = active === s.id
            return (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  onClick={(e) => { e.preventDefault(); close(s.id) }}
                  tabIndex={t}
                  aria-current={here ? 'location' : undefined}
                  className="group grid grid-cols-[3rem_1fr] md:grid-cols-[5rem_1fr_auto] items-center gap-x-4 py-1"
                >
                  <span lang="my" aria-hidden="true" className={`font-my font-bold text-2xl md:text-4xl leading-none ${here ? 'text-gold' : 'text-gold/45'}`}>
                    {myDigits(i + 1)}
                  </span>
                  <span
                    className={`display heavy text-[clamp(2.3rem,7.2vw,5.8rem)] leading-[0.98] transition-[font-stretch,color] duration-500 [font-stretch:75%] group-hover:[font-stretch:125%] group-focus-visible:[font-stretch:125%] ${
                      here ? 'text-gold-soft' : 'text-ivory group-hover:text-gold-soft group-focus-visible:text-gold-soft'
                    }`}
                  >
                    {s.en}
                  </span>
                  <span lang="my" className={`hidden md:block font-my text-lg ${here ? 'text-gold-soft' : 'text-mute'}`}>{s.my}</span>
                </a>
              </li>
            )
          })}
        </ol>

        <div className="col-span-12 lg:col-span-3 lg:col-start-10 mt-12 lg:mt-3 grid sm:grid-cols-2 lg:grid-cols-1 gap-x-8 gap-y-8 content-start">
          <div className="flex flex-col items-start gap-2">
            <a href={links.cv} download tabIndex={t} className="display heavy w-125 text-gold-soft text-[1.7rem] leading-none ink-link">
              CV <span aria-hidden="true">↓</span>
            </a>
            <span className="text-mute text-sm">PDF, downloads directly</span>
          </div>
          <div className="flex flex-col items-start gap-2.5">
            <a href={`mailto:${links.email}`} tabIndex={t} className={`${channel} break-all`}>{links.email}</a>
            <a href={links.github} {...ext} tabIndex={t} className={channel}>GitHub <span aria-hidden="true">↗</span></a>
            <a href={links.linkedin} {...ext} tabIndex={t} className={channel}>LinkedIn <span aria-hidden="true">↗</span></a>
            <a href={links.huggingface} {...ext} tabIndex={t} className={channel}>Hugging Face <span aria-hidden="true">↗</span></a>
            <a href={links.datarrx} {...ext} tabIndex={t} className={channel}>DatarrX <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Nav() {
  const ids = useMemo(() => sections.map((s) => s.id), [])
  const active = useActiveSection(ids)
  const pastHero = usePastHero()
  const [open, setOpen] = useState(false)
  const visible = pastHero || open
  const btn = useRef(null)
  const panel = useRef(null)
  const wasOpen = useRef(false)
  const viaLink = useRef(null)

  // body lock, Escape, focus trap; focus returns to the button on close
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    if (open) {
      wasOpen.current = true
      // wait for the overlay to become visible before moving focus into it
      const t = setTimeout(() => panel.current?.querySelector('a')?.focus(), 40)
      return () => clearTimeout(t)
    }
    if (wasOpen.current) {
      wasOpen.current = false
      const id = viaLink.current
      viaLink.current = null
      const el = id && document.getElementById(id)
      if (el) {
        // scroll only after the page is unlocked, then hand focus to the section
        requestAnimationFrame(() => scrollToId(id, { focus: true }))
      } else btn.current?.focus({ preventScroll: true })
    }
  }, [open])

  // keyboard: Escape closes, Tab cycles within the index
  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
      if (e.key === 'Tab') {
        const f = [btn.current, ...panel.current.querySelectorAll('a')]
        const i = f.indexOf(document.activeElement)
        if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus() }
        else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus() }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const shown = `transition-[opacity,transform] duration-500 motion-reduce:transition-none ${visible ? 'opacity-100' : 'opacity-0 -translate-y-3 pointer-events-none'}`
  const idx = sections.findIndex((s) => s.id === active)
  const cur = idx >= 0 ? sections[idx] : null

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-ivory focus:text-umber focus:px-4 focus:py-2 label">
        Skip to content
      </a>

      <a
        href="#top"
        aria-label="Ah Maung Oo — back to top"
        tabIndex={visible ? 0 : -1}
        className={`fixed left-3 top-3 md:left-6 md:top-5 z-50 bg-umber/90 px-3 py-3 ${shown}`}
      >
        <Wordmark variant={CHOSEN} lines={[['AH', 'MAUNG', 'OO.']]} animate={false} className="h-[13px] md:h-[14px] w-auto" />
      </a>

      <nav aria-label="Primary" className={`fixed right-3 top-3 md:right-6 md:top-4 z-50 ${shown}`}>
        <button
          ref={btn}
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="index-overlay"
          tabIndex={visible ? 0 : -1}
          className="group flex items-center gap-3 bg-umber/90 pl-3 pr-3 py-2 text-ivory"
        >
          {/* running head: where you are */}
          {cur && !open && (
            <span className="flex items-center gap-2" aria-hidden="true">
              <span lang="my" className="font-my font-bold text-gold text-[1.05rem] leading-none">{myDigits(idx + 1)}</span>
              <span className="hidden sm:inline font-sans text-[0.88rem] text-ivory/70 font-medium">{cur.en}</span>
              <span className="w-px h-4 bg-ivory/25 ml-1" />
            </span>
          )}
          <span className="display heavy text-[1.35rem] leading-none transition-[font-stretch,color] duration-500 [font-stretch:100%] group-hover:[font-stretch:130%] group-hover:text-gold-soft group-focus-visible:text-gold-soft">
            {open ? 'Close' : 'Index'}
          </span>
          {cur && !open && <span className="sr-only">, current section: {cur.en}</span>}
        </button>
      </nav>

      <IndexOverlay open={open} close={(id) => { viaLink.current = id; setOpen(false) }} active={active} panelRef={panel} />
    </>
  )
}
