/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#141210',
        espresso: '#2A2320',
        ivory: '#FBF8F2',
        cream: '#F3ECE0',
        paper: '#FFFFFF',
        gold: {
          deep: '#7C5E22',
          DEFAULT: '#A9822F',
          light: '#D8B45E',
          pale: '#EBD9A8',
        },
        royal: '#123A6B',
        mut: '#6E655B',
        hairline: 'rgba(20,18,16,.11)',
      },
      fontFamily: {
        serif: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      transitionTimingFunction: {
        // weighted, expensive-feeling easing — slow to leave, settles softly
        luxe: 'cubic-bezier(.22,1,.36,1)',
      },
      boxShadow: {
        card: '0 36px 80px -34px rgba(20,18,16,.4)',
        lift: '0 20px 40px -24px rgba(20,18,16,.35)',
        // layered, soft — reads as depth, not a drop shadow
        luxe: '0 1px 2px rgba(20,18,16,.05), 0 10px 24px -10px rgba(20,18,16,.18)',
        'luxe-lg': '0 2px 6px rgba(20,18,16,.06), 0 44px 90px -44px rgba(20,18,16,.5)',
        'gold-glow': '0 0 0 1px rgba(169,130,47,.35), 0 22px 48px -24px rgba(169,130,47,.5)',
      },
      keyframes: {
        marquee: {
          to: { transform: 'translateX(-50%)' },
        },
        pulseDot: {
          '0%': { boxShadow: '0 0 0 0 rgba(169,130,47,.5)' },
          '70%': { boxShadow: '0 0 0 7px rgba(169,130,47,0)' },
          '100%': { boxShadow: '0 0 0 0 rgba(169,130,47,0)' },
        },
        sheen: {
          '0%': { transform: 'translateX(-120%) skewX(-20deg)' },
          '100%': { transform: 'translateX(320%) skewX(-20deg)' },
        },
        dropIn: {
          from: { opacity: '0', transform: 'translateY(-10px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        marquee: 'marquee 30s linear infinite',
        pulseDot: 'pulseDot 2s infinite',
        dropIn: 'dropIn .45s cubic-bezier(.22,1,.36,1) both',
        fadeUp: 'fadeUp .6s cubic-bezier(.22,1,.36,1) both',
      },
    },
  },
  plugins: [],
}
