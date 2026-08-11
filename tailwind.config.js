/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0A0A0A',
        surface: '#111111',
        accent: '#00FF41',
        text: {
          primary: '#EDEDED',
          secondary: '#8e9192', // Derived from outline/muted
        },
        border: {
          DEFAULT: '#262626',
          hover: '#333333'
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Geist', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      spacing: {
        'stack-sm': '12px',
        'stack-md': '24px',
        'stack-lg': '48px',
      },
      borderRadius: {
        DEFAULT: '4px',
        'card': '8px',
        'pill': '999px',
      }
    },
  },
  plugins: [],
}
