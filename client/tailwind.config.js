/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // NEBCO-inspired dark mint theme
        bg: {
          deep: '#050A09',
          glow: '#0B1F1A',
        },
        surface: {
          DEFAULT: '#0E1614',
          active: '#0F2A24',
        },
        border: '#1C3A32',
        accent: {
          DEFAULT: '#1FD1A5',
          bright: '#4FE8C2',
          deep: '#0E8F73',
        },
        text: {
          primary: '#F2F7F5',
          muted: '#8FA39D',
        },
        nav: '#F5F5F5',
        // Semantic aliases
        primary: '#1FD1A5',
        'primary-bright': '#4FE8C2',
        'primary-deep': '#0E8F73',
        'surface-default': '#0E1614',
        'surface-active': '#0F2A24',
        'border-default': '#1C3A32',
        'text-primary': '#F2F7F5',
        'text-muted': '#8FA39D',
      },
      backgroundImage: {
        'radial-glow': 'radial-gradient(ellipse at 50% 35%, #0B1F1A 0%, #050A09 70%)',
        'radial-glow-subtle': 'radial-gradient(ellipse at 50% 40%, rgba(31, 209, 165, 0.15) 0%, transparent 70%)',
        'gradient-accent': 'linear-gradient(135deg, #1FD1A5 0%, #0E8F73 100%)',
        'gradient-accent-hover': 'linear-gradient(135deg, #4FE8C2 0%, #1FD1A5 100%)',
        'gradient-surface': 'linear-gradient(180deg, #0F2A24 0%, #0E1614 100%)',
        'gradient-card': 'linear-gradient(145deg, #0E1614 0%, #0F2A24 100%)',
      },
      backdropBlur: {
        glass: '16px',
        'glass-strong': '24px',
      },
      boxShadow: {
        glow: '0 0 24px rgba(31, 209, 165, 0.45)',
        'glow-strong': '0 0 48px rgba(31, 209, 165, 0.6), 0 8px 32px rgba(31, 209, 165, 0.3)',
        'glow-subtle': '0 0 16px rgba(31, 209, 165, 0.25)',
        'card': '0 4px 24px rgba(0, 0, 0, 0.4), 0 1px 4px rgba(0, 0, 0, 0.3)',
        'card-hover': '0 12px 40px rgba(0, 0, 0, 0.5), 0 4px 16px rgba(31, 209, 165, 0.15)',
        'card-active': '0 0 24px rgba(31, 209, 165, 0.45), 0 4px 24px rgba(0, 0, 0, 0.4)',
        'inner-glow': 'inset 0 1px 0 rgba(31, 209, 165, 0.1)',
      },
      borderRadius: {
        DEFAULT: '8px',
        card: '12px',
        'card-sm': '8px',
      },
      transitionDuration: {
        'ui-fast': '120ms',
        'ui-normal': '180ms',
        'ui-slow': '250ms',
        'ui-spring': '350ms',
      },
      transitionTimingFunction: {
        'ease-out': 'cubic-bezier(0.23, 1, 0.32, 1)',
        'ease-spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        'ease-quick': 'cubic-bezier(0.23, 1, 0.32, 1)',
      },
      animation: {
        'fade-in': 'fadeIn 180ms cubic-bezier(0.23, 1, 0.32, 1)',
        'slide-up': 'slideUp 250ms cubic-bezier(0.23, 1, 0.32, 1)',
        'slide-down': 'slideDown 250ms cubic-bezier(0.23, 1, 0.32, 1)',
        'scale-in': 'scaleIn 180ms cubic-bezier(0.23, 1, 0.32, 1)',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'float': 'float 20s ease-in-out infinite',
        'spin': 'spin 1s linear infinite',
      },
      keyframes: {
        fadeIn: {
          'from': { opacity: '0' },
          'to': { opacity: '1' },
        },
        slideUp: {
          'from': { opacity: '0', transform: 'translateY(12px)' },
          'to': { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          'from': { opacity: '0', transform: 'translateY(-12px)' },
          'to': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          'from': { opacity: '0', transform: 'scale(0.95)' },
          'to': { opacity: '1', transform: 'scale(1)' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 24px rgba(31, 209, 165, 0.35)' },
          '50%': { boxShadow: '0 0 40px rgba(31, 209, 165, 0.55)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(0, -8px, 0)' },
        },
        spin: {
          'to': { transform: 'rotate(360deg)' },
        },
      },
      fontFamily: {
        sans: ['Geist', 'Outfit', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['Geist Mono', 'JetBrains Mono', 'ui-monospace', 'monospace'],
        display: ['Geist', 'Outfit', 'system-ui', '-apple-system', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['clamp(3rem, 6vw, 5.5rem)', { lineHeight: '1.05', letterSpacing: '-0.03em', fontWeight: '700' }],
        'display-lg': ['clamp(2.25rem, 4.5vw, 3.75rem)', { lineHeight: '1.1', letterSpacing: '-0.02em', fontWeight: '700' }],
        'display-md': ['clamp(1.75rem, 3.5vw, 2.5rem)', { lineHeight: '1.15', letterSpacing: '-0.01em', fontWeight: '600' }],
        'display-sm': ['clamp(1.375rem, 2.5vw, 1.875rem)', { lineHeight: '1.2', fontWeight: '600' }],
        'heading-xl': ['1.875rem', { lineHeight: '1.25', fontWeight: '600' }],
        'heading-lg': ['1.5rem', { lineHeight: '1.3', fontWeight: '600' }],
        'heading-md': ['1.25rem', { lineHeight: '1.35', fontWeight: '600' }],
        'heading-sm': ['1.125rem', { lineHeight: '1.4', fontWeight: '600' }],
        'body-lg': ['1.125rem', { lineHeight: '1.65' }],
        'body': ['1rem', { lineHeight: '1.6' }],
        'body-sm': ['0.875rem', { lineHeight: '1.55' }],
        'caption': ['0.75rem', { lineHeight: '1.5', fontWeight: '500' }],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '26': '6.5rem',
        '30': '7.5rem',
      },
      maxWidth: {
        'prose': '65ch',
        'prose-wide': '75ch',
      },
      zIndex: {
        dropdown: '100',
        sticky: '200',
        'modal-backdrop': '300',
        modal: '400',
        popover: '500',
        tooltip: '600',
        nav: '1000',
      },
    },
  },
  plugins: [],
}