/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'rs-black': '#0D0E10',
        'rs-dark': '#16181D',
        'rs-red': '#D91B24',
        'rs-red-light': '#B91720',
        'rs-gold': '#FACC15',
        'rs-gold-light': '#FDE272',
        'rs-white': '#F4F5F7',
        'rs-gray': '#8E959E',
      },
      fontFamily: {
        'heading': ['"Barlow Condensed"', 'sans-serif'],
        'body': ['"Inter"', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'flash': 'flash 2s ease-in-out infinite',
      },
      keyframes: {
        flash: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        }
      }
    },
  },
  plugins: [],
}
