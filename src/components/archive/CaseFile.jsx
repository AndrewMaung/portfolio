import { useId, useState } from 'react'
import { ExtLink } from '../ui/primitives'

/**
 * Expandable case file: problem is always visible; motivation, approach,
 * technologies and links unfold beneath. Tone switches between lacquer (dark)
 * and leaf (light) surfaces.
 */
export default function CaseFile({ project, tone = 'dark', defaultOpen = false, compact = false, hideLinks = false, children }) {
  const [open, setOpen] = useState(defaultOpen)
  const id = useId()
  const dark = tone === 'dark'
  const muted = dark ? 'text-mute' : 'text-char-soft'
  const border = dark ? 'border-ivory/15' : 'border-umber/15'

  return (
    <div>
      {!compact && (
        <>
          <p className={`label ${muted} mb-2`}>Problem</p>
          <p className="text-[1.02rem] leading-relaxed">{project.problem}</p>
        </>
      )}

      {children}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={id}
        className={`${compact ? 'mt-6' : 'mt-8'} w-full flex items-center justify-between border-y ${border} py-3 label group`}
      >
        <span>{open ? 'Close case file' : compact ? 'Problem, approach and stack' : 'Open case file'}</span>
        <span
          aria-hidden="true"
          className={`relative w-4 h-4 inline-block transition-transform duration-500 ease-leaf ${open ? 'rotate-45' : ''}`}
        >
          <span className="absolute left-0 top-1/2 w-4 h-px bg-current" />
          <span className="absolute top-0 left-1/2 h-4 w-px bg-current" />
        </span>
      </button>

      <div
        id={id}
        className="grid transition-[grid-template-rows] duration-700 ease-leaf"
        style={{ gridTemplateRows: open ? '1fr' : '0fr' }}
      >
        <div className="overflow-hidden" inert={open ? undefined : ''}>
          {compact && (
            <div className="pt-6">
              <p className={`label ${muted} mb-2`}>Problem</p>
              <p className="text-[1rem] leading-relaxed">{project.problem}</p>
            </div>
          )}
          <div className="pt-6 pb-2 grid gap-6">
            <div>
              <p className={`label ${muted} mb-2`}>Motivation</p>
              <p className="leading-relaxed">{project.motivation}</p>
            </div>
            <div>
              <p className={`label ${muted} mb-2`}>Approach</p>
              <ol className="space-y-2">
                {project.approach.map((a, i) => (
                  <li key={i} className="flex gap-3 leading-relaxed">
                    <span className={`font-mono text-[0.7rem] pt-1 ${dark ? 'text-gold' : 'text-sienna'}`}>{String(i + 1).padStart(2, '0')}</span>
                    <span>{a}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <p className={`label ${muted} mb-2`}>Technologies</p>
              <ul className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs">
                {project.tech.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {!hideLinks && (
      <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 label">
        {project.links.map((l) => (
          <ExtLink key={l.href} href={l.href}>{l.label}</ExtLink>
        ))}
        {project.linkNote && <span className={`${muted} font-normal`}>{project.linkNote}</span>}
      </div>
      )}
    </div>
  )
}
