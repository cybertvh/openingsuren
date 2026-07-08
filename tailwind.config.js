/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        open: {
          DEFAULT: '#0F6E56',
          light: '#E1F5EE',
          mid: '#1D9E75'
        },
        closing: {
          DEFAULT: '#854F0B',
          light: '#FAEEDA'
        },
        closed: {
          DEFAULT: '#B91C1C',
          light: '#FEE2E2'
        },
        vacation: {
          DEFAULT: '#1D4ED8',
          light: '#DBEAFE'
        },
        coral: {
          600: '#993C1D',
          800: '#712B13'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
}
