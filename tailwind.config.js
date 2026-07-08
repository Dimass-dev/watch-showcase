/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: '#090A0D',
          900: '#0D0F14',
          800: '#14171F',
          700: '#1E222D',
        },
        steel: {
          DEFAULT: '#C9CED6',
          muted: '#8B93A1',
          bright: '#E6EAF0',
        },
        champagne: {
          DEFAULT: '#C8A96A',
          soft: '#DFC690',
          deep: '#8E733E',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Manrope"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        horology: '0.28em',
      },
    },
  },
  plugins: [],
};
