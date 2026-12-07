import { Fragment, useState } from 'react'
import { skills } from '../data/content'
import { SectionHead } from './ui/primitives'
import GoldenEgg from './pixel/GoldenEgg'

/*
 * Toolkit as a classified field. Every item is set once, in one running
 * paragraph, in the statement voice. Choosing a
 * class brings its members forward. No levels, no percentages: the list
 * states what is used, not how well.
 * Items are separated by the gold module square from the wordmark.
 */

function Sup({ t }) {
  // C++ : set the plus signs smaller, in the mono face, so they don't shout
  if (!t.includes('+')) return t
  return (
    <>
      {t.replace(/\+/g, '')}
      <span className="font-mono font-normal text-[0.62em] align-[0.35em]">{t.match(/\+/g).join('')}</span>
    </>
  )
}

export default function Toolkit() {
  const [sel, setSel] = useState(null)
  const total = skills.reduce((n, g) => n + g.items.length, 0)
  return (
    <section id="toolkit" className="leaf-panel py-28 md:py-40" aria-labelledby="toolkit-h">
      <div className="page">
        <SectionHead id="toolkit-h" kicker="Inventory" en="Toolkit" size="sm" my="ကျွမ်းကျင်မှု" tone="light" />

        <div className="mt-14 md:mt-20 grid grid-cols-12 gap-x-6 gap-y-10">
          {/* classes */}
          <div className="col-span-12 lg:col-span-3">
            <p className="label text-char-soft mb-4">{total} entries in {skills.length} classes</p>
            <ul className="flex flex-wrap lg:flex-col gap-x-5 gap-y-3" role="group" aria-label="Show a class">
              {skills.map((g, i) => {
                const on = sel === i
                return (
                  <li key={g.group}>
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => setSel(on ? null : i)}
                      className={`text-left group flex items-baseline gap-3 transition-colors ${on ? 'text-sienna' : 'text-umber hover:text-sienna'}`}
                    >
                      <span className={`inline-block w-2 h-2 shrink-0 translate-y-[-1px] ${on ? 'bg-sienna' : 'bg-gold'}`} aria-hidden="true" />
                      <span>
                        <span className="editorial text-[1.08rem] leading-tight">{g.group}</span>
                        <span lang="my" className="block font-my text-sm text-char-soft">{g.my}</span>
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
            <button
              type="button"
              onClick={() => setSel(null)}
              disabled={sel === null}
              className="label ink-link mt-6 text-char-soft disabled:opacity-0 transition-opacity"
            >
              Show every class
            </button>
          </div>

          {/* the field */}
          <ul className="col-span-12 lg:col-span-9 border-t-2 border-umber/70 pt-8">
            {skills.map((g, i) => {
              const dim = sel !== null && sel !== i
              const lastGroup = i === skills.length - 1
              return (
                <li key={g.group} className="inline">
                  <span className="sr-only">{g.group}: </span>
                  {g.items.map((it, j) => (
                    <Fragment key={it}>
                    <span
                      className={`editorial text-[clamp(1.45rem,2.6vw,2.3rem)] leading-[1.45] transition-[opacity,color] duration-500 motion-reduce:transition-none ${
                        dim ? 'opacity-[0.22]' : sel === i ? 'text-sienna' : 'text-umber'
                      }`}
                    >
                      {/* long names may wrap between words; the separator stays glued to the last word */}
                      {it.split(' ').slice(0, -1).map((w, k) => <Fragment key={k}><span className="whitespace-nowrap">{w}</span>{' '}</Fragment>)}
                      <span className="whitespace-nowrap">
                        <Sup t={it.split(' ').slice(-1)[0]} />
                        {j < g.items.length - 1 ? <span className="sr-only">, </span> : <span className="sr-only">. </span>}
                        {!(lastGroup && j === g.items.length - 1) && (
                          <span aria-hidden="true" className="inline-block w-[0.2em] h-[0.2em] bg-gold ml-[0.04em] mr-[0.1em] align-[0.08em]" />
                        )}
                      </span>
                    </span>{' '}
                    </Fragment>
                  ))}
                </li>
              )
            })}
            <li className="inline-block align-baseline ml-3 translate-y-[2px]"><GoldenEgg scale={3} /></li>
          </ul>
        </div>
      </div>
    </section>
  )
}
