import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        primary: ['var(--font-primary)', 'sans-serif'],
        mono: ['var(--font-monospace)', 'monospace'],
      },
      fontSize: {
        h1: ['var(--font-size-h1)', { lineHeight: 'var(--line-height-h1)' }],
        h2: ['var(--font-size-h2)', { lineHeight: 'var(--line-height-h2)' }],
        body: ['var(--font-size-body)', { lineHeight: 'var(--line-height-body)' }],
        caption: ['var(--font-size-caption)', { lineHeight: 'var(--line-height-caption)' }],
        timestamp: ['var(--font-size-timestamp)', { lineHeight: 'var(--line-height-timestamp)' }],
        label: 'var(--font-size-label)',
      },
      colors: {
        black: 'var(--color-black)',
        orange: 'var(--color-orange)',
        blue: 'var(--color-blue)',
        peach: 'var(--color-peach)',
        white: 'var(--color-white)',
        gray: {
          light: 'var(--color-gray-light)',
          medium: 'var(--color-gray-medium)',
          secondary: 'var(--color-gray-secondary)',
          tertiary: 'var(--color-gray-tertiary)',
          hover: 'var(--color-gray-hover)',
        },
        text: {
          primary: 'var(--color-text-primary)',
          secondary: 'var(--color-text-secondary)',
          tertiary: 'var(--color-text-tertiary)',
        },
        bg: {
          primary: 'var(--color-bg-primary)',
          secondary: 'var(--color-bg-secondary)',
          hover: 'var(--color-bg-hover)',
        },
        border: {
          DEFAULT: 'var(--color-border)',
          secondary: 'var(--color-border-secondary)',
        },
        action: {
          primary: 'var(--color-action-primary)',
          secondary: 'var(--color-action-secondary)',
        },
      },
      spacing: {
        xs: 'var(--spacing-xs)',
        sm: 'var(--spacing-sm)',
        md: 'var(--spacing-md)',
        lg: 'var(--spacing-lg)',
        xl: 'var(--spacing-xl)',
      },
      borderRadius: {
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
        full: 'var(--radius-full)',
      },
      boxShadow: {
        card: 'var(--shadow-card)',
        elevated: 'var(--shadow-elevated)',
      },
      width: {
        sidebar: 'var(--sidebar-width)',
      },
      height: {
        'chat-list-item': 'var(--chat-list-item-height)',
        'search-bar': 'var(--search-bar-height)',
        'icon-button': 'var(--icon-button-size)',
      },
      transitionDuration: {
        fast: 'var(--duration-fast)',
        normal: 'var(--duration-normal)',
        slow: 'var(--duration-slow)',
        pulse: 'var(--duration-pulse)',
      },
      transitionTimingFunction: {
        in: 'var(--easing-in)',
        out: 'var(--easing-out)',
        'in-out': 'var(--easing-in-out)',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms')({
      strategy: 'class',
    }),
  ],
};

export default config;
