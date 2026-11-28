// @ts-check
const { fontFamily } = require('tailwindcss/defaultTheme')
const colors = require('tailwindcss/colors')

/** @type {import("tailwindcss/types").Config } */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './pages/**/*.{js,ts,tsx}',
    './components/**/*.{js,ts,tsx}',
    './layouts/**/*.{js,ts,tsx}',
    './data/**/*.mdx',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      lineHeight: {
        11: '2.75rem',
        12: '3rem',
        13: '3.25rem',
        14: '3.5rem',
      },
      fontFamily: {
        serif: ['B612', ...fontFamily.serif],
        sans: ['B612', ...fontFamily.sans],
      },
      colors: {
        primary: colors.cyan,
        gray: colors.stone,
        // Theme colors; values switch between light and dark mode in css/tailwind.css
        fg: 'rgb(var(--color-fg) / <alpha-value>)',
        muted: 'rgb(var(--color-muted) / <alpha-value>)',
        plum: 'rgb(var(--color-plum) / <alpha-value>)',
        dusty: 'rgb(var(--color-dusty) / <alpha-value>)',
        page: 'rgb(var(--color-page) / <alpha-value>)',
        surface: 'rgb(var(--color-surface) / <alpha-value>)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: 0, transform: 'translateY(6px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
      },
      typography: () => ({
        DEFAULT: {
          css: {
            a: {
              color: 'rgb(var(--color-plum))',
              textDecorationColor: 'rgb(var(--color-dusty) / 0.5)',
              textUnderlineOffset: '3px',
              '&:hover': {
                color: 'rgb(var(--color-dusty))',
              },
            },
            code: {
              color: 'rgb(var(--color-plum))',
            },
            blockquote: {
              borderLeftColor: 'rgb(var(--color-dusty) / 0.6)',
            },
          },
        },
      }),
    },
  },
  plugins: [require('@tailwindcss/forms'), require('@tailwindcss/typography')],
}
