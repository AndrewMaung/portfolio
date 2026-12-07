import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Pixel, spriteSize } from './Pixel'
import { Walker } from './Chicken'
import { useReducedMotion } from '../../hooks/motion'
import { links } from '../../data/content'

/*
 * The Profile room — a 104 × 70 pixel scene drawn in tools/pixel-art.py.
 * It always renders at a whole-number scale that fits its container, so
 * pixels stay square and sharp, and the chicken walks at the same scale.
 *
 * Every object you can see is a real control:
 *   window  day / night            screen  cycles four views
 *   lamp    on / off                mug     a wisp of steam
 *   shelf + manuscripts, plant      a short note
 *   frame   opens datarrx.org
 * What happened is announced in the caption under the scene.
 */
const { w: W, h: H } = spriteSize('room')

const SCREENS = [
  { id: 'line', note: 'BHSD: one handwritten line, the unit the dataset is built on.' },
  { id: 'digits', note: 'MyanNet: a handwritten digit and the network’s scores for it.' },
  { id: 'bars', note: 'Interpretable ensembles: which features the model leaned on.' },
  { id: 'loss', note: 'Training: the loss curve, going the right way.' },
]

// hotspots in art pixels: [x, y, w, h]
const SPOTS = {
  window: [3, 5, 25, 29],
  shelf: [30, 4, 28, 14],
  frame: [74, 1, 28, 28],
  screen: [46, 20, 26, 17],
  lamp: [77, 28, 13, 9],
  mug: [72, 31, 6, 7],
  stack: [27, 30, 17, 8],
  plant: [3, 47, 11, 11],
}

function useFitScale(ref, min = 2, max = 6) {
  const [s, setS] = useState(4)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const fit = () => setS(Math.max(min, Math.min(max, Math.floor(el.clientWidth / W))))
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    return () => ro.disconnect()
  }, [ref, min, max])
  return s
}

function Spot({ k, s, label, onClick, href }) {
  const [x, y, w, h] = SPOTS[k]
  // touch targets never smaller than 28 px, grown evenly around the object
  const W2 = Math.max(28, w * s), H2 = Math.max(28, h * s)
  const style = { left: x * s - (W2 - w * s) / 2, top: y * s - (H2 - h * s) / 2, width: W2, height: H2 }
  const cls = 'room-spot absolute'
  if (href)
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls} style={style} aria-label={label}>
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    )
  return <button type="button" className={cls} style={style} aria-label={label} onClick={onClick} />
}

export default function Room() {
  const box = useRef(null)
  const s = useFitScale(box)
  const reduced = useReducedMotion()
  const [night, setNight] = useState(true)
  const [lamp, setLamp] = useState(true)
  const [page, setPage] = useState(0)
  const [steam, setSteam] = useState(-1)
  const [note, setNote] = useState('Everything on the desk responds: try the lamp, the screen or the window.')

  // a few frames of steam, then gone
  useEffect(() => {
    if (steam < 0) return
    if (reduced) { const t = setTimeout(() => setSteam(-1), 1600); return () => clearTimeout(t) }
    if (steam >= 8) { setSteam(-1); return }
    const t = setTimeout(() => setSteam((n) => n + 1), 260)
    return () => clearTimeout(t)
  }, [steam, reduced])

  const layer = (name, extra) => <Pixel name={name} scale={s} className="absolute left-0 top-0" style={extra} />

  return (
    <figure className="w-full">
      <div ref={box} className="w-full">
        <div className="room-frame relative mx-auto" style={{ width: W * s, height: H * s }}>
          {layer('room')}
          {layer(night ? 'room_window_night' : 'room_window_day')}
          {layer(`room_screen_${SCREENS[page].id}`)}
          {lamp && layer('room_light', { opacity: night ? 0.7 : 0.35 })}
          {steam >= 0 && layer(`room_steam${steam % 2}`)}
          {/* dusk falls over the room when the lamp is off at night */}
          {night && !lamp && <span className="absolute inset-0 bg-[#0b0705]/45 pointer-events-none" aria-hidden="true" />}

          <Spot k="window" s={s} label={night ? 'Window: open the shutters to daylight' : 'Window: let night fall over Bagan'}
            onClick={() => { setNight((v) => !v); setNote(night ? 'Morning over Bagan.' : 'Night over Bagan. The stupas keep their shape in the dark.') }} />
          <Spot k="shelf" s={s} label="Shelf: notebooks and a bundle of palm-leaf manuscripts"
            onClick={() => setNote('ပေစာ (pe-sa): palm-leaf manuscripts, how Burmese was written long before paper.')} />
          <Spot k="stack" s={s} label="Palm-leaf manuscripts on the desk"
            onClick={() => setNote('Leaves tied with cord, read one at a time. Handwriting recognition starts here.')} />
          <Spot k="frame" s={s} href={links.datarrx} label="DatarrX logo, framed: opens datarrx.org" />
          <Spot k="screen" s={s} label="Screen: show the next view"
            onClick={() => { const n = (page + 1) % SCREENS.length; setPage(n); setNote(SCREENS[n].note) }} />
          <Spot k="lamp" s={s} label={lamp ? 'Desk lamp: switch off' : 'Desk lamp: switch on'}
            onClick={() => { setLamp((v) => !v); setNote(lamp ? 'Lamp off.' : 'Lamp on. Back to work.') }} />
          <Spot k="mug" s={s} label="Mug of tea" onClick={() => { setSteam(0); setNote('Tea, still warm.') }} />
          <Spot k="plant" s={s} label="Potted plant" onClick={() => setNote('The only thing in the room that grows without a dataset.')} />

          {/* the floor: the chicken walks at the room's own pixel size */}
          <div className="absolute left-0 top-0 pointer-events-none" style={{ width: W * s, height: 67 * s }}>
            <Walker sprite="hen" breed="cream" scale={s} mode="roam" rest={0.68} speed={12} say="Field assistant. I check every label twice." />
          </div>
        </div>
      </div>
      <figcaption className="mt-4 flex items-start gap-3 text-[0.92rem] text-ivory/80 min-h-[2.8em]" aria-live="polite">
        <span className="mt-[0.45em] w-1.5 h-1.5 bg-gold shrink-0" aria-hidden="true" />
        <span>{note}</span>
      </figcaption>
    </figure>
  )
}
