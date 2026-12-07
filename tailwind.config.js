/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        vault: {
          50:  '#e0fffe',
          100: '#b3fbfa',
          200: '#7ef7f6',
          300: '#3df2f0',
          400: '#00d4ff',
          500: '#00c4ee',
          600: '#009bca',
          700: '#0079a3',
          800: '#045f84',
          900: '#08506f',
        },
        ember: {
          50:  '#fff5ed',
          100: '#ffe8d3',
          200: '#ffcda5',
          300: '#ffaa6d',
          400: '#ff7c32',
          500: '#ff6b35',
          600: '#f04010',
          700: '#c72e0c',
          800: '#9e2512',
          900: '#7f2112',
        },
        shadow: {
          50:  '#f0f0f5',
          100: '#d8d8e8',
          200: '#b0b0cc',
          300: '#8080a8',
          400: '#585888',
          500: '#383860',
          600: '#202040',
          700: '#141428',
          800: '#0d0d14',
          900: '#0a0a0f',
          950: '#050508',
        },
        neon: {
          purple: '#8b5cf6',
          pink:   '#ec4899',
          green:  '#22c55e',
        },
      },
      fontFamily: {
        grotesk: ['"Space Grotesk"', 'sans-serif'],
        rajdhani: ['Rajdhani', 'sans-serif'],
      },
      animation: {
        'pulse-neon': 'pulse-neon 2s ease-in-out infinite',
        'grain':      'grain 0.5s steps(1) infinite',
        'glow-border':'glow-border 2s ease-in-out infinite alternate',
        'float':      'float 4s ease-in-out infinite',
        'scan':       'scan 2.5s ease-in-out infinite',
        'shimmer':    'shimmer 2s linear infinite',
      },
      keyframes: {
        'pulse-neon': {
          '0%, 100%': { textShadow: '0 0 8px #00d4ff, 0 0 24px #00d4ff' },
          '50%':       { textShadow: '0 0 2px #00d4ff, 0 0 8px #00d4ff' },
        },
        'grain': {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '10%':      { transform: 'translate(-2%, -3%)' },
          '20%':      { transform: 'translate(3%, 1%)' },
          '30%':      { transform: 'translate(-1%, 4%)' },
          '40%':      { transform: 'translate(2%, -2%)' },
          '50%':      { transform: 'translate(-3%, 3%)' },
          '60%':      { transform: 'translate(1%, -1%)' },
          '70%':      { transform: 'translate(-2%, 2%)' },
          '80%':      { transform: 'translate(3%, -3%)' },
          '90%':      { transform: 'translate(-1%, 1%)' },
        },
        'glow-border': {
          '0%':   { boxShadow: '0 0 4px #00d4ff, 0 0 8px #00d4ff' },
          '100%': { boxShadow: '0 0 12px #00d4ff, 0 0 32px #00d4ff, 0 0 48px #00d4ff44' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-12px)' },
        },
        'scan': {
          '0%':   { top: '0%' },
          '100%': { top: '100%' },
        },
        'shimmer': {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition:  '200% 0' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':  'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'mesh-gradient':   'radial-gradient(at 40% 20%, #00d4ff22 0px, transparent 50%), radial-gradient(at 80% 0%, #8b5cf622 0px, transparent 50%), radial-gradient(at 0% 50%, #ff6b3522 0px, transparent 50%)',
      },
    },
  },
  plugins: [],
}
