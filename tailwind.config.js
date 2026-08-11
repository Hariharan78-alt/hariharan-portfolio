/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#e8edf5',
          100: '#c5d0e3',
          200: '#97a8c8',
          300: '#6478a3',
          400: '#3d527e',
          500: '#283c63',
          600: '#1c2c4a',
          700: '#152039',
          800: '#0e1628',
          900: '#080d1a',
          950: '#04070f',
        },
        steel: {
          50: '#f2f4f7',
          100: '#e0e4ea',
          200: '#c2c8d4',
          300: '#9aa3b5',
          400: '#6b7589',
          500: '#4a5468',
          600: '#363f50',
          700: '#272e3c',
          800: '#1a1f2a',
          900: '#0f131b',
        },
        accent: {
          red: '#d12424',
          'red-bright': '#ff3838',
          'red-dim': '#8a1818',
          blue: '#2563eb',
          'blue-bright': '#3b82f6',
          'blue-dim': '#1e3a8a',
        },
      },
      fontFamily: {
        display: ['"Rajdhani"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      animation: {
        'spin-slow': 'spin 20s linear infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'scan': 'scan 3s linear infinite',
        'flicker': 'flicker 4s linear infinite',
      },
      keyframes: {
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
        flicker: {
          '0%, 100%': { opacity: '1' },
          '45%': { opacity: '1' },
          '50%': { opacity: '0.6' },
          '55%': { opacity: '1' },
        },
      },
      backgroundImage: {
        'grid-navy': 'linear-gradient(rgba(40,60,99,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(40,60,99,0.07) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
};
