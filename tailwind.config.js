/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: '#09090B',
        surface: {
          DEFAULT: 'rgba(255, 255, 255, 0.015)',
          subtle: '#101013',
          card: 'rgba(255, 255, 255, 0.015)',
          border: '#232329',
          hover: '#2E2E35',
        },
        primary: {
          DEFAULT: '#F4F4F5',
          glow: '#F4F4F5',
        },
        accent: {
          DEFAULT: '#8B7CF6',
          violet: '#8B7CF6',
          lavender: '#B8ADFF',
        }
      },
      fontFamily: {
        display: ['Syne', 'Space Grotesk', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
