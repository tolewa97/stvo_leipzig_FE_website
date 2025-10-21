/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      borderRadius: { '2xl': '1rem' },
      boxShadow: { soft: '0 10px 25px rgba(0,0,0,.35)' },
      colors: {
        // Alpha-fähige Farben aus CSS-Variablen
        bgc:      'rgb(var(--color-bg) / <alpha-value>)',
        surface:  'rgb(var(--color-surface) / <alpha-value>)',
        borderc:  'rgb(var(--color-border) / <alpha-value>)',
        textc:    'rgb(var(--color-text) / <alpha-value>)',
        mutedc:   'rgb(var(--color-muted) / <alpha-value>)',
        primaryc: 'rgb(var(--color-primary) / <alpha-value>)',
        primaryContrast: 'rgb(var(--color-primary-contrast) / <alpha-value>)',
      },
      fontFamily: {
        ui: 'var(--font-ui)',
        head: 'var(--font-head)'
      }
    }
  },
  plugins: [],
}

