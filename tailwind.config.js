/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        merah: {
          50: '#fef2f2',
          100: '#fee2e2',
          200: '#fecaca',
          300: '#fca5a5',
          400: '#f87171',
          500: '#ef4444',
          600: '#dc2626',
          700: '#b91c1c',
          800: '#991b1b',
          900: '#7f1d1d',
        },
        emas: {
          50: '#fffdf0',
          100: '#fff9d6',
          200: '#fff0a8',
          300: '#ffe270',
          400: '#ffce3a',
          500: '#fbbf24',
          600: '#d97706',
          700: '#b45309',
        },
        biru: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
        },
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        display: ['Sora', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'hero-gradient':
          'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(220,38,38,0.25), transparent), radial-gradient(ellipse 60% 50% at 80% 80%, rgba(37,99,235,0.18), transparent)',
        'cta-gradient':
          'linear-gradient(135deg, #b91c1c 0%, #dc2626 40%, #d97706 100%)',
        'gold-gradient': 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
        'noise':
          "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E\")",
      },
      animation: {
        'spin-slow': 'spin 14s linear infinite',
        'spin-reverse': 'spin-reverse 18s linear infinite',
        float: 'float 6s ease-in-out infinite',
        'float-delayed': 'float 7s ease-in-out infinite 1.5s',
        'pulse-soft': 'pulse-soft 3s ease-in-out infinite',
        shimmer: 'shimmer 2.5s linear infinite',
      },
      keyframes: {
        'spin-reverse': {
          to: { transform: 'rotate(-360deg)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-18px)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.55 },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      boxShadow: {
        glow: '0 0 40px -8px rgba(220,38,38,0.45)',
        'glow-blue': '0 0 40px -8px rgba(37,99,235,0.45)',
        'glow-gold': '0 0 40px -8px rgba(251,191,36,0.45)',
        card: '0 4px 24px -6px rgba(15,23,42,0.08)',
        'card-hover': '0 20px 48px -12px rgba(220,38,38,0.25)',
        'card-testimonial': '0 8px 32px -8px rgba(15,23,42,0.12)',
      },
    },
  },
  plugins: [],
}
