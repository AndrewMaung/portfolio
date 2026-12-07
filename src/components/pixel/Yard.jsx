import { useLayoutEffect, useRef, useState } from 'react'
import { Pixel, spriteSize } from './Pixel'
import { Walker } from './Chicken'
import { links } from '../../data/content'

/*
 * The DatarrX yard: coop, fence and signpost on one strip of ground
 * (drawn in tools/pixel-art.py). Whole-number scale only.
 *   sign   opens datarrx.org
 *   coop   knock, and a second hen comes out
 */
const { w: W, h: H } = spriteSize('yard')
const GROUND = 28 // art row the hens stand on

export default function Yard() {
  const box = useRef(null)
  const [s, setS] = useState(3)
  const [out, setOut] = useState(false)
  useLayoutEffect(() => {
    const el = box.current
    const fit = () => setS(Math.max(2, Math.min(4, Math.floor(el.clientWidth / W))))
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  const spot = (x, y, w, h) => ({ left: x * s, top: y * s, width: w * s, height: h * s })
  return (
    <div ref={box} className="w-full mt-10">
      <div className="relative" style={{ width: W * s, height: H * s }}>
        <Pixel name="yard" scale={s} className="absolute left-0 top-0" />
        <a
          href={links.datarrx}
          target="_blank"
          rel="noopener noreferrer"
          className="room-spot absolute"
          style={spot(51, 4, 49, 24)}
          aria-label="DatarrX signpost: opens datarrx.org in a new tab"
        />
        <button
          type="button"
          className="room-spot absolute"
          style={spot(25, 4, 22, 24)}
          aria-label={out ? 'The coop (a hen is already out)' : 'Knock on the coop'}
          onClick={() => setOut(true)}
        />
        <div className="absolute left-0 top-0 pointer-events-none" style={{ width: W * s, height: GROUND * s }}>
          <Walker sprite="hen" breed="brown" scale={s} mode="roam" rest={0.04} speed={10} say="Open source, free range." />
          {out && <Walker sprite="hen" breed="golden" scale={s} mode="roam" rest={0.42} speed={12} say="I live in the coop. Mostly I peck at datasets." />}
        </div>
      </div>
    </div>
  )
}
