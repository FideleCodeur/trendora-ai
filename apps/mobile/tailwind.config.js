/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'deep-navy': '#0B1120',
        'violet-electric': '#7C3AED',
        'violet-light': '#9B5AF7',
        amber: '#F59E0B',
        'slate-gray': '#94A3B8',
      },
    },
  },
  plugins: [],
};