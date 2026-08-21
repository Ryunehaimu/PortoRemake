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
        yorha: {
          bg: '#0f1115',
          card: '#161922',
          surface: '#1c202c',
          border: '#2a3142',
          muted: '#8b9bb4',
          text: '#d8e2ec',
          gold: '#c5a059',
          goldLight: '#e4c382',
          sand: '#dad4bb',
          sandDark: '#4e4b42',
          accent: '#00f0ff',
          neon: '#00ffc2',
          danger: '#ff3366',
          pod: '#e2dec9',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        tech: ['Rajdhani', 'sans-serif'],
        display: ['Orbitron', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'pulse-glow': 'pulseGlow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 4s ease-in-out infinite',
        'scan': 'scan 6s linear infinite',
        'glitch': 'glitch 1s linear infinite',
        'marquee': 'marquee 30s linear infinite',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { opacity: '0.9', filter: 'drop-shadow(0 0 15px rgba(0, 240, 255, 0.6))' },
          '50%': { opacity: '0.4', filter: 'drop-shadow(0 0 5px rgba(0, 240, 255, 0.2))' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(1000%)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        }
      },
      boxShadow: {
        'yorha': '0 0 25px rgba(197, 160, 89, 0.15)',
        'cyan-glow': '0 0 25px rgba(0, 240, 255, 0.25)',
        'neon-glow': '0 0 30px rgba(0, 255, 194, 0.3)',
      }
    },
  },
  plugins: [],
}
