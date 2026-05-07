import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'neon-cyan': '#00FFFF',
        'neon-blue': '#0080FF',
        'neon-purple': '#8B00FF',
        'neon-green': '#00FF7F',
        'neon-red': '#FF0040',
        'neon-yellow': '#FFD700',
        'space-dark': '#080B14',
        'space-mid': '#0F1729',
        'space-light': '#1A2744',
        'space-border': '#1E3A5F',
      },
      fontFamily: {
        orbitron: ['Orbitron', 'sans-serif'],
        rajdhani: ['Rajdhani', 'sans-serif'],
      },
      keyframes: {
        'glow-pulse': {
          '0%, 100%': { boxShadow: '0 0 5px #00FFFF, 0 0 10px #00FFFF, 0 0 15px #00FFFF' },
          '50%': { boxShadow: '0 0 15px #00FFFF, 0 0 30px #00FFFF, 0 0 45px #00FFFF' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        'shake-screen': {
          '0%, 100%': { transform: 'translateX(0) translateY(0)' },
          '15%': { transform: 'translateX(-12px) translateY(-4px)' },
          '30%': { transform: 'translateX(12px) translateY(4px)' },
          '45%': { transform: 'translateX(-8px) translateY(-2px)' },
          '60%': { transform: 'translateX(8px) translateY(2px)' },
          '75%': { transform: 'translateX(-4px) translateY(-1px)' },
          '90%': { transform: 'translateX(4px) translateY(1px)' },
        },
        'score-float': {
          '0%': { transform: 'translateY(0) scale(1)', opacity: '1' },
          '60%': { transform: 'translateY(-60px) scale(1.3)', opacity: '1' },
          '100%': { transform: 'translateY(-120px) scale(0.8)', opacity: '0' },
        },
        'twinkle': {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.2', transform: 'scale(0.8)' },
        },
        'robot-walk': {
          '0%, 100%': { transform: 'translateY(0px) rotate(-1deg)' },
          '50%': { transform: 'translateY(-4px) rotate(1deg)' },
        },
        'timer-urgency': {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.1)' },
        },
        'combo-burst': {
          '0%': { transform: 'scale(0.5)', opacity: '0' },
          '50%': { transform: 'scale(1.4)', opacity: '1' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        'power-glow': {
          '0%, 100%': { boxShadow: '0 0 8px currentColor' },
          '50%': { boxShadow: '0 0 25px currentColor, 0 0 40px currentColor' },
        },
      },
      animation: {
        'glow-pulse': 'glow-pulse 2s ease-in-out infinite',
        'float': 'float 3s ease-in-out infinite',
        'shake-screen': 'shake-screen 0.6s ease-in-out',
        'score-float': 'score-float 2s ease-out forwards',
        'twinkle': 'twinkle 3s ease-in-out infinite',
        'robot-walk': 'robot-walk 0.5s ease-in-out infinite',
        'timer-urgency': 'timer-urgency 0.4s ease-in-out infinite',
        'combo-burst': 'combo-burst 0.4s ease-out',
        'power-glow': 'power-glow 1.5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}

export default config
