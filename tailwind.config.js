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
        arena: {
          bg: '#080B11',
          surface: '#0E131F',
          card: '#141B2D',
          hover: '#1B243B',
          border: '#1E293B',
          borderLight: '#334155',
          gold: '#F59E0B',
          silver: '#94A3B8',
          bronze: '#B45309',
          neonCyan: '#06B6D4',
          neonGreen: '#10B981',
          neonPurple: '#8B5CF6',
          neonPink: '#EC4899',
          neonOrange: '#F97316',
        },
        dev: '#3B82F6',
        prithi: '#EC4899',
        saggy: '#10B981',
        sd: '#8B5CF6',
      },
      boxShadow: {
        'glow-cyan': '0 0 20px -5px rgba(6, 182, 212, 0.35)',
        'glow-green': '0 0 20px -5px rgba(16, 185, 129, 0.35)',
        'glow-purple': '0 0 20px -5px rgba(139, 92, 246, 0.35)',
        'glow-gold': '0 0 25px -5px rgba(245, 158, 11, 0.4)',
        'card-glow': '0 4px 20px -2px rgba(0, 0, 0, 0.5), inset 0 1px 0 0 rgba(255, 255, 255, 0.05)',
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 4s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        }
      }
    },
  },
  plugins: [],
}
