/** @type {import('tailwindcss').Config} */
/*
 * Design tokens — "Golden Hour over Bagan"
 *   umber        deep warm brown-black surfaces (lacquer ground)
 *   gold         aged antique gold — the principal accent, never metallic
 *   ochre        warm ochre, secondary warm accent
 *   sienna       burnt sienna / reddish-brown linework; accent on light surfaces
 *   crimson      muted crimson, used sparingly
 *   ivory / parchment / sandstone  light surfaces (manuscript, temple brick in sun)
 */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        umber: { DEFAULT: '#140d08', 2: '#1d140d', 3: '#281c13', line: '#4a2c1b' },
        char: { DEFAULT: '#2a221b', soft: '#5e4837' },
        gold: { DEFAULT: '#c49a4a', soft: '#dcbb73', deep: '#8d6a2a' },
        ochre: { DEFAULT: '#c27f35' },
        sienna: { DEFAULT: '#94461f', deep: '#6b2e17', light: '#b8693d' },
        crimson: { DEFAULT: '#8f2d22' },
        ivory: { DEFAULT: '#f2e8d2' },
        parchment: { DEFAULT: '#e9dbbb' },
        sandstone: { DEFAULT: '#d5bd93', deep: '#b39a72' },
        mute: { DEFAULT: '#a8977c', dark: '#75654f' },
      },
      fontFamily: {
        display: ['Anybody', '"Noto Sans Myanmar"', 'Arial Narrow', 'sans-serif'],
        serif: ['Newsreader', 'Georgia', 'serif'],
        sans: ['Archivo', '"Noto Sans Myanmar"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', '"Noto Sans Myanmar"', 'ui-monospace', 'monospace'],
        my: ['"Noto Sans Myanmar"', 'sans-serif'],
        myserif: ['"Noto Sans Myanmar"', 'sans-serif'],
      },
      letterSpacing: { label: '0.16em' },
      maxWidth: { page: '1440px' },
      transitionTimingFunction: {
        leaf: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
}
