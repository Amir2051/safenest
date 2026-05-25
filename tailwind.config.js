/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{ts,tsx,js,jsx}'],

  theme: {
    extend: {
      /* ── Font Families ─────────────────────────────────── */
      fontFamily: {
        display: ['Outfit', 'system-ui', 'sans-serif'],
        body:    ['Inter', 'system-ui', 'sans-serif'],
        mono:    ['Geist Mono', 'Fira Code', 'ui-monospace', 'monospace'],
        sans:    ['Inter', 'system-ui', 'sans-serif'],
      },

      /* ── Border Radius ─────────────────────────────────── */
      borderRadius: {
        lg:  'var(--radius)',
        md:  'calc(var(--radius) - 2px)',
        sm:  'calc(var(--radius) - 4px)',
        '2xl': '16px',
        '3xl': '24px',
      },

      /* ── Colors ────────────────────────────────────────── */
      colors: {
        /* Shadcn bridge */
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card:       { DEFAULT: 'hsl(var(--card))', foreground: 'hsl(var(--card-foreground))' },
        popover:    { DEFAULT: 'hsl(var(--popover))', foreground: 'hsl(var(--popover-foreground))' },
        primary:    { DEFAULT: 'hsl(var(--primary))', foreground: 'hsl(var(--primary-foreground))' },
        secondary:  { DEFAULT: 'hsl(var(--secondary))', foreground: 'hsl(var(--secondary-foreground))' },
        muted:      { DEFAULT: 'hsl(var(--muted))', foreground: 'hsl(var(--muted-foreground))' },
        accent:     { DEFAULT: 'hsl(var(--accent))', foreground: 'hsl(var(--accent-foreground))' },
        destructive:{ DEFAULT: 'hsl(var(--destructive))', foreground: 'hsl(var(--destructive-foreground))' },
        border:     'hsl(var(--border))',
        input:      'hsl(var(--input))',
        ring:       'hsl(var(--ring))',
        chart: {
          '1': 'hsl(var(--chart-1))',
          '2': 'hsl(var(--chart-2))',
          '3': 'hsl(var(--chart-3))',
          '4': 'hsl(var(--chart-4))',
          '5': 'hsl(var(--chart-5))',
        },
        sidebar: {
          DEFAULT:            'hsl(var(--sidebar-background))',
          foreground:         'hsl(var(--sidebar-foreground))',
          primary:            'hsl(var(--sidebar-primary))',
          'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
          accent:             'hsl(var(--sidebar-accent))',
          'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
          border:             'hsl(var(--sidebar-border))',
          ring:               'hsl(var(--sidebar-ring))',
        },

        /* ── Ronzoro brand tokens ── */
        void:   '#000000',
        surface: {
          DEFAULT: '#0a0f1a',
          card:    '#111927',
          input:   '#0c1118',
          elevated:'#0f1520',
        },

        /* Extended cyan (primary intelligence) */
        cyber: {
          50:  '#ecfeff',
          100: '#cffafe',
          200: '#a5f3fc',
          300: '#67e8f9',
          400: '#22d3ee',
          500: '#06b6d4',
          600: '#0891b2',
          700: '#0e7490',
          800: '#155e75',
          900: '#164e63',
          950: '#083344',
        },

        /* Signal purple (secondary) */
        signal: {
          300: '#c4b5fd',
          400: '#a78bfa',
          500: '#8b5cf6',
          600: '#7c3aed',
          700: '#6d28d9',
          800: '#5b21b6',
        },

        /* Threat levels */
        threat: {
          critical: '#ef4444',
          high:     '#f97316',
          medium:   '#f59e0b',
          low:      '#10b981',
          info:     '#3b82f6',
        },
      },

      /* ── Spacing extras ────────────────────────────────── */
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '72': '18rem',
        '84': '21rem',
        '96': '24rem',
        '128': '32rem',
      },

      /* ── Sizes ─────────────────────────────────────────── */
      width:  { sidebar: '260px' },
      height: { header: '60px' },
      maxWidth: {
        '8xl': '88rem',
        '9xl': '96rem',
      },

      /* ── Box Shadows ───────────────────────────────────── */
      boxShadow: {
        'glow-cyan':   '0 0 20px rgba(6,182,212,0.4), 0 0 60px rgba(6,182,212,0.1)',
        'glow-purple': '0 0 20px rgba(124,58,237,0.4), 0 0 60px rgba(124,58,237,0.1)',
        'glow-green':  '0 0 20px rgba(16,185,129,0.4)',
        'glow-red':    '0 0 20px rgba(239,68,68,0.4)',
        'card':        '0 2px 12px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.03)',
        'modal':       '0 24px 80px rgba(0,0,0,0.8), 0 8px 24px rgba(0,0,0,0.5)',
        'inner-glow':  'inset 0 1px 0 rgba(6,182,212,0.1)',
      },

      /* ── Background Images ─────────────────────────────── */
      backgroundImage: {
        'gradient-cyber':  'linear-gradient(135deg, #06b6d4, #7c3aed)',
        'gradient-void':   'linear-gradient(180deg, #000000 0%, #050810 100%)',
        'gradient-surface':'linear-gradient(135deg, #0a0f1a, #0f1520)',
        'gradient-card':   'linear-gradient(135deg, rgba(15,21,32,0.9), rgba(10,15,26,0.85))',
        'noise':           "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E\")",
      },

      /* ── Letter Spacing ────────────────────────────────── */
      letterSpacing: {
        '0.08em': '0.08em',
        '0.1em':  '0.1em',
        '0.12em': '0.12em',
        '0.15em': '0.15em',
        '0.2em':  '0.2em',
      },

      /* ── Keyframes ─────────────────────────────────────── */
      keyframes: {
        'accordion-down': {
          from: { height: '0', opacity: '0' },
          to:   { height: 'var(--radix-accordion-content-height)', opacity: '1' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)', opacity: '1' },
          to:   { height: '0', opacity: '0' },
        },
        'fade-in':  { from: { opacity: '0' }, to: { opacity: '1' } },
        'fade-up':  {
          from: { opacity: '0', transform: 'translateY(12px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        'scale-in': {
          from: { opacity: '0', transform: 'scale(0.95)' },
          to:   { opacity: '1', transform: 'scale(1)' },
        },
        'slide-in-right': {
          from: { transform: 'translateX(100%)' },
          to:   { transform: 'translateX(0)' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(6,182,212,0)' },
          '50%':      { boxShadow: '0 0 20px 4px rgba(6,182,212,0.25)' },
        },
        'shimmer': {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-6px)' },
        },
        'ping-slow': {
          '0%':       { transform: 'scale(1)', opacity: '0.8' },
          '80%, 100%': { transform: 'scale(2.2)', opacity: '0' },
        },
        'scanner': {
          '0%':   { transform: 'translateY(-100%)', opacity: '0' },
          '10%':  { opacity: '1' },
          '90%':  { opacity: '1' },
          '100%': { transform: 'translateY(100%)', opacity: '0' },
        },
        'data-blink': {
          '0%, 100%': { opacity: '1' },
          '50%':      { opacity: '0' },
        },
        'border-rotate': {
          '0%':   { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '100% 50%' },
        },
      },

      /* ── Animations ────────────────────────────────────── */
      animation: {
        'accordion-down':  'accordion-down 0.22s cubic-bezier(0.16,1,0.3,1)',
        'accordion-up':    'accordion-up 0.18s ease',
        'fade-in':         'fade-in 0.3s cubic-bezier(0.16,1,0.3,1) both',
        'fade-up':         'fade-up 0.4s cubic-bezier(0.16,1,0.3,1) both',
        'scale-in':        'scale-in 0.25s cubic-bezier(0.16,1,0.3,1) both',
        'slide-in-right':  'slide-in-right 0.3s cubic-bezier(0.16,1,0.3,1) both',
        'pulse-glow':      'pulse-glow 2s ease-in-out infinite',
        'shimmer':         'shimmer 2s linear infinite',
        'float':           'float 3s ease-in-out infinite',
        'ping-slow':       'ping-slow 2s ease-out infinite',
        'scanner':         'scanner 2.5s ease-in-out infinite',
        'data-blink':      'data-blink 1s step-start infinite',
      },

      /* ── Transitions ───────────────────────────────────── */
      transitionTimingFunction: {
        'out-expo':  'cubic-bezier(0.16, 1, 0.3, 1)',
        'in-back':   'cubic-bezier(0.36, 0, 0.66, -0.56)',
        'spring':    'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },

      /* ── Z-index scale ─────────────────────────────────── */
      zIndex: {
        '60': '60',
        '70': '70',
        '80': '80',
        '90': '90',
        '100': '100',
        'toast': '9998',
        'modal': '9999',
      },
    },
  },

  plugins: [
    require('tailwindcss-animate'),
  ],
}
