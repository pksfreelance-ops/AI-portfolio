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
          light: '#f8fafc',
        },
        primary: {
          DEFAULT: '#7C3AED',
          light: '#8B5CF6',
          dark: '#6D28D9',
        },
        secondary: {
          DEFAULT: '#22D3EE',
          light: '#38BDF8',
          dark: '#06B6D4',
        },
        accent: {
          blue: '#3B82F6',
          purple: '#A855F7',
          pink: '#EC4899',
          cyan: '#06B6D4',
        },
        card: {
          dark: 'rgba(15, 15, 30, 0.65)',
          light: 'rgba(255, 255, 255, 0.85)',
        }
      },
      fontFamily: {
        display: ['Space Grotesk', 'Outfit', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'neon-gradient': 'linear-gradient(135deg, #7C3AED 0%, #3B82F6 50%, #22D3EE 100%)',
        'purple-cyan': 'linear-gradient(135deg, #8B5CF6 0%, #06B6D4 100%)',
      },
      boxShadow: {
        'glow-primary': '0 0 35px -5px rgba(124, 58, 237, 0.5)',
        'glow-secondary': '0 0 35px -5px rgba(34, 211, 238, 0.5)',
        'glow-neon': '0 0 40px rgba(124, 58, 237, 0.35), 0 0 20px rgba(34, 211, 238, 0.25)',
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
