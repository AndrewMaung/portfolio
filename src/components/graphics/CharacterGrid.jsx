import { useState } from 'react'
import { MY_NAMES } from '../../data/unicodeMyanmar'

/* The 33 consonants of the Myanmar alphabet, in traditional order. */
export const CONSONANTS = [
  0x1000, 0x1001, 0x1002, 0x1003, 0x1004, 0x1005, 0x1006, 0x1007, 0x1008, 0x100a, 0x100b,
  0x100c, 0x100d, 0x100e, 0x100f, 0x1010, 0x1011, 0x1012, 0x1013, 0x1014, 0x1015, 0x1016,
  0x1017, 0x1018, 0x1019, 0x101a, 0x101b, 0x101c, 0x101d, 0x101e, 0x101f, 0x1020, 0x1021,
].map((cp) => ({ cp, ch: String.fromCodePoint(cp), hex: cp.toString(16).toUpperCase().padStart(4, '0') }))

/**
 * Notebook-style character plate for BCDD. Typeset reference glyphs
 * (Noto Sans Myanmar), clearly labelled as such — not dataset samples.
 */
export default function CharacterGrid() {
  const [sel, setSel] = useState(CONSONANTS[0])
  return (
    <figure>
      <div className="grid grid-cols-11 border-l border-t border-umber/20" aria-label="Myanmar consonants">
        {CONSONANTS.map((c, i) => (
          <button
            key={c.cp}
            type="button"
            onMouseEnter={() => setSel(c)}
            onFocus={() => setSel(c)}
            onClick={() => setSel(c)}
            aria-label={`U+${c.hex} ${MY_NAMES[c.hex]}`}
            className={`relative aspect-square border-r border-b border-umber/20 flex items-center justify-center transition-colors ${sel.cp === c.cp ? 'bg-umber text-ivory' : 'hover:bg-umber/5'}`}
          >
            <span lang="my" className="font-my text-[clamp(0.95rem,2.4vw,1.6rem)] leading-none">{c.ch}</span>
            <span className="absolute top-0.5 left-1 font-mono text-[0.45rem] opacity-50 hidden sm:block">{String(i + 1).padStart(2, '0')}</span>
          </button>
        ))}
      </div>
      <div className="mt-4 flex items-end justify-between gap-4 border-b border-umber/20 pb-3" aria-live="polite">
        <span lang="my" className="my-display text-6xl leading-none text-sienna">{sel.ch}</span>
        <span className="font-mono text-xs text-right">
          U+{sel.hex}
          <br />
          <span className="text-char-soft">{MY_NAMES[sel.hex]}</span>
        </span>
      </div>
      <figcaption className="label text-char-soft mt-3 leading-relaxed">
        The 33 consonants, typeset in Noto Sans Myanmar for reference. Not dataset samples.
      </figcaption>
    </figure>
  )
}
