/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        base: '#12161C',
        surface: '#181D25',
        surface2: '#1E252F',
        border: '#2A3341',
        text: '#EAEDF2',
        muted: '#8A94A6',
        faint: '#5B6472',
        tier1: '#3ECF8E',
        tier1dim: '#1F5C3F',
        tier2: '#E8A33D',
        tier2dim: '#5C4319',
        tier3: '#5B6472',
        trackA: '#5B9FE8',
        trackD: '#C77DE8',
        danger: '#E85D5D',
      },
      fontFamily: {
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
        sans: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
