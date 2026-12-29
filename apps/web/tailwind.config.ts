import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        /* ============================================
           FEMININE LIGHT COACHING COLOR SYSTEM
           Soft Pink & Rose Tones
           ============================================ */
        heading: {
          DEFAULT: '#8B4A5E',  /* Soft Rose */
        },
        body: {
          DEFAULT: '#6B5A5A',  /* Warm Rose Brown */
        },
        muted: {
          DEFAULT: '#A88B8B', /* Dusty Rose */
        },
        /* Legacy support */
        primary: {
          purple: '#8B4A5E',
          lavender: '#C4A0B8',
          light: '#FFF5F5',
          rose: '#F5E0E0',
          blush: '#FAF0F0',
          pink: '#F5E0E0',
          'soft-pink': '#F5E0E0',
          'dusty-rose': '#A88B8B',
          mauve: '#6B5A5A',
          plum: '#8B4A5E',
        },
        accent: {
          lavender: '#C4A0B8',
          'lavender-light': '#E8C4CC',
          'lavender-dark': '#8B4A5E',
          purple: '#8B4A5E',
          'purple-light': '#A85A70',
          'purple-dark': '#8B4A5E',
          rose: '#C47A8F',
          'rose-light': '#E8C4CC',
          'rose-dark': '#8B4A5E',
          blush: '#F5E0E0',
          'blush-light': '#FAF0F0',
          gold: '#D4AF37',
          'gold-light': '#E5C158',
        },
        background: {
          pearl: '#FFF5F5',
          'soft-pink': '#FFF5F5',
          cream: '#FFF5F5',
          'blush-veil': '#FFF5F5',
        },
        card: {
          DEFAULT: '#FFFFFF',
        },
        border: {
          soft: '#F5E0E0',
          DEFAULT: '#F5E0E0',
        },
        cta: {
          primary: '#C47A8F',
          hover: '#D4969F',
          soft: '#F5E0E0',
        },
        /* Extended palette */
        accentGold: '#D4AF37',
        accentRose: '#C47A8F',
      },
      fontFamily: {
        heading: ['Playfair Display', 'serif'],
        body: ['Open Sans', 'sans-serif'],
        cursive: ['Great Vibes', 'cursive'],
      },
      spacing: {
        '128': '32rem',
        '144': '36rem',
      },
      borderRadius: {
        '12': '12px',
      },
      boxShadow: {
        'premium': '0 4px 20px rgba(139, 74, 94, 0.08)',
        'premium-hover': '0 8px 30px rgba(139, 74, 94, 0.12)',
        'gold': '0 4px 20px rgba(212, 175, 55, 0.3)',
        'rose': '0 4px 20px rgba(196, 122, 143, 0.25)',
        'gold-glow': '0 0 40px rgba(212, 175, 55, 0.2)',
        'rose-glow': '0 0 40px rgba(196, 122, 143, 0.2)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'float': 'float 3s ease-in-out infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
