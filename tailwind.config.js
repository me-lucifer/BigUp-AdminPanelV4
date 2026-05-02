/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#1A0A3E',
          mid: '#2D1B69',
          light: '#6C3CE0',
        },
        // Theme-aware tokens — driven by CSS variables on <html data-theme="...">
        ink: {
          bg: 'var(--ink-bg)',
          surface: 'var(--ink-surface)',
          raised: 'var(--ink-raised)',
          hairline: 'var(--ink-hairline)',
          border: 'var(--ink-border)',
        },
        fg: {
          primary: 'var(--fg-primary)',
          secondary: 'var(--fg-secondary)',
          muted: 'var(--fg-muted)',
          disabled: 'var(--fg-disabled)',
        },
        accent: {
          gold: '#F59E0B',
          green: '#10B981',
          red: '#EF4444',
          blue: '#3B82F6',
          rose: '#F43F5E',
        },
        status: {
          active: '#10B981',
          pending: '#F59E0B',
          expired: '#9CA3AF',
          deleted: '#EF4444',
          boosted: '#F59E0B',
          draft: '#9CA3AF',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'kpi-label': ['10px', { lineHeight: '14px', letterSpacing: '0.08em' }],
        'kpi-value': ['36px', { lineHeight: '40px', letterSpacing: '-0.02em' }],
        'kpi-delta': ['12px', { lineHeight: '16px' }],
      },
      boxShadow: {
        card: '0 1px 2px rgba(0,0,0,0.08), 0 0 0 1px var(--ink-hairline)',
        'card-hover': '0 8px 24px rgba(0,0,0,0.15), 0 0 0 1px rgba(108,60,224,0.2)',
        'glow-brand': '0 0 24px rgba(108,60,224,0.35)',
        'glow-boost': '0 0 20px rgba(245,158,11,0.35)',
      },
    },
  },
  plugins: [],
};
