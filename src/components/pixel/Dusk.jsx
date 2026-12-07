import { useMemo } from 'react'
import { Pixel } from './Pixel'
import { Walker, Sitter } from './Chicken'

/*
 * The closing scene: a banded sun setting behind three pixel stupas, on a
 * strip of ground. Drawn on the same 3 px grid as every other sprite.
 * One chicken sleeps (it answers if woken); one wanders.
 */
function Sun({ r = 22, scale = 3 }) {
  // half disc; the lower rows are cut by widening gaps, as pixel suns are
  const rects = useMemo(() => {
    const out = []
    for (let y = 0; y < r; y++) {
      const dy = r - y - 0.5
      const half = Math.floor(Math.sqrt(r * r - dy * dy))
      const band = y > r * 0.55 && (y % 4 === 0 || (y > r * 0.8 && y % 3 === 0))
      if (band) continue
      const fill = y < r * 0.35 ? '#f0d58a' : y < r * 0.7 ? '#dcb05a' : '#c27f35'
      out.push({ x: r - half, y, w: half * 2, fill })
    }
    return out
  }, [r])
  return (
    <svg width={2 * r * scale} height={r * scale} viewBox={`0 0 ${2 * r} ${r}`} shapeRendering="crispEdges" className="pixel block" aria-hidden="true">
      {rects.map((q, i) => <rect key={i} x={q.x} y={q.y} width={q.w} height={1} fill={q.fill} />)}
    </svg>
  )
}

export default function Dusk() {
  const SIL = '#2e1d12'
  const S = 3 // one pixel size for the whole scene
  return (
    <div className="relative h-[150px] md:h-[180px] overflow-hidden">
      <div className="absolute left-[3%] md:left-[14%] bottom-[24px]" aria-hidden="true"><Pixel name="stupa_s" scale={S} tint={SIL} /></div>
      {/* sun and the tallest stupa share a centre line */}
      <div className="absolute left-[18%] md:left-[24%] bottom-[24px] flex items-end justify-center" aria-hidden="true">
        <Sun r={26} scale={S} />
        <span className="absolute bottom-0"><Pixel name="pagoda" scale={S} tint={SIL} /></span>
      </div>
      <div className="absolute left-[62%] md:left-[44%] bottom-[24px] hidden sm:block" aria-hidden="true"><Pixel name="stupa_s" scale={S} tint={SIL} /></div>
      <div className="absolute left-[70%] md:left-[50%] bottom-[24px] hidden sm:block" aria-hidden="true"><Pixel name="stupa_s" scale={S} tint="#271810" /></div>
      <div className="absolute right-[24%] bottom-[24px] hidden md:block" aria-hidden="true"><Pixel name="grass" scale={S} tint="#3d2a17" /></div>
      {/* ground */}
      <span className="absolute inset-x-0 bottom-0 h-[24px] bg-[#21150d]" />
      <span className="absolute inset-x-0 bottom-[21px] h-[3px] bg-[#3d2a17]" />
      <div className="absolute right-[8%] md:right-[12%] bottom-[24px]">
        <Sitter breed="cream" state="sleep" scale={S} say="Shh. The archive is closed for the night." />
      </div>
      <div className="absolute inset-x-0 bottom-[24px] h-[48px] pointer-events-none">
        <Walker breed="grey" scale={S} mode="roam" rest={0.55} speed={12} />
      </div>
    </div>
  )
}
