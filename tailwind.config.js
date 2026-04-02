import colors from 'tailwindcss/colors'

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        syne: ['"Space Grotesk"', 'sans-serif'], // display
        dm:   ['"Manrope"', 'sans-serif'],      // body
      },
      colors: {
        bg:      '#080c14',
        bg2:     '#0d1220',
        bg3:     '#111827',
        paper:   '#F9F7F7',
        mist:    '#DBE2EF',
        blue:    {
          ...colors.blue,
          DEFAULT: '#3F72AF',
        },
        navy:    '#112D4E',
        violet:  {
          ...colors.violet,
          DEFAULT: '#8b5cf6',
        },
        cyan:    {
          ...colors.cyan,
          DEFAULT: '#06b6d4',
        },
        gold:    '#f59e0b',
        emerald: {
          ...colors.emerald,
          DEFAULT: '#10b981',
        },
        crimson: '#ef4444',
      },
      animation: {
        'pulse-dot':  'pulse-dot 2s ease-in-out infinite',
        'float':      'float 4s ease-in-out infinite',
        'float-slow': 'float 6s ease-in-out infinite',
        'ticker':     'ticker 30s linear infinite',
        'fill-bar':   'fill-bar 1.5s ease forwards',
        'glow-pulse': 'glow-pulse 3s ease-in-out infinite',
      },
      keyframes: {
        'pulse-dot': {
          '0%, 100%': { transform: 'scale(1)', opacity: '1' },
          '50%':      { transform: 'scale(1.5)', opacity: '0.6' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%':      { transform: 'translateY(-12px)' },
        },
        ticker: {
          from: { transform: 'translateX(0)' },
          to:   { transform: 'translateX(-50%)' },
        },
        'fill-bar': {
          from: { width: '0%' },
        },
        'glow-pulse': {
          '0%, 100%': { opacity: '0.6' },
          '50%':      { opacity: '1' },
        },
      },
      boxShadow: {
        'blue-glow':   '0 0 40px rgba(63,114,175,0.35)',
        'violet-glow': '0 0 40px rgba(139,92,246,0.4)',
        'cyan-glow':   '0 0 40px rgba(6,182,212,0.4)',
        'dashboard':   '0 40px 100px rgba(17,45,78,0.18), 0 0 60px rgba(63,114,175,0.12)',
      },
    },
  },
  plugins: [],
}
