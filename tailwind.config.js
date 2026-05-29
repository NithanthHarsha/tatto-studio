/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#faf6e8',
          100: '#f3e8c5',
          200: '#e7cf8a',
          300: '#dbae53',
          400: '#d1932c',
          500: '#b47621',
          600: '#945a1a',
          700: '#754316',
          800: '#5d3516',
          900: '#4d2c16',
          950: '#2b1409',
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'serif'],
        sans: ['Outfit', 'sans-serif'],
      },
      animation: {
        'fade-up': 'fadeUp 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'fade-in': 'fadeIn 1s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'pulse-glow': 'pulseGlow 2s infinite ease-in-out',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.3', boxShadow: '0 0 15px rgba(212,175,55,0.2)' },
          '50%': { opacity: '0.6', boxShadow: '0 0 30px rgba(212,175,55,0.5)' },
        }
      }
    },
  },
  plugins: [],
}
