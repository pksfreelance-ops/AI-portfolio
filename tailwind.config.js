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
        background: {
          dark: '#050510',
          light: '#F7F9F4',
        },
        primary: {
          DEFAULT: '#059669',
          light: '#10B981',
          dark: '#047857',
        },
        secondary: {
          DEFAULT: '#0D9488',
          light: '#14B8A6',
          dark: '#0F766E',
        },
        accent: {
          emerald: '#10B981',
          forest: '#0F2419',
          teal: '#0D9488',
          sage: '#D1FAE5',
          blue: '#3B82F6',
          purple: '#7C3AED',
          cyan: '#06B6D4',
        },
        card: {
          dark: 'rgba(15, 15, 30, 0.65)',
          light: 'rgba(250, 251, 247, 0.85)',
        }
      },
      fontFamily: {
        display: ['Space Grotesk', 'Outfit', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'neon-gradient': 'linear-gradient(135deg, #047857 0%, #059669 50%, #0D9488 100%)',
        'purple-cyan': 'linear-gradient(135deg, #059669 0%, #0D9488 100%)',
      },
      boxShadow: {
        'glow-primary': '0 0 35px -5px rgba(5, 150, 105, 0.35)',
        'glow-secondary': '0 0 35px -5px rgba(13, 148, 136, 0.35)',
        'glow-neon': '0 0 40px rgba(5, 150, 105, 0.25), 0 0 20px rgba(16, 185, 129, 0.2)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-15px)' },
        }
      }
    },
  },
  plugins: [],
}
