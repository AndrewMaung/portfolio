import { links, person } from '../data/content'
import { useReveal } from '../hooks/motion'
import { GridOverlay } from './ui/primitives'
import { OrnamentBand } from './graphics/Architecture'
import Dusk from './pixel/Dusk'
import Wordmark, { CHOSEN } from './wordmark/Wordmark'

const channels = [
  { k: 'GitHub', v: 'github.com/AndrewMaung', href: links.github },
  { k: 'LinkedIn', v: 'linkedin.com/in/ah-maung-oo', href: links.linkedin },
  { k: 'Hugging Face', v: 'huggingface.co/DatarrX', href: links.huggingface },
  { k: 'DatarrX', v: 'datarrx.org', href: links.datarrx },
]

/**
 * The ending. Contact, then the site's final mark: ။ — the Burmese full stop
 * (pote-ma), closing the archive the way a Burmese sentence closes.
 */
export default function Colophon() {
  const ref = useReveal({ threshold: 0.3 })
  return (
    <footer id="contact" className="lacquer relative isolate overflow-hidden pt-10" aria-labelledby="contact-h">
      <GridOverlay />
      <div className="page">
        <OrnamentBand className="mb-20 md:mb-28" />
        <div className="grid grid-cols-12 gap-x-6 gap-y-10">
          <div className="col-span-12 md:col-span-10 md:col-start-3">
            <p lang="my" className="my-display text-2xl md:text-4xl text-gold-soft">ဆက်သွယ်ရန်</p>
            <h2 id="contact-h" className="mt-3">
              <span className="type-px1 block">Research,{" "}<br />collaboration,{" "}</span>
              <span className="editorial block text-gold-soft text-[clamp(1.9rem,4.2vw,3.6rem)] leading-[1.05] mt-4">or a conversation<span className="sq" /></span>
            </h2>
            <p className="mt-6 text-ivory/70 max-w-xl leading-relaxed">
              Open to research positions, collaborations on low-resource language technology, and AI/ML engineering roles.
            </p>

            <div className="mt-12 flex flex-wrap items-end gap-x-12 gap-y-6">
              <a
                href={`mailto:${links.email}`}
                className="ink-link editorial text-[clamp(1.4rem,3.8vw,3.2rem)] break-all"
              >
                {links.email} <span className="arrow text-gold-soft" aria-hidden="true">→</span>
              </a>
              <a href={links.cv} download className="ink-link display heavy w-125 text-gold-soft text-[clamp(1.6rem,2.6vw,2.4rem)] leading-none pb-2">
                CV <span className="arrow arrow-s" aria-hidden="true">↓</span>
                <span className="sr-only">(PDF download)</span>
              </a>
            </div>

            <dl className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 border-t border-ivory/15">
              {channels.map((c) => (
                <div key={c.k} className="py-5 border-b border-ivory/15 sm:pr-6">
                  <dt className="label text-gold-soft">{c.k}</dt>
                  <dd className="mt-1">
                    <a href={c.href} target="_blank" rel="noopener noreferrer" className="ink-link text-[0.95rem] text-ivory/85">
                      {c.v} <span className="arrow arrow-ne" aria-hidden="true">↗</span>
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </dd>
                </div>
              ))}
            </dl>

          </div>
        </div>
      </div>

      {/* final composition */}
      <div ref={ref} className="relative mt-24 md:mt-32">
        <div className="page grid grid-cols-12 items-end gap-x-6">
          <div className="col-span-12 md:col-span-7 pb-6 md:pb-16">
            <p className="sr-only">Ah Maung Oo</p>
            <div className="reveal-c">
              <Wordmark variant={CHOSEN} lines={[['AH', 'MAUNG'], ['OO.']]} className="hidden md:block w-full max-w-[720px]" />
              <Wordmark variant={CHOSEN} lines={[['AH'], ['MAUNG'], ['OO.']]} className="md:hidden w-[80%]" />
            </div>
            <p className="label text-mute mt-6 max-w-sm leading-relaxed">
              {person.headline.join(" ")} — A Burmese sentence closes with this mark: <span lang="my" className="font-my normal-case">။</span>
            </p>
          </div>
          <div className="col-span-12 md:col-span-5 flex justify-end pb-6">
            {/* closing echo of the hero: the mural in a stepped window, the full stop centred in it */}
            <div className="relative w-[min(80vw,360px)] aspect-[6/5] reveal-c" style={{ '--d': '300ms' }}>
              <div aria-hidden="true" className="stepped absolute inset-0 bg-gold/50">
                <div className="stepped absolute inset-[1px] bg-umber-2 overflow-hidden">
                  <div className="mural absolute inset-0 opacity-45" />
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(20,13,8,0.35), rgba(20,13,8,0.85))' }} />
                </div>
              </div>
              <span
                lang="my"
                aria-hidden="true"
                data-fullstop
                className="absolute inset-0 flex items-center justify-center font-my text-gold-soft leading-none select-none text-[min(48vw,216px)]"
              >
                <span className="block" style={{ transform: 'translateY(-0.077em)' }}>။</span>
              </span>
            </div>
          </div>
        </div>

        <Dusk />
        <div className="border-t border-gold/20 bg-umber-2">
          <div className="page py-6 grid grid-cols-12 gap-4 label text-mute">
            <p className="col-span-12 md:col-span-5 leading-relaxed">
              Colophon — pixel wordmark built on a modular grid; type set in Anybody, Archivo, IBM Plex Mono and Noto Sans Myanmar (SIL OFL). Ornamental texture: detail of a traditional Burmese artwork supplied by the author. Built with React, Vite and Tailwind CSS.
            </p>
            <p className="col-span-6 md:col-span-4">© {new Date().getFullYear()} {person.name}</p>
            <p className="col-span-6 md:col-span-3 text-right">
              <a href="#top" className="ink-link">Back to top <span aria-hidden="true">↑</span></a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
