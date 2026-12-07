import { useEffect, useRef, useState } from 'react'

/** Live `prefers-reduced-motion` flag. */
export function useReducedMotion() {
  const query = '(prefers-reduced-motion: reduce)'
  const [reduced, setReduced] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia ? window.matchMedia(query).matches : false,
  )
  useEffect(() => {
    const mq = window.matchMedia(query)
    const on = () => setReduced(mq.matches)
    mq.addEventListener?.('change', on)
    return () => mq.removeEventListener?.('change', on)
  }, [])
  return reduced
}

/**
 * Adds `is-in` to the element (once) when it enters the viewport.
 * Works with the .reveal / .unroll / .mask-line / .incise utilities.
 */
export function useReveal({ threshold = 0.18, rootMargin = '0px 0px -8% 0px' } = {}) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) {
      el.classList.add('is-in')
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in')
            io.unobserve(e.target)
          }
        })
      },
      { threshold, rootMargin },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [threshold, rootMargin])
  return ref
}

/** Index of the section currently occupying the middle of the viewport. */
export function useActiveSection(ids) {
  const [active, setActive] = useState(null)
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [ids])
  return active
}

/** Convert an integer to Myanmar digits (U+1040–U+1049), zero-padded. */
export function myDigits(n, pad = 2) {
  return String(n)
    .padStart(pad, '0')
    .replace(/[0-9]/g, (d) => String.fromCharCode(0x1040 + Number(d)))
}

/**
 * Scroll to an element by id and make sure it stays landed: if content above
 * changes height while we travel (images, fonts, scenes), re-align once the
 * scroll settles. Gives up as soon as the visitor scrolls on their own.
 */
export function scrollToId(id, { smooth = true, push = true, focus = false } = {}) {
  const el = document.getElementById(id)
  if (!el) return false
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: smooth && !reduce ? 'smooth' : 'auto' })
  if (push && location.hash !== `#${id}`) history.pushState(null, '', `#${id}`)
  if (focus) {
    if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1')
    el.focus({ preventScroll: true })
  }
  let user = false
  const stop = () => { user = true }
  const evs = ['wheel', 'touchstart', 'keydown', 'mousedown']
  evs.forEach((e) => window.addEventListener(e, stop, { passive: true, once: true }))
  const t0 = performance.now()
  let last = -1, still = 0
  const tick = () => {
    if (user || performance.now() - t0 > 4000) return evs.forEach((e) => window.removeEventListener(e, stop))
    const y = window.scrollY
    still = y === last ? still + 1 : 0
    last = y
    if (still >= 6) {
      const off = el.getBoundingClientRect().top - (parseFloat(getComputedStyle(el).scrollMarginTop) || 0)
      if (Math.abs(off) > 4) { el.scrollIntoView({ behavior: 'auto' }); still = 0 }
    }
    requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
  return true
}
