/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Vazirmatn', 'system-ui', 'Segoe UI', 'Tahoma', 'sans-serif'],
      },
      colors: {
        paper: '#f7f4ec',
        ink: '#1d2a2b',
        lab: {
          50: '#eefaf6',
          100: '#d4f2e8',
          200: '#a9e5d3',
          300: '#74d0b8',
          400: '#43b49a',
          500: '#2b9983',
          600: '#1f7b6b',
          700: '#1c6156',
          800: '#1a4e46',
          900: '#16403b',
        },
        clay: {
          400: '#d98b5f',
          500: '#c56f42',
          600: '#a55634',
        },
      },
      keyframes: {
        drift: {
          '0%,100%': { transform: 'translate3d(0,0,0) rotate(0deg)' },
          '50%': { transform: 'translate3d(3px,-4px,0) rotate(2deg)' },
        },
        pulseSoft: {
          '0%,100%': { opacity: 0.55, transform: 'scale(1)' },
          '50%': { opacity: 1, transform: 'scale(1.06)' },
        },
        flow: {
          '0%': { strokeDashoffset: '120' },
          '100%': { strokeDashoffset: '0' },
        },
      },
      animation: {
        drift: 'drift 7s ease-in-out infinite',
        pulseSoft: 'pulseSoft 3.4s ease-in-out infinite',
        flow: 'flow 3s linear infinite',
      },
    },
  },
  plugins: [],
}
