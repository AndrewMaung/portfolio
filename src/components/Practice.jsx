import { experience, education } from '../data/content'
import { Pixel } from './pixel/Pixel'
import { SectionHead, Reveal, GridOverlay } from './ui/primitives'
import { useReveal } from '../hooks/motion'

/*
 * Timeline spans use only verified dates:
 *   B.Tech 2022–2026 (CV) · DatarrX 2025– · TA Apr 2026– · M.Tech 2026–2028 expected.
 * Months are not claimed except where the source gives one (TA, April).
 */
const START = 2021
const END = 2029
// "now" is read from the visitor's clock, so the open spans never go stale
const d = new Date()
const NOW = Math.min(END - 0.05, Math.max(START, d.getFullYear() + d.getMonth() / 12))
const spans = [
  { label: 'English Tutor', from: 2021, to: 2022, kind: 'work', icon: 'mark_teach' },
  { label: 'B.Tech, Information Technology', from: 2022, to: 2026, kind: 'edu', icon: 'mark_journal' },
  { label: 'DatarrX — Co-Founder', from: 2025, to: NOW, open: true, kind: 'work', icon: 'mark_coop' },
  { label: 'Teaching Assistant', from: 2026.25, to: NOW, open: true, kind: 'work', icon: 'mark_teach' },
  { label: 'M.Tech, Data Science', from: 2026, to: 2028, future: true, kind: 'edu', icon: 'mark_research' },
]

/*
 * Chronology. Row labels sit in their own column (above the track on phones),
 * so no bar ever has to carry text it is too short for.
 */
function Timeline() {
  const ref = useReveal({ threshold: 0.3 })
  const pct = (y) => ((y - START) / (END - START)) * 100
  const years = Array.from({ length: END - START + 1 }, (_, i) => START + i)
  return (
    <figure ref={ref} className="mt-16 md:mt-20" aria-label="Timeline of education and roles, 2021 to 2028">
      <div className="grid md:grid-cols-[15rem_1fr] gap-x-6">
        <div className="hidden md:block" />
        <div className="relative h-7 border-b border-ivory/20">
          {years.map((y, i) => (
            <span key={y} className={`absolute bottom-0 flex-col ${i === 0 ? 'items-start' : i === years.length - 1 ? '-translate-x-full items-end' : '-translate-x-1/2 items-center'} ${i % 2 ? 'hidden sm:flex' : 'flex'}`} style={{ left: `${pct(y)}%` }}>
              <span className="font-mono text-[0.62rem] text-mute mb-1">{y}</span>
              <span className="w-px h-2 bg-ivory/30" />
            </span>
          ))}
        </div>
      </div>

      <ol className="relative">
        {spans.map((s, i) => (
          <li key={s.label} className="grid md:grid-cols-[15rem_1fr] gap-x-6 items-center pt-4 md:py-2">
            <p className={`flex items-center md:justify-end gap-3 text-[0.95rem] font-medium ${s.kind === 'work' ? 'text-gold-soft' : 'text-ivory'}`}>
              <Pixel name={s.icon} scale={2} className="md:order-2 shrink-0" />
              <span className="md:order-1">{s.label}</span>
              <span className="sr-only">: {s.from === 2026.25 ? 'April 2026' : Math.floor(s.from)} to {s.open ? 'present' : `${s.to}${s.future ? ' (expected)' : ''}`}</span>
            </p>
            <div className="relative h-7 mt-1.5 md:mt-0" aria-hidden="true">
              <div
                className={`unroll-c absolute top-1 bottom-1 ${s.kind === 'work' ? 'bg-gold' : s.future ? 'border border-dashed border-ivory/50' : 'bg-ivory'}`}
                style={{ left: `${pct(s.from)}%`, width: `${pct(s.to) - pct(s.from)}%`, '--d': `${i * 160}ms` }}
              />
              {(s.open || s.future) && (
                <span className="absolute top-1/2 -translate-y-1/2 font-mono text-[0.62rem] text-mute pl-2 whitespace-nowrap" style={{ left: `${pct(s.to)}%` }}>
                  {s.open ? '→ now' : 'expected'}
                </span>
              )}
            </div>
          </li>
        ))}
        <li aria-hidden="true" className="pointer-events-none absolute inset-0 grid md:grid-cols-[15rem_1fr] gap-x-6">
          <span className="hidden md:block" />
          <span className="relative">
            <span className="absolute top-0 bottom-0 w-px bg-gold-soft/70" style={{ left: `${pct(NOW)}%` }} />
          </span>
        </li>
      </ol>
      <figcaption className="label text-mute mt-6 md:ml-[calc(15rem+1.5rem)]">Education and roles, drawn from verified dates. Months are shown only where known.</figcaption>
    </figure>
  )
}

export default function Practice() {
  return (
    <section id="practice" className="lacquer relative isolate py-24 md:py-36" aria-labelledby="practice-h">
      <GridOverlay />
      <div className="page">
        <SectionHead id="practice-h" kicker="Education and experience" en="Practice" size="sm" my="အတွေ့အကြုံ" />

        <Timeline />

        <div className="grid grid-cols-12 gap-x-6 gap-y-14 mt-20">
          <div className="col-span-12 lg:col-span-7">
            <h3 className="label text-gold-soft mb-6">Experience</h3>
            <ol>
              {experience.map((e, i) => (
                <Reveal as="li" key={e.role} delay={i * 100} className="grid grid-cols-12 gap-4 py-8 border-t border-ivory/15">
                  <p className="col-span-12 sm:col-span-4 font-mono text-xs text-mute pt-2">{e.period}</p>
                  <div className="col-span-12 sm:col-span-8">
                    <h4 className="type-px2-sm text-ivory">{e.role}</h4>
                    <p className="label text-gold-soft mt-2">{e.org}</p>
                    <p className="mt-4 text-ivory/75 leading-relaxed max-w-lg">{e.body}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>

          <div className="col-span-12 lg:col-span-4 lg:col-start-9">
            <h3 className="label text-gold-soft mb-6">Education <span lang="my" className="font-my font-medium text-mute ml-2">ပညာရေး</span></h3>
            <ol>
              {education.map((e, i) => (
                <Reveal as="li" key={e.degree} delay={i * 100} className="py-6 border-t border-ivory/15">
                  <h4 className="type-px2-sm text-gold-soft">{e.degree}</h4>
                  <p className="label text-mute mt-2">{e.org}</p>
                  <p className="font-mono text-xs mt-1">{e.period}</p>
                  {e.note && <p className="text-sm text-ivory/80 mt-2">{e.note}</p>}
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
