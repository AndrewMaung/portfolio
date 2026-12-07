import { publications, person } from '../data/content'
import { SectionHead, Reveal, ExtLink, GridOverlay } from './ui/primitives'
import { Pixel } from './pixel/Pixel'

const ICON = { 'Journal article': 'mark_journal', 'Conference paper': 'mark_conference', Patent: 'mark_patent', 'Dataset & paper': 'mark_dataset', Research: 'mark_research' }

/*
 * Research record, set like the index of an independent publication: entries
 * are grouped by their exact status, numbered once across the whole record,
 * and only verified fields are shown — no author, venue or year is filled in
 * where the source material does not give one.
 */
const GROUPS = [
  { status: 'Published', my: 'ထုတ်ဝေပြီး', gloss: 'In print or published online' },
  { status: 'Accepted', my: 'လက်ခံပြီး', gloss: 'Accepted, not yet published' },
  { status: 'Dataset released', my: 'ဒေတာ ထုတ်ပြန်ပြီး', gloss: 'Data public; paper in preparation' },
  { status: 'Under review', my: 'စိစစ်ဆဲ', gloss: 'Submitted, under review' },
  { status: 'Ongoing', my: 'ဆောင်ရွက်ဆဲ', gloss: 'Work in progress — no submission claimed' },
]


function Authors({ list, text }) {
  if (text) return <p className="text-sm text-char-soft mt-2">{text}</p>
  if (!list.length) return null
  return (
    <p className="text-sm text-char-soft mt-2">
      {list.map((a, i) => (
        <span key={a}>
          <span className={a === person.name ? 'text-sienna font-semibold' : ''}>{a}</span>
          {i < list.length - 1 ? ', ' : ''}
        </span>
      ))}
    </p>
  )
}

function Entry({ p, i }) {
  const year = /^\d{4}$/.test(p.year) ? p.year : null
  return (
    <Reveal as="li" delay={i * 70} className="group grid grid-cols-[2.6rem_1fr] md:grid-cols-[3.4rem_1fr_7rem] gap-x-4 py-7 border-b border-umber/20">
      <span className="flex flex-col items-start gap-2 pt-1">
        <Pixel name={ICON[p.kind] || 'mark_research'} scale={3} />
        <span className="font-mono text-[0.72rem] text-char-soft">[{p.n}]</span>
      </span>
      <div className="min-w-0">
        <p className="label text-char-soft">{p.kind}</p>
        <h4 className="editorial text-[clamp(1.25rem,1.9vw,1.75rem)] leading-[1.15] mt-1.5 group-hover:text-sienna transition-colors duration-500">
          {p.title}
        </h4>
        <Authors list={p.authors} text={p.authorsText} />
        <p className="mt-2 text-sm">
          <span className="font-medium text-umber">{p.venue}</span>
          {p.note && <span className="text-char-soft"> · {p.note}</span>}
        </p>
        {(p.href || p.doi || p.project) && (
          <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2 label text-sienna">
            {p.href && <ExtLink href={p.href}>{p.hrefLabel || 'Read paper'}</ExtLink>}
            {p.doi && <ExtLink href={`https://doi.org/${p.doi}`}>DOI {p.doi}</ExtLink>}
            {p.project && (
              <a href={p.project} className="ink-link">
                View project <span aria-hidden="true">↑</span>
              </a>
            )}
          </p>
        )}
      </div>
      {year && (
        <p className="col-start-2 md:col-start-3 md:text-right display heavy w-100 text-2xl md:text-4xl mt-3 md:mt-0 text-umber/85">{year}</p>
      )}
    </Reveal>
  )
}

export default function Publications() {
  let n = 0
  const groups = GROUPS.map((g) => ({
    ...g,
    items: publications.filter((p) => p.status === g.status).map((p) => ({ ...p, n: ++n })),
  })).filter((g) => g.items.length)
  return (
    <section id="publications" className="leaf-panel isolate pt-28 md:pt-40 pb-24 md:pb-36" aria-labelledby="pubs-h">
      <GridOverlay tone="light" />
      <div className="page">
        <SectionHead
          id="pubs-h"
          kicker="Research record"
          en="Publications"
          my="ထုတ်ဝေမှု"
          tone="light"
          lede="The research record, with each item's status stated exactly. Authors, venues and dates appear only where they are confirmed."
        />

        <div className="mt-16 md:mt-24 space-y-16 md:space-y-20">
          {groups.map((g) => (
            <section key={g.status} aria-labelledby={`st-${g.status}`} className="grid grid-cols-12 gap-x-6 gap-y-4">
              <header className="col-span-12 md:col-span-3 md:sticky md:top-24 self-start">
                <h3 id={`st-${g.status}`} className="type-px2-sm">
                  {g.status}
                </h3>
                <p lang="my" className="font-my text-sienna text-lg mt-1">{g.my}</p>
                <p className="text-sm text-char-soft mt-2 max-w-[15rem]">{g.gloss} · {g.items.length}</p>
              </header>
              <ol className="col-span-12 md:col-span-9 border-t-2 border-umber/70">
                {g.items.map((p, i) => <Entry key={p.title} p={p} i={i} />)}
              </ol>
            </section>
          ))}
        </div>
      </div>
    </section>
  )
}
