/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#FAF7F2',
        ink: {
          DEFAULT: '#14151A',
          900: '#14151A',
          800: '#1C1E24',
          700: '#282B33',
          600: '#3A3E48',
          500: '#585D68',
          100:'#E5E7EB'
        },
        signal: {
          DEFAULT: '#5B4CF5',
          50: '#EFEDFE',
          100: '#DDD8FD',
          200: '#BBB1FB',
          300: '#988BF9',
          400: '#7A6CF7',
          500: '#5B4CF5',
          600: '#3A29E8',
          700: '#2C1FB5',
          800: '#211783',
          900: '#150F52',
        },
        ember: {
          DEFAULT: '#FF5A36',
          100: '#FFE2D8',
          400: '#FF7A54',
          500: '#FF5A36',
          600: '#E4431F',
        },
        tide: {
          DEFAULT: '#4C6EF5',
          100: '#DCE4FD',
          400: '#6C89F8',
          500: '#4C6EF5',
          600: '#3452D9',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'ui-serif', 'Georgia', 'serif'],
        body: ['"Inter"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(20,21,26,0.04), 0 8px 24px -12px rgba(20,21,26,0.10)',
        'card-dark': '0 1px 2px rgba(0,0,0,0.3), 0 8px 24px -12px rgba(0,0,0,0.5)',
        pop: '0 12px 32px -8px rgba(91,76,245,0.35)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'scale-pop': {
          '0%': { transform: 'scale(1)' },
          '40%': { transform: 'scale(1.35)' },
          '100%': { transform: 'scale(1)' },
        },
        'slide-in-left': {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.45s cubic-bezier(0.16, 1, 0.3, 1) both',
        'fade-in': 'fade-in 0.3s ease-out both',
        'scale-pop': 'scale-pop 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)',
        'slide-in-left': 'slide-in-left 0.3s cubic-bezier(0.16, 1, 0.3, 1) both',
      },
    },
  },
  plugins: [],
}
