import { Fragment } from 'react'
import { profile, education, experience, person } from '../data/content'
import { Reveal, GridOverlay } from './ui/primitives'
import Room from './pixel/Room'

/*
 * Profile — a researcher's workspace.
 * The statement and biography sit beside an interactive pixel room (see
 * pixel/Room.jsx): window onto Bagan, shelf, framed DatarrX logo, desk,
 * lamp, screen, and a chicken that keeps the floor tidy.
 * Every fact below is read from content.js.
 */
const [mtech, btech] = education
const datarrx = experience.find((e) => e.org === 'DatarrX')
const ta = experience.find((e) => e.role === 'Teaching Assistant')

const particulars = [
  { verb: 'Trained in', what: btech.degree.replace('B.Tech, ', ''), note: `B.Tech · ${btech.org} · ${btech.period}` },
  { verb: 'Studying', what: mtech.degree.replace('M.Tech, ', ''), note: `M.Tech · ${mtech.org} · ${mtech.period}` },
  { verb: 'Teaching', what: 'as a Teaching Assistant', note: `${ta.org} · ${ta.period}` },
  { verb: 'Publishing', what: 'Interpretable ensemble models', note: 'Discover Computing · Journal of Decisions and Operations Research' },
  { verb: 'Researching', what: 'Data selection, novel classes, handwriting', note: 'Data-efficient learning · OOD detection · Burmese OCR' },
  { verb: 'Building', what: 'DatarrX', note: `Co-founder · ${datarrx.period}` },
]

export default function Profile() {
  return (
    <section id="profile" className="lacquer relative isolate pt-28 md:pt-40 pb-24 md:pb-32 overflow-hidden" aria-labelledby="profile-h">
      <GridOverlay />
      <div className="page">
        <div className="grid grid-cols-12 gap-x-6 gap-y-16 items-end">
          <div className="col-span-12 lg:col-span-6">
            <div className="flex flex-wrap items-start gap-x-[0.6em] gap-y-1">
              <h2 id="profile-h" className="type-px1-sm text-ivory">Profile</h2>
              <p lang="my" className="my-display text-[clamp(1.1rem,1.6vw,1.5rem)] leading-[1.4] text-gold-soft/90">ကိုယ်ရေးအကျဉ်း</p>
            </div>
            <p className="editorial text-[clamp(1.9rem,3.5vw,3.1rem)] leading-[1.06] mt-6 text-ivory max-w-[22ch]">
              Machine learning and data science, from decision models on tabular data to reading Burmese handwriting<span className="sq" />
            </p>
            <p className="mt-6 text-ivory/90 font-medium">
              {person.name} <span className="text-mute font-normal">— also Andrew Maung</span>
            </p>
            <div className="mt-6 max-w-[34rem] space-y-4 text-[1.02rem] leading-relaxed text-ivory/75">
              {profile.bio.map((p, i) => <p key={i}>{p}</p>)}
            </div>
          </div>
          <Reveal className="col-span-12 lg:col-span-6 pt-12 lg:pt-0">
            <Room />
          </Reveal>
        </div>

        <div className="mt-24 md:mt-28 grid grid-cols-12 gap-x-6 gap-y-16">
          {/* particulars: a verb-led index, read as a sentence down the page */}
          <div className="col-span-12 lg:col-span-6">
            <h3 className="label text-gold-soft mb-6">In particular</h3>
            <dl>
              {particulars.map((p, i) => (
                <Reveal key={p.verb} delay={i * 70} className="grid grid-cols-[7.5rem_1fr] sm:grid-cols-[9rem_1fr] gap-x-4 py-4 border-t border-ivory/12 first:border-t-0">
                  <dt className="display w-75 text-[1.05rem] leading-[1.6] text-gold">{p.verb}</dt>
                  <dd>
                    <span className="lede text-[1.3rem] md:text-[1.45rem] leading-tight text-ivory">{p.what}</span>
                    <span className="block text-sm text-mute mt-1">{p.note}</span>
                  </dd>
                </Reveal>
              ))}
            </dl>
          </div>

          {/* interests, separated by Burmese punctuation and closed with ။ */}
          <div className="col-span-12 lg:col-span-5 lg:col-start-8">
            <h3 className="label text-gold-soft mb-6">
              Interests <span lang="my" className="font-my font-medium text-mute ml-2">စိတ်ဝင်စားမှု</span>
            </h3>
            <ul className="text-[clamp(1.4rem,2.1vw,1.9rem)] leading-[1.3] text-ivory/90 font-medium">
              {profile.interests.map((it, i) => (
                <Reveal as="li" key={it} delay={i * 45} className="inline">
                  <span className="hover:text-gold-soft transition-colors duration-300">
                    {/* wrap only between words, never at a hyphen */}
                    {it.split(' ').map((w, k, arr) => <Fragment key={k}><span className="whitespace-nowrap">{w}</span>{k < arr.length - 1 ? ' ' : ''}</Fragment>)}
                  </span>
                  <span lang="my" aria-hidden="true" className="font-my text-gold/70 text-[0.7em] mx-[0.45em]">
                    {i < profile.interests.length - 1 ? '၊' : '။'}
                  </span>{' '}
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
