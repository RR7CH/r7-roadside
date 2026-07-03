/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'rs-black': '#0a0a0a',
        'rs-dark': '#111111',
        'rs-red': '#c41e1e',
        'rs-red-light': '#e03030',
        'rs-gold': '#c9a84c',
        'rs-gold-light': '#ddb868',
        'rs-white': '#f5f5f5',
        'rs-gray': '#888888',
      },
      fontFamily: {
        'heading': ['"Racing Sans One"', 'sans-serif'],
        'body': ['"Space Grotesk"', 'sans-serif'],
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
