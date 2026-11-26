/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    // Square corners everywhere; only radio dots and the day marker are round.
    borderRadius: { none: '0', DEFAULT: '0', full: '9999px' },
    extend: {
      colors: {
        bg: 'rgb(var(--bg) / <alpha-value>)',
        ink: 'rgb(var(--ink) / <alpha-value>)',
        soft: 'rgb(var(--soft) / <alpha-value>)',
        line: 'rgb(var(--line) / <alpha-value>)',
        act: 'rgb(var(--act) / <alpha-value>)',
        actink: 'rgb(var(--actink) / <alpha-value>)',
        night: '#2B0A12',
        maroon: '#6E1A31',
        yellow: '#F8CD4B',
        blue: '#1A00B0',
      },
      fontFamily: {
        sans: ['Manrope', 'system-ui', 'sans-serif'],
        display: ['var(--head)', 'system-ui', 'sans-serif'],
        logo: ['Outfit', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
