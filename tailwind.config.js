/** @type {import('tailwindcss').Config} */
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // theme-aware tokens (values defined in src/index.css for light and dark)
        ink: token('ink'),
        surface: token('surface'),
        soft: token('soft'),
        line: token('line'),
        // brand colors (fixed)
        navy: { DEFAULT: '#0B2D5B', 900: '#08224a', 800: '#0B2D5B', 700: '#123a72' },
        teal: { DEFAULT: '#00A3B5', 600: '#0093B4', 500: '#00A3B5', 400: '#27b9c9', 100: '#d8f1f5' },
        silver: '#AEB8C4',
        sky: { 50: '#eef4fc', 100: '#e3edf9' },
      },
      fontFamily: {
        sans: ['Inter', '"DIN Next Arabic"', 'Tajawal', 'system-ui', 'sans-serif'],
        arabic: ['"DIN Next Arabic"', 'Tajawal', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 6px 24px rgba(11,45,91,0.10)',
        soft: '0 2px 10px rgba(11,45,91,0.08)',
      },
      keyframes: {
        blink: { '0%, 49%': { opacity: '1' }, '50%, 100%': { opacity: '0' } },
        progress: { '0%': { width: '0%' }, '100%': { width: '100%' } },
      },
      animation: {
        blink: 'blink 1s step-end infinite',
      },
    },
  },
  plugins: [],
};
