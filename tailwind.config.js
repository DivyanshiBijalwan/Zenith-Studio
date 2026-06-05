/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: { DEFAULT: '#08090A', elevated: '#0F1011', subtle: '#141517' },
        ink: {
          primary: 'rgb(247, 248, 248)',
          secondary: 'rgb(138, 143, 152)',
          tertiary: 'rgb(208, 214, 224)',
          inverse: 'rgb(8, 9, 10)',
        },
        accent: {
          DEFAULT: '#6E56CF',
          hover: '#7C66E0',
          soft: 'rgba(110, 86, 207, 0.12)',
        },
        line: {
          subtle: 'rgba(255,255,255,0.06)',
          DEFAULT: 'rgba(255,255,255,0.10)',
          strong: 'rgba(255,255,255,0.20)',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        display: ['clamp(2.75rem, 6vw, 5.5rem)', { lineHeight: '1', letterSpacing: '-0.04em' }],
        h1: ['clamp(2.25rem, 4vw, 3.75rem)', { lineHeight: '1.05', letterSpacing: '-0.03em' }],
        h2: ['clamp(1.75rem, 3vw, 2.75rem)', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
      },
      borderRadius: { card: '14px', pill: '9999px' },
      maxWidth: { container: '1200px' },
      transitionTimingFunction: { ui: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)' },
      keyframes: {
        marquee: { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
      },
      animation: { marquee: 'marquee 28s linear infinite' },
    },
  },
  plugins: [],
};