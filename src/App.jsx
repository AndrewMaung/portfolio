import { useEffect } from 'react'
import { scrollToId } from './hooks/motion'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Profile from './components/Profile'
import Archive from './components/Archive'
import ScriptLab from './components/ScriptLab'
import Publications from './components/Publications'
import Practice from './components/Practice'
import Toolkit from './components/Toolkit'
import Colophon from './components/Colophon'

/*
 * Narrative order
 *   beginning — Hero (the script assembles), Profile (who)
 *   middle    — Archive (the work), Script Lab (the problem, hands-on),
 *               Publications (the record), Practice, Toolkit
 *   end       — Colophon (contact, closed by ။)
 */
export default function App() {
  // Press G to emphasise the modular grid (ignored while typing).
  useEffect(() => {
    const on = (e) => {
      if (e.key.toLowerCase() !== 'g' || e.metaKey || e.ctrlKey || e.altKey) return
      const t = e.target
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return
      document.documentElement.classList.toggle('show-grid')
    }
    window.addEventListener('keydown', on)
    return () => window.removeEventListener('keydown', on)
  }, [])
  // Deep links (/#publications, /#bhsd …): land once fonts are in, and keep
  // landing while scenes settle. Same-page links use the same helper, so every
  // anchor on the site behaves alike (smooth, correct hash, no drift).
  useEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1))
    if (id) (document.fonts?.ready || Promise.resolve()).then(() => setTimeout(() => scrollToId(id, { smooth: false, push: false }), 60))
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = e.target.closest && e.target.closest('a[href^="#"]')
      if (!a || a.closest('#index-overlay')) return
      const target = decodeURIComponent(a.getAttribute('href').slice(1))
      if (target === 'main') return // skip link: let the browser move focus
      if (!target) return
      if (scrollToId(target, { focus: target !== 'top' })) e.preventDefault()
    }
    const onPop = () => {
      const t = decodeURIComponent(location.hash.slice(1))
      if (t) scrollToId(t, { push: false })
    }
    document.addEventListener('click', onClick)
    window.addEventListener('popstate', onPop)
    return () => { document.removeEventListener('click', onClick); window.removeEventListener('popstate', onPop) }
  }, [])

  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Profile />
        <Archive />
        <ScriptLab />
        <Publications />
        <Practice />
        <Toolkit />
      </main>
      <Colophon />
    </>
  )
}
