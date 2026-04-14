/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: '#0a0a12',
        bg2: '#111120',
        bg3: '#181830',
        textMain: '#f0f0f8',
        textMuted: '#a0a0c0',
        glass: 'rgba(255,255,255,0.05)',
        glassBorder: 'rgba(255,255,255,0.10)',
        alpha: '#ff6b35',
        alphaDark: '#e85520',
        fresh: '#00b894',
        freshDark: '#00a381',
        green: '#6c5ce7',
        greenDark: '#5a4bd1',
        royal: '#fdcb6e',
        royalDark: '#e6b84e',
        max: '#e17055',
        maxDark: '#c96040',
      },
      fontFamily: {
        head: ['"Playfair Display"', 'serif'],
        body: ['"DM Sans"', 'sans-serif'],
      },
      animation: {
        'spin-slow': 'spin 1s linear infinite',
        'pulse-glow': 'pulseGlow 2s infinite',
        'bounce-slow': 'bounceSlow 2s infinite',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(0,184,148,0.6)' },
          '50%': { boxShadow: '0 0 0 8px rgba(0,184,148,0)' },
        },
        bounceSlow: {
          '0%, 100%': { transform: 'translateX(-50%) translateY(0)' },
          '50%': { transform: 'translateX(-50%) translateY(8px)' },
        }
      }
    },
  },
  plugins: [],
}