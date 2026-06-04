import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#FAFAF5',           // ivory white
          secondary: '#F5EDE6',         // warm cream
          card: '#FFFFFF',
          // ── Màu chủ đạo: Đỏ cờ VN → Burgundy ──
          accent: '#9B1B3A',            // Imperial Burgundy
          'accent-dark': '#7A1530',
          'accent-light': '#FDF0F4',
          // ── Màu phụ: Vàng cờ VN → Antique Gold ──
          gold: '#C8960C',              // Antique Gold
          'gold-light': '#FBF4DC',
          'gold-dark': '#9A7008',
          // ── Utilities ──
          success: '#10B981',
          zalo: '#0068FF',
          border: '#E8D5B0',            // warm gold-beige border
          'text-primary': '#1A0810',    // near-black with burgundy warmth
          'text-secondary': '#6B5055',  // warm mid-tone gray
          'text-tertiary': '#4A3235',
        },
      },
      fontFamily: {
        inter: ['var(--font-inter)', 'sans-serif'],
        'be-vietnam': ['var(--font-be-vietnam)', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-out',
        'fade-in-up': 'fadeInUp 0.6s ease-out both',
        'fade-in-down': 'fadeInDown 0.6s ease-out both',
        'pulse-slow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'count-up': 'countUp 2s ease-out',
        'float': 'float 6s ease-in-out infinite',
        'marquee': 'marquee 30s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInDown: {
          '0%': { opacity: '0', transform: 'translateY(-20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        countUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      boxShadow: {
        // Burgundy-tinted shadows
        'glow-accent':    '0 0 20px rgba(155,27,58,0.35)',
        'glow-accent-lg': '0 0 40px rgba(155,27,58,0.20)',
        'glow-gold':      '0 0 20px rgba(200,150,12,0.40)',
        'card':           '0 1px 3px rgba(155,27,58,0.06), 0 1px 2px rgba(0,0,0,0.04)',
        'card-hover':     '0 8px 24px rgba(155,27,58,0.12)',
        'elevation-1':    '0 2px 8px rgba(155,27,58,0.08)',
        'elevation-2':    '0 4px 16px rgba(155,27,58,0.10)',
        'elevation-3':    '0 12px 40px rgba(155,27,58,0.15)',
      },
      zIndex: {
        100: '100',
        200: '200',
      },
    },
  },
  plugins: [],
};

export default config;
