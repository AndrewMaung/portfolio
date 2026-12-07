# Ah Maung Oo — A Living Archive of Language & Computation

Personal research portfolio of Ah Maung Oo (Andrew Maung): AI/ML research on Burmese handwriting, OCR and low-resource language technology.

**Live:** https://ahmaungoo.vercel.app/

## Concept

Burmese mural ornament × custom modular lettering × computational art × AI research.

| Reference | Used directly | Reinterpreted |
|---|---|---|
| **Burmese mural / gilded ornament** (reference image supplied by the author) | A cropped detail of its central scrollwork panel (no figures), in `public/textures/mural-detail.webp`, shown in stepped windows in the hero and the ending, and printed at 7% into the profile folio | Ornamental dividers built from its border bands (double rules, ovals, twisted cord); the stepped outline of its panel became the `.stepped` frame |
| **Bagan temple architecture** | — | Wireframe stupa (terraces, bell, ringed spire) with drawing callouts; layered skyline of stupas and temples; an arcade of pointed arches |
| **Myanmar script** | Correctly encoded Unicode, shaped by Noto Sans/Serif Myanmar | Hero pixel typography sampled from the browser's own shaping; Script Lab; Myanmar digits; `၊` and `။` as punctuation |
| **Palm-leaf manuscripts & lacquerware** | — | Profile folio with cord holes; warm lacquer ground; reveals in reading direction |

Palette: umber `#140d08`, aged gold `#c49a4a`, ochre `#c27f35`, burnt sienna `#94461f`, ivory `#f2e8d2`, parchment `#e9dbbb`, sandstone `#d5bd93`. Gold is flat, never a metallic gradient.

## Structure

```
src/
  data/content.js          every factual claim (single source of truth)
  data/unicodeMyanmar.js   Unicode names (from the UCD) + syllable/grapheme segmentation
  hooks/motion.js          reduced motion, reveal, active section, scroll progress
  components/
    Nav.jsx  Hero.jsx  Profile.jsx  Archive.jsx  ScriptLab.jsx
    Publications.jsx  Practice.jsx  Toolkit.jsx  Colophon.jsx
    archive/CaseFile.jsx   expandable case study
    graphics/              GlyphField (hero canvas), Architecture (Pagoda, Skyline,
                           OrnamentBand, ArchArcade), WriterMatrix, PixelDigit,
                           SeparableConv, ParamField, CharacterGrid, LacquerNetwork
    ui/primitives.jsx      Reveal, MaskHeading, SectionHead, LeafDivider, ExtLink
  fonts.js                 self-hosted fonts (Fontsource)
```

To change content, edit `src/data/content.js` only. Do not add metrics, dates or authors that are not verified.

## Stack

React 18 · Vite 5 · Tailwind CSS 3 · no animation library (Canvas, SVG, CSS and IntersectionObserver only).

### Typographic identity

| Role | Face | Notes |
|---|---|---|
| Wordmark | Custom SVG ("Terrace") | `src/components/wordmark/Wordmark.jsx`; built cell by cell on a 9-row module grid (stroke = 2 modules), outer corners stepped back one module, gold capstone on the first A. Matches the hero's pixel Burmese. Real text kept in the `<h1>` for assistive tech |
| Display | Anybody 700–900, width 50–150 | `.display` + width presets `.w-50 … .w-150`; section titles expand along the width axis on reveal |
| Editorial | Newsreader Medium Italic | `.editorial` — statements, headline, paper titles |
| Body | Archivo 400–600 | default body face |
| Technical | IBM Plex Mono 400/500 | `.label`, navigation, metadata, annotations |
| Burmese | Noto Sans Myanmar 500/700 | always live Unicode text, never outlined |

Hero: "Leaf" — pixel name stacked on three lines, the Burmese name (အမောင်ဦး) set in the notch beside AH, the introduction beside OO., the stupa to the right and the tagline as a vertical spine. Geometry lives in `src/components/Hero.jsx` and the `.hero-*` rules in `src/index.css`. Navigation appears only after the hero (pixel name + "Index").

The wordmark study (three constructions: Terrace, Arcade, Axis) is served at `/study.html` (noindex, unlinked). Press **G** on the site to emphasise the 12-column modular grid.

Fonts are self-hosted WOFF2 files in `public/fonts/` with their SIL OFL 1.1 licence texts in `public/fonts/licenses/` and a provenance note in `public/fonts/README.txt`. Anybody, Archivo and Newsreader were instanced and Latin-subset with fontTools; IBM Plex Mono and Noto Sans Myanmar are served unmodified. Display and body fonts are preloaded; the rest load on demand through `unicode-range`.

## Accessibility & performance

- `prefers-reduced-motion`: all canvas animation stops and renders its final state; reveals are disabled.
- Content is visible without JavaScript-driven reveals (`html:not(.js)` fallback) and a `<noscript>` summary is provided.
- Decorative canvases are `aria-hidden`; Burmese text carries `lang="my"`.
- The hero canvas pauses when off-screen or when the tab is hidden.

## Develop

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # outputs dist/
npm run preview
```

## Deploy

Vercel builds with `npm run build` and serves `dist/` (see `vercel.json`, which also forces the CV to download as a PDF and sets long-term caching for hashed assets). Push to `main` to deploy.

The CV lives at `public/cv/Ah_Maung_Oo_CV.pdf`.

## License

MIT — see [LICENSE](LICENSE). BHSD specimen images are loaded from the public dataset (CC BY 4.0). The mural texture is third-party artwork supplied by the author; confirm usage rights and add a source credit before publishing.

## Pixel art

All sprites are original and are drawn in a single file, `tools/pixel-art.py`. Each sprite is written as rows of palette letters. Two scenes are built in layers: the Profile room and the DatarrX yard. The script writes `src/components/pixel/sprites.js`. Run `python3 tools/pixel-art.py` after any edit. It needs Pillow, and it reads `tools/datarrx-logo.png` for the framed logo.

- **Grid.** One art pixel equals one SVG unit. Sprites are drawn with `crispEdges`, always at a whole-number scale. Scenes choose the largest scale that fits their container, and the hens inside them use the same scale, so pixel size never mixes.
- **Palette.** The site's colours plus a muted red, yellow, wood, grass, sky and DatarrX maroon. Every sprite has a 1 px umber outline and is lit from the upper left.
- **The Profile room** (`Room.jsx`). Every object is a control:
  - the window switches between day and night over Bagan;
  - the screen cycles through BHSD, MyanNet and training views;
  - the lamp switches on and off;
  - the mug steams;
  - the shelf and manuscripts explain *pe-sa*;
  - the framed DatarrX logo opens datarrx.org.

  A caption under the scene announces each change.
- **The DatarrX yard** (`Yard.jsx`). The signpost opens datarrx.org. Knocking on the coop lets a second hen out.
- **Hens** (`Chicken.jsx`). One small hen in five breeds and four poses. They animate only while on screen, stand still under `prefers-reduced-motion`, and speak on hover, focus or tap.
- **Where they live.** The hero, the room, the yard, a golden egg in the Toolkit, and the colophon dusk.
