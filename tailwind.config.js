/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,ts}'
  ],
  darkMode: 'class',
  theme: {
    extend: {
      borderRadius: { '2xl': '1rem' },
      boxShadow: { soft: '0 10px 25px rgba(0,0,0,.35)' },
      colors: {
        bg: 'var(--color-bg)',
        surface: 'var(--color-surface)',
        border: 'var(--color-border)',
        text: 'var(--color-text)',
        muted: 'var(--color-muted)',
        primary: 'var(--color-primary)'
      },
      fontFamily: {
        ui: 'var(--font-ui)',
        head: 'var(--font-head)'
      }
    }
  },
  plugins: [],
}

