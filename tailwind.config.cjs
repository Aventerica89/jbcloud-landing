/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Outfit', 'sans-serif'],
        mono: ['IBM Plex Mono', 'monospace'],
      },
      colors: {
        ink: {
          950: '#06080d',
          900: '#0a0e17',
          850: '#0e1320',
          800: '#131a2b',
          700: '#1c2640',
          600: '#283556',
        },
        ember: {
          DEFAULT: '#f97316',
          light: '#fb923c',
          dim: '#c2410c',
          glow: 'rgba(249, 115, 22, 0.15)',
        },
      },
      keyframes: {
        'star-drift': {
          '0%, 100%': { transform: 'translateY(0) translateX(0)' },
          '50%': { transform: 'translateY(-20px) translateX(10px)' },
        },
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(32px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'glow-pulse': {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' },
        },
        'grid-scan': {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
        'count-up': {
          from: { opacity: '0', transform: 'translateY(12px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'shimmer': {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      animation: {
        'star-drift': 'star-drift 25s ease-in-out infinite',
        'fade-up': 'fade-up 0.8s ease-out both',
        'glow-pulse': 'glow-pulse 4s ease-in-out infinite',
        'grid-scan': 'grid-scan 8s linear infinite',
        'count-up': 'count-up 0.6s ease-out both',
        'shimmer': 'shimmer 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
