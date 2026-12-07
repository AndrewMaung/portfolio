import { useState } from 'react'
import { bhsd, myannet, bcdd, datarrx, wider } from '../data/content'
import { SectionHead, MaskHeading, GridOverlay, Seam, ExtLink } from './ui/primitives'
import CaseFile from './archive/CaseFile'
import WriterMatrix from './graphics/WriterMatrix'
import PixelDigit from './graphics/PixelDigit'
import CharacterGrid from './graphics/CharacterGrid'
import LacquerNetwork from './graphics/LacquerNetwork'
import { Pixel } from './pixel/Pixel'
import Yard from './pixel/Yard'

/*
 * Research archive.
 *   BHSD     the featured study: dataset composition, writer split, specimens
 *   then a compact research index, three different treatments:
 *   MyanNet  a short model entry — two verified results and the input grid
 *   BCDD     a notebook page — reference consonants and open experiments
 *   DatarrX  the open-source coop — repositories, the ecosystem, a resident
 */

const PARCHMENT = '#e9dbbb'

/* one line of kind + status, with a small pixel marker */
function Mark({ icon, kind, status, tone = 'dark' }) {
  const dark = tone === 'dark'
  return (
    <p className={`flex flex-wrap items-center gap-x-3 gap-y-1 label ${dark ? 'text-mute' : 'text-char-soft'}`}>
      <Pixel name={icon} scale={2} />
      <span className={dark ? 'text-ivory' : 'text-umber'}>{kind}</span>
      <span>{status}</span>
    </p>
  )
}

/* One specimen line, set as a row of a ledger: writer and prompt in the
   margin, the handwritten line on a ruled baseline. The frame has a fixed
   shape, so nothing shifts while the image loads — or if it cannot load
   (images come from Hugging Face), the ruled line stays and says so quietly. */
function Sample({ s, base }) {
  const [state, setState] = useState('loading') // loading | ok | failed
  return (
    <li className="grid grid-cols-[5.5rem_minmax(0,1fr)] sm:grid-cols-[8rem_minmax(0,1fr)] gap-x-4 sm:gap-x-6 py-5 border-t border-umber/15 items-center">
      <p className="font-mono text-[0.7rem] leading-relaxed text-char-soft">
        <span className="block text-umber">{s.writer}</span>
        <span className="block">{s.file.replace('.png', '')}</span>
        <span className="block">{s.category}</span>
      </p>
      <div className="relative aspect-[7/1] w-full">
        <span aria-hidden="true" className="absolute inset-x-0 bottom-[18%] h-px bg-umber/20" />
        {state !== 'failed' ? (
          <img
            src={`${base}${s.writer}/${s.file}`}
            alt={`Handwritten Burmese sentence from BHSD, ${s.writer}, prompt ${s.file.replace('.png', '')}`}
            loading="lazy"
            decoding="async"
            className={`absolute inset-0 w-full h-full object-contain object-left mix-blend-multiply transition-opacity duration-300 ${state === 'ok' ? 'opacity-100' : 'opacity-0'}`}
            onLoad={() => setState('ok')}
            onError={() => setState('failed')}
          />
        ) : (
          <p className="absolute inset-0 flex items-center text-[0.85rem] text-char-soft">
            <span>
              Image hosted on Hugging Face.{' '}
              <a href={bhsd.links[0].href} target="_blank" rel="noopener noreferrer" className="ink-link text-sienna">
                Open the dataset <span aria-hidden="true">↗</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </span>
          </p>
        )}
      </div>
    </li>
  )
}

function BHSD() {
  return (
    <article id="bhsd" className="leaf-panel pt-16 md:pt-24 pb-20 md:pb-28 scroll-mt-4" aria-labelledby="f-bhsd">
      <div className="page">
        <p className="flex flex-wrap items-center gap-x-4 gap-y-2 label text-char-soft">
          <Pixel name="mark_dataset" scale={2} />
          <span className="text-umber">Featured dataset</span>
          <span>{bhsd.status}</span>
        </p>
        <div className="grid grid-cols-12 gap-x-6 gap-y-12 mt-8">
          <div className="col-span-12 lg:col-span-5">
            <MaskHeading
              as="h3"
              lines={['Burmese', 'Handwritten', 'Sentence Dataset']}
              className="type-px2-lg min-w-0"
            />
            <span id="f-bhsd" className="sr-only">{bhsd.title}</span>
            <p lang="my" className="my-display text-3xl text-sienna mt-6">လက်ရေး · စာကြောင်း</p>
            <p className="label text-char-soft">handwriting · sentence</p>

            <dl className="grid grid-cols-2 gap-x-6 mt-10 border-t border-umber/20">
              {bhsd.stats.map((s) => (
                <div key={s.label} className="py-4 border-b border-umber/20">
                  <dt className="label text-char-soft">{s.label}</dt>
                  <dd className="display heavy w-100 whitespace-nowrap text-[clamp(1.5rem,6.8vw,3.2rem)] mt-1">{s.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-10 text-umber/90">
              <CaseFile project={bhsd} tone="light" />
            </div>
          </div>

          <div className="col-span-12 lg:col-span-7 lg:pl-8">
            <div className="bg-umber text-ivory p-5 md:p-8 lg:sticky lg:top-24">
              <WriterMatrix split={bhsd.split} prompts={bhsd.prompts} />
            </div>
          </div>
        </div>

        <div className="mt-16">
          <p className="label text-char-soft mb-2">Specimens: real lines from the public dataset (CC BY 4.0)</p>
          <ol className="border-b border-umber/15">
            {bhsd.samples.map((s) => (
              <Sample key={s.writer + s.file} s={s} base={bhsd.sampleBase} />
            ))}
          </ol>
        </div>
      </div>
    </article>
  )
}

/* ---------- MyanNet — compact model entry ---------- */
function MyanNet() {
  const [acc, params] = myannet.stats
  return (
    <article id="myannet" className="scroll-mt-24" aria-labelledby="f-myannet">
      <Mark icon="mark_conference" kind={myannet.kind} status={myannet.status} />
      <div className="mt-5 grid sm:grid-cols-[minmax(0,1fr)_auto] gap-x-8 gap-y-8 items-start">
        <div className="min-w-0">
          <h3 id="f-myannet" className="type-px2 text-gold-soft">MyanNet</h3>
          <p className="mt-3 text-ivory/85 leading-relaxed max-w-[30rem]">
            A lightweight CNN for Burmese handwritten digit recognition, built from depthwise separable convolutions and
            exported as an INT8 TensorFlow Lite model.
          </p>
          <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-4">
            {[acc, params].map((s) => (
              <div key={s.label} className="flex flex-col">
                <dt className="label text-mute order-2 mt-1">{s.label}</dt>
                <dd className="display heavy w-75 text-[clamp(2rem,3.4vw,2.8rem)] leading-none text-ivory order-1">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="w-full sm:w-[220px]">
          <PixelDigit max={220} />
        </div>
      </div>
      <div className="mt-2 text-ivory/90">
        <CaseFile project={myannet} compact />
      </div>
    </article>
  )
}

/* ---------- BCDD — notebook page ---------- */
function BCDD() {
  const log = [
    { id: 'E1', what: 'Transfer learning with MobileNetV2' },
    { id: 'E2', what: 'Custom CNN baseline' },
    { id: 'E3', what: 'k-fold cross-validation' },
    { id: 'E4', what: 'Per-class error and generalisation analysis' },
  ]
  return (
    <article id="bcdd" className="leaf-panel notebook pixel-frame px-5 py-7 md:px-8 md:py-9 scroll-mt-24 text-umber" aria-labelledby="f-bcdd">
      <Mark icon="mark_research" kind={bcdd.kind} status={bcdd.status} tone="light" />
      <h3 id="f-bcdd" className="mt-5 type-px2">BCDD</h3>
      <p className="mt-2 editorial text-[1.25rem] leading-snug">Burmese character recognition, measured honestly<span className="sq" /></p>
      <div className="mt-6"><CharacterGrid /></div>
      <table className="w-full mt-6 text-[0.82rem] border-t border-umber/30">
        <caption className="sr-only">Open experiments (no results claimed yet)</caption>
        <tbody>
          {log.map((l) => (
            <tr key={l.id} className="border-b border-umber/15">
              <td className="py-2 pr-3 font-mono text-[0.72rem] text-sienna align-top">{l.id}</td>
              <td className="py-2 pr-3">{l.what}</td>
              <td className="py-2 text-right text-char-soft whitespace-nowrap align-top">open</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="text-umber/90"><CaseFile project={bcdd} tone="light" compact /></div>
    </article>
  )
}

/* ---------- Wider practice: ML and data science beyond Burmese ----------
   A two-column ledger on the dark ground, one entry per line of work. */
function Wider() {
  return (
    <div className="mt-16 md:mt-20">
      <h3 className="label text-gold-soft mb-8">Across machine learning &amp; data science</h3>
      <ul className="grid md:grid-cols-2 gap-x-12 gap-y-0">
        {wider.map((w) => (
          <li key={w.id} id={w.id} className="py-7 border-t border-ivory/15 scroll-mt-24">
            <Mark icon={w.icon} kind={w.kind} status={w.status} />
            <h4 className="editorial text-[clamp(1.4rem,2.2vw,1.9rem)] leading-tight text-ivory mt-3">{w.title}</h4>
            <p className="mt-3 text-ivory/75 leading-relaxed max-w-[34rem]">{w.body}</p>
            <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-[0.82rem] text-gold-soft">
              {w.tech.map((t) => (
                <span key={t} className="inline-flex items-center gap-1.5"><span className="w-1.5 h-1.5 bg-gold" aria-hidden="true" />{t}</span>
              ))}
            </p>
            {w.ref && <a href={w.ref} className="ink-link label text-ivory/85 mt-4 inline-block">{w.refLabel} <span aria-hidden="true">↓</span></a>}
          </li>
        ))}
      </ul>
    </div>
  )
}

/* ---------- DatarrX — the open-source coop ---------- */
function DatarrX() {
  return (
    <article id="datarrx" className="scroll-mt-24" aria-labelledby="f-datarrx">
      <Mark icon="mark_coop" kind={datarrx.kind} status={datarrx.status} />
      <div className="mt-5 grid grid-cols-12 gap-x-6 gap-y-10 items-start">
        <div className="col-span-12 lg:col-span-5">
          <h3 id="f-datarrx" className="type-px2">
            Datarr<span className="text-gold-soft">X</span>
          </h3>
          <p className="mt-3 text-[1.25rem] leading-snug text-gold-soft font-medium">{datarrx.tagline}</p>
          <p className="mt-4 text-ivory/80 leading-relaxed max-w-[32rem]">{datarrx.title}: Burmese datasets on Hugging Face, open scripts on GitHub, and projects such as MyanmarXiv and Dhalay (<span lang="my" className="font-my">ဓလေ့</span>).</p>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 label text-gold-soft">
            {datarrx.links.map((l) => <li key={l.href}><ExtLink href={l.href}>{l.label}</ExtLink></li>)}
          </ul>
          <Yard />
        </div>
        <div className="col-span-12 lg:col-span-7">
          <LacquerNetwork nodes={datarrx.nodes} />
          <div className="text-ivory/90"><CaseFile project={datarrx} compact hideLinks /></div>
        </div>
      </div>
    </article>
  )
}

export default function Archive() {
  return (
    <section id="archive" aria-labelledby="archive-h">
      <div className="lacquer relative isolate pt-24 md:pt-36 pb-16 md:pb-20">
        <GridOverlay />
        <div className="page">
          <SectionHead
            id="archive-h"
            kicker="Selected research"
            en="Archive"
            my="သုတေသန"
            lede="Research across machine learning, data science and computer vision, and a longer thread in Burmese language technology. Each entry states the problem, the method and only results that have been verified."
          />
          <Wider />
        </div>
      </div>
      <Seam color={PARCHMENT} />
      <BHSD />
      <Seam color={PARCHMENT} up />
      <div className="lacquer relative isolate py-20 md:py-28">
        <GridOverlay />
        <div className="page">
          <h3 className="label text-gold-soft mb-10">More Burmese language technology</h3>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-8 gap-y-16 items-start">
            <div className="lg:col-span-7 min-w-0"><MyanNet /></div>
            <div className="lg:col-span-5 min-w-0"><BCDD /></div>
          </div>
          <div className="mt-20 md:mt-24 pt-12 border-t border-ivory/12">
            <DatarrX />
          </div>
        </div>
      </div>
    </section>
  )
}
