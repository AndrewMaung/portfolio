/* Wordmark study — renders the three constructions side by side.
   Served at /study.html; not linked from the site, marked noindex. */
import React, { useEffect } from 'react'
import ReactDOM from 'react-dom/client'
import Wordmark, { VARIANTS } from './components/wordmark/Wordmark'
import './fonts.css'
import './index.css'

function Study() {
  useEffect(() => {
    const t = setTimeout(() => document.body.classList.add('is-in'), 50)
    return () => clearTimeout(t)
  }, [])
  return (
    <main className="lacquer min-h-screen py-10">
      <div className="page">
        <p className="label text-gold-soft">Wordmark study · three constructions · same grid, same palette</p>
        <p className="mt-4 max-w-3xl text-ivory/80 leading-relaxed">
          Implemented: <b className="text-gold-soft font-medium">A · Terrace</b>, chosen by the site owner. Its cell
          construction matches the hero's computed Burmese points and its stepped corners echo the Bagan terraces and the mural frame.
          B · Arcade and C · Axis are kept here for reference.
        </p>
        {VARIANTS.map((v) => (
          <section key={v.id} className="mt-12 border-t border-gold/30 pt-6" data-variant={v.id}>
            <div className="flex justify-between label text-mute mb-6">
              <span className="text-ivory">{v.name}</span>
              <span>{v.note}</span>
            </div>
            <div className="grid grid-cols-12 gap-6 items-end">
              <div className="col-span-8">
                <p className="label text-mute mb-2">Desktop · 2 lines</p>
                <Wordmark variant={v.id} lines={[['AH', 'MAUNG'], ['OO.']]} className="w-full" />
              </div>
              <div className="col-span-2">
                <p className="label text-mute mb-2">Mobile · 3 lines</p>
                <Wordmark variant={v.id} lines={[['AH'], ['MAUNG'], ['OO.']]} className="w-full" />
              </div>
              <div className="col-span-2 leaf-panel p-3">
                <p className="label text-char-soft mb-2">On parchment · 1 line</p>
                <Wordmark variant={v.id} lines={[['AH', 'MAUNG', 'OO.']]} color="#140d08" accentWords={['AH']} className="w-full" />
                <p className="label text-char-soft mt-4 mb-1">Small · 120px</p>
                <Wordmark variant={v.id} lines={[['AH', 'MAUNG', 'OO.']]} color="#140d08" className="w-[120px]" animate={false} />
              </div>
            </div>
          </section>
        ))}
      </div>
    </main>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(<Study />)
